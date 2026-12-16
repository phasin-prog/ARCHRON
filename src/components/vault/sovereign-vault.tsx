"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  clearAllPersonalData,
  exportPersonalData,
  importPersonalData,
} from "@/lib/persistence/backup";
import {
  decryptVault,
  encryptVault,
  type EncryptedVaultEnvelope,
} from "@/lib/persistence/vault-crypto";
import { getAllRecords, type BookmarkRecord, type FlashcardRecord, type NoteRecord, type ReadingPositionRecord } from "@/lib/persistence/indexed-db";
import {
  LocalVaultIcon,
  LockIcon,
  OfflineReadyIcon,
  ZeroApiShieldIcon,
  BookmarkIcon,
  BookIcon,
  EditIcon,
  FsrsLoopIcon,
  CheckIcon,
  WarningIcon,
} from "@/components/icons";
import { SealProfileSection } from "@/components/seals/seal-profile-section";

const PROFILE_STORAGE_KEY = "archron:sovereign-profile:v1";

interface LocalProfile {
  displayName: string;
  inquiryFocus: string;
}

function loadLocalProfile(): LocalProfile {
  if (typeof window === "undefined") {
    return { displayName: "นักศึกษาอิสระ", inquiryFocus: "จิตวิทยาวิเคราะห์และปรัชญาจิต" };
  }
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return { displayName: "นักศึกษาอิสระ", inquiryFocus: "จิตวิทยาวิเคราะห์และปรัชญาจิต" };
    return JSON.parse(raw) as LocalProfile;
  } catch {
    return { displayName: "นักศึกษาอิสระ", inquiryFocus: "จิตวิทยาวิเคราะห์และปรัชญาจิต" };
  }
}

export function SovereignVault() {
  const [profile, setProfile] = useState<LocalProfile>(() => loadLocalProfile());
  const [stats, setStats] = useState({
    bookmarks: 0,
    notes: 0,
    flashcards: 0,
    readingPositions: 0,
  });
  const [passphrase, setPassphrase] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const refreshStats = useCallback(async () => {
    const [bm, nt, fc, rp] = await Promise.all([
      getAllRecords<BookmarkRecord>("bookmarks"),
      getAllRecords<NoteRecord>("notes"),
      getAllRecords<FlashcardRecord>("flashcards"),
      getAllRecords<ReadingPositionRecord>("readingPositions"),
    ]);
    setStats({
      bookmarks: bm.length,
      notes: nt.length,
      flashcards: fc.length,
      readingPositions: rp.length,
    });
  }, []);

  useEffect(() => {
    void refreshStats();
  }, [refreshStats]);

  const handleSaveProfile = () => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      setStatus({ kind: "ok", text: "บันทึกข้อมูลโปรไฟล์ลงในเครื่องนี้เรียบร้อย (0 bytes ส่งออกนอกเครื่อง)" });
    } catch {
      setStatus({ kind: "err", text: "ไม่สามารถบันทึกข้อมูลลง LocalStorage ได้" });
    }
  };

  const handleExportEncryptedVault = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const payload = await exportPersonalData();
      const envelope = await encryptVault(
        JSON.stringify({ ...payload, profile }),
        passphrase,
      );
      const blob = new Blob([JSON.stringify(envelope, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `archron-backup-${new Date().toISOString().slice(0, 10)}.archron-vault`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus({ kind: "ok", text: "ส่งออกไฟล์เข้ารหัส .archron-vault (AES-256-GCM) สำเร็จ" });
    } catch (err) {
      setStatus({
        kind: "err",
        text: err instanceof Error ? err.message : "ส่งออกไฟล์เข้ารหัสไม่สำเร็จ",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleExportMarkdownSummary = async () => {
    const payload = await exportPersonalData();
    const lines = [
      `# ARCHRON Sovereign Knowledge Vault — ${profile.displayName}`,
      `> Exported: ${payload.exportedAt}`,
      `> Inquiry Focus: ${profile.inquiryFocus}`,
      "",
      `## สถิติในเครื่อง`,
      `- บุ๊กมาร์ก: ${payload.bookmarks.length}`,
      `- บันทึกการอ่าน: ${payload.notes.length}`,
      `- บัตรทบทวน FSRS: ${payload.flashcards.length}`,
      `- ประวัติการอ่าน: ${payload.readingPositions.length}`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `archron-summary-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus({ kind: "ok", text: "ส่งออกบทสรุป .md เรียบร้อย" });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setStatus(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Record<string, unknown>;
      let rawPayload = text;
      if (parsed.format === "archron-vault") {
        if (passphrase.trim().length < 6) {
          throw new Error("กรุณากรอกรหัสผ่านก่อนนำเข้าไฟล์ .archron-vault");
        }
        rawPayload = await decryptVault(parsed as unknown as EncryptedVaultEnvelope, passphrase);
      }
      const res = await importPersonalData(rawPayload);
      if (!res.ok) throw new Error(res.error ?? "นำเข้าข้อมูลไม่สำเร็จ");
      const restored = JSON.parse(rawPayload) as { profile?: LocalProfile };
      if (restored.profile) {
        setProfile(restored.profile);
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(restored.profile));
      }
      await refreshStats();
      setStatus({ kind: "ok", text: "นำเข้าข้อมูลเข้าสู่ IndexedDB ของเครื่องนี้สำเร็จ" });
    } catch (err) {
      setStatus({
        kind: "err",
        text: err instanceof Error ? err.message : "ไม่สามารถอ่านไฟล์สำรองข้อมูลได้",
      });
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const handleClear = async () => {
    await clearAllPersonalData();
    window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    setProfile(loadLocalProfile());
    await refreshStats();
    setStatus({ kind: "ok", text: "ล้างข้อมูลส่วนตัวในเครื่องนี้ทั้งหมดแล้ว" });
  };

  return (
    <div className="space-y-8">
      {/* Zero-API Sovereignty Banner */}
      <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[length:var(--type-caption)] font-semibold text-[color:var(--color-bronze-dark)]">
              <ZeroApiShieldIcon className="ds-icon ds-icon-sm" />
              <span>100% Local-First Sovereign Vault · Zero Server PII</span>
            </div>
            <p className="max-w-2xl text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
              ข้อมูลโปรไฟล์ บันทึกการอ่าน บุ๊กมาร์ก และความก้าวหน้าทั้งหมดถูกเก็บไว้ใน IndexedDB ของเบราว์เซอร์คุณเท่านั้น
              ไม่มีการสมัครบัญชี Cloud ไม่มีฐานข้อมูลภายนอก และสามารถย้ายเครื่องได้ด้วยไฟล์เข้ารหัส{" "}
              <code className="font-mono text-[length:var(--type-caption)]">.archron-vault</code> (PBKDF2 310,000 รอบ + AES-256-GCM)
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 py-1 text-[length:var(--type-micro)] font-medium text-[color:var(--color-graphite)]">
            <OfflineReadyIcon className="ds-icon ds-icon-xs text-[color:var(--color-success)]" />
            พร้อมใช้งานออฟไลน์
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "บุ๊กมาร์ก", value: stats.bookmarks, Icon: BookmarkIcon },
            { label: "บันทึกส่วนตัว", value: stats.notes, Icon: EditIcon },
            { label: "บัตรทบทวน FSRS", value: stats.flashcards, Icon: FsrsLoopIcon },
            { label: "บทความที่อ่าน", value: stats.readingPositions, Icon: BookIcon },
          ].map(({ label, value, Icon }) => (
            <div
              key={label}
              className="rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] p-4"
            >
              <div className="flex items-center gap-2 text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                <Icon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
                <span>{label}</span>
              </div>
              <p className="ds-num mt-2 text-[length:var(--type-h2)] font-semibold text-[color:var(--color-ink)]">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Local Sovereign Profile + Encrypted Vault */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6">
          <h2 className="flex items-center gap-2 text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)]">
            <LocalVaultIcon className="ds-icon ds-icon-md text-[color:var(--color-bronze-dark)]" />
            โปรไฟล์อิสระในเครื่อง (Local Identity)
          </h2>
          <div className="mt-4 space-y-4">
            <label className="block space-y-1.5">
              <span className="text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
                ชื่อเรียกในคลังส่วนตัว
              </span>
              <input
                type="text"
                value={profile.displayName}
                onChange={(e) => setProfile((p) => ({ ...p, displayName: e.target.value }))}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-paper)] px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
                ประเด็นที่กำลังศึกษา
              </span>
              <input
                type="text"
                value={profile.inquiryFocus}
                onChange={(e) => setProfile((p) => ({ ...p, inquiryFocus: e.target.value }))}
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-paper)] px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]"
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSaveProfile}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 py-2 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-white)] transition-opacity hover:opacity-90"
              >
                <CheckIcon className="ds-icon ds-icon-xs" />
                บันทึกในเครื่อง
              </button>
              <Link
                href="/labs"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 py-2 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)] hover:text-[color:var(--color-ink)]"
              >
                ไปที่ห้องทดลองจิตใจ
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6">
          <h2 className="flex items-center gap-2 text-[length:var(--type-h3)] font-semibold text-[color:var(--color-ink)]">
            <LockIcon className="ds-icon ds-icon-md text-[color:var(--color-bronze-dark)]" />
            สำรองและย้ายข้อมูล (.archron-vault)
          </h2>
          <p className="mt-2 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
            ตั้งรหัสผ่าน (อย่างน้อย 6 ตัวอักษร) เพื่อเข้ารหัสข้อมูลก่อนส่งออกเป็นไฟล์{" "}
            <code className="font-mono">.archron-vault</code> หรือกรอกรหัสผ่านเดิมเพื่อถอดรหัสตอนนำเข้า
          </p>
          <div className="mt-4 space-y-4">
            <label className="block space-y-1.5">
              <span className="text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite)]">
                รหัสผ่านเข้ารหัส / ถอดรหัส Vault
              </span>
              <input
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="อย่างน้อย 6 ตัวอักษร"
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-paper)] px-3 py-2 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]"
              />
            </label>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={handleExportEncryptedVault}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-bronze-dark)] px-4 py-2 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-white)] disabled:opacity-50"
              >
                <LockIcon className="ds-icon ds-icon-xs" />
                ส่งออก .archron-vault
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleExportMarkdownSummary}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 py-2 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
              >
                ส่งออกสรุป .md
              </button>
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] px-4 py-2 text-[length:var(--type-body-sm)] font-medium text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]">
                <span>นำเข้า .archron-vault / .json</span>
                <input
                  type="file"
                  accept=".archron-vault,.json,application/json"
                  onChange={handleImportFile}
                  className="sr-only"
                />
              </label>
              <button
                type="button"
                disabled={busy}
                onClick={handleClear}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-danger)]/40 px-3 py-2 text-[length:var(--type-caption)] font-medium text-[color:var(--color-danger)] hover:bg-[var(--color-danger)]/5"
              >
                ล้างข้อมูลในเครื่อง
              </button>
            </div>
            {status ? (
              <p
                role="status"
                className={`flex items-center gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[length:var(--type-caption)] ${
                  status.kind === "ok"
                    ? "border-[var(--color-success)]/40 bg-[var(--color-success)]/5 text-[color:var(--color-success)]"
                    : "border-[var(--color-danger)]/40 bg-[var(--color-danger)]/5 text-[color:var(--color-danger)]"
                }`}
              >
                {status.kind === "ok" ? (
                  <CheckIcon className="ds-icon ds-icon-xs shrink-0" />
                ) : (
                  <WarningIcon className="ds-icon ds-icon-xs shrink-0" />
                )}
                <span>{status.text}</span>
              </p>
            ) : null}
          </div>
        </section>
      </div>

      {/* Academic Seals (Local Progression) */}
      <section className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6">
        <SealProfileSection />
      </section>
    </div>
  );
}
