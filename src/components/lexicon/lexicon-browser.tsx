"use client";

import { useMemo, useState } from "react";
import {
  AvoidRenderingIcon,
  CloseIcon,
  DialecticalOppositeIcon,
  EtymologyRootIcon,
  ParadigmCollisionIcon,
  PolysemySplitIcon,
  SearchIcon,
  TermIcon,
} from "@/components/icons";

export interface CanonicalLexiconTerm {
  id: string;
  lemma: string;
  alt_terms?: string[];
  source_terms: Record<string, string>;
  domain: string;
  pos?: string;
  register?: string;
  definition: string;
  coinage_rationale?: string;
  opposites?: Array<{
    target_id: string;
    term: string;
    relation_type: string;
    note?: string;
  }>;
  contextual_variants?: Array<{
    context: string;
    rendering: string;
    usage_note?: string;
  }>;
  paradigm_collision?: {
    collides_with: string;
    boundary_rule: string;
  } | null;
  collocations?: string[];
  avoid_renderings?: string[];
  examples?: Array<{ sentence: string; context?: string }>;
}

const DOMAIN_LABEL: Record<string, string> = {
  psy: "จิตวิทยาวิเคราะห์",
  enn: "นพลักษณ์ (Enneagram)",
  bud: "พุทธปรัชญาและสติ",
  phi: "ปรัชญาและญาณวิทยา",
  soc: "สังคมวิทยาและมานุษยวิทยา",
  neu: "ประสาทวิทยาศาสตร์",
  cog: "วิทยาการรู้คิด",
};

export function LexiconBrowser({ terms }: { terms: CanonicalLexiconTerm[] }) {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<string>("all");
  const [onlyCollision, setOnlyCollision] = useState(false);
  const [drawerTerm, setDrawerTerm] = useState<CanonicalLexiconTerm | null>(null);

  const termById = useMemo(() => {
    const map = new Map<string, CanonicalLexiconTerm>();
    for (const t of terms) map.set(t.id, t);
    return map;
  }, [terms]);

  const domains = useMemo(() => {
    const set = new Set<string>();
    for (const t of terms) set.add(t.domain);
    return Array.from(set).sort();
  }, [terms]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (domain !== "all" && t.domain !== domain) return false;
      if (onlyCollision && !t.paradigm_collision) return false;
      if (!q) return true;
      const hay = [
        t.lemma,
        ...(t.alt_terms ?? []),
        ...Object.values(t.source_terms ?? {}),
        t.definition,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [terms, query, domain, onlyCollision]);

  const collidedTarget = drawerTerm?.paradigm_collision
    ? termById.get(drawerTerm.paradigm_collision.collides_with)
    : undefined;

  return (
    <div>
      {/* Search & Domain Filter Bar */}
      <div className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-4 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">ค้นหาคำศัพท์ไทยหรืออังกฤษ</span>
          <SearchIcon className="ds-icon ds-icon-sm pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--color-stone)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาศัพท์บัญญัติ 50 คำ (ไทย / English / Deutsch / Pali)..."
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-paper)] pl-9 pr-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] placeholder:text-[color:var(--color-stone)]"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="กรองตามสาขา"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="min-h-[44px] rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-paper)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)]"
          >
            <option value="all">ทุกสาขา ({terms.length})</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {DOMAIN_LABEL[d] ?? d}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyCollision((v) => !v)}
            aria-pressed={onlyCollision}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[length:var(--type-caption)] font-medium transition-colors ${
              onlyCollision
                ? "border-[var(--color-bronze-dark)] bg-[var(--color-bronze-dark)] text-[color:var(--color-white)]"
                : "border-[var(--color-line)] bg-[var(--color-paper)] text-[color:var(--color-graphite)] hover:border-[var(--color-bronze)]"
            }`}
          >
            <ParadigmCollisionIcon className="ds-icon ds-icon-xs" />
            เฉพาะคำที่มี Paradigm Collision
          </button>
        </div>
      </div>

      <p className="ds-num mt-4 text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
        แสดง {filtered.length} จาก {terms.length} ศัพท์บัญญัติ
      </p>

      {/* Cards Grid */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {filtered.map((t) => (
          <article
            key={t.id}
            id={`term-${t.id}`}
            className="flex scroll-mt-24 flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="flex items-center gap-2 font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
                    <TermIcon className="ds-icon ds-icon-sm shrink-0 text-[color:var(--color-bronze-dark)]" />
                    <span>{t.lemma}</span>
                  </h2>
                  <p className="mt-1 font-mono text-[length:var(--type-caption)] text-[color:var(--color-stone)]">
                    {Object.entries(t.source_terms)
                      .map(([lang, val]) => `${lang.toUpperCase()}: ${val}`)
                      .join(" · ")}
                  </p>
                </div>
                <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-0.5 text-[length:var(--type-micro)] font-medium text-[color:var(--color-graphite)]">
                  {DOMAIN_LABEL[t.domain] ?? t.domain}
                </span>
              </div>

              <p className="mt-3 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
                {t.definition}
              </p>

              {t.coinage_rationale ? (
                <div className="mt-3 flex items-start gap-2 rounded-[var(--radius-md)] bg-[var(--color-paper)] p-3 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                  <EtymologyRootIcon className="ds-icon ds-icon-xs mt-0.5 shrink-0 text-[color:var(--color-bronze-dark)]" />
                  <span>{t.coinage_rationale}</span>
                </div>
              ) : null}

              {t.contextual_variants && t.contextual_variants.length > 0 ? (
                <div className="mt-3 border-t border-[var(--color-line)] pt-3">
                  <h3 className="flex items-center gap-1.5 text-[length:var(--type-micro)] font-semibold uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
                    <PolysemySplitIcon className="ds-icon ds-icon-xs" />
                    ความหมายต่างบริบท (Polysemy)
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                    {t.contextual_variants.map((v) => (
                      <li key={`${t.id}-${v.context}`}>
                        <strong className="font-semibold text-[color:var(--color-ink)]">
                          {v.context}:
                        </strong>{" "}
                        {v.rendering}
                        {v.usage_note ? ` - ${v.usage_note}` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {t.avoid_renderings && t.avoid_renderings.length > 0 ? (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[length:var(--type-micro)] font-medium text-[color:var(--color-danger)]">
                    <AvoidRenderingIcon className="ds-icon ds-icon-xs" />
                    คำที่ควรหลีกเลี่ยง:
                  </span>
                  {t.avoid_renderings.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/5 px-2 py-0.5 text-[length:var(--type-micro)] text-[color:var(--color-danger)] line-through"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)] pt-3">
              {t.opposites && t.opposites.length > 0 ? (
                <span className="inline-flex items-center gap-1 text-[length:var(--type-micro)] text-[color:var(--color-graphite)]">
                  <DialecticalOppositeIcon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
                  คู่ตรงข้าม/สมดุล: {t.opposites.map((o) => o.term).join(", ")}
                </span>
              ) : (
                <span />
              )}

              {t.paradigm_collision ? (
                <button
                  type="button"
                  onClick={() => setDrawerTerm(t)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-bronze)] bg-[var(--color-paper)] px-3 py-1.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-bronze-dark)] transition-colors hover:bg-[var(--color-bronze-dark)] hover:text-[color:var(--color-white)]"
                >
                  <ParadigmCollisionIcon className="ds-icon ds-icon-xs" />
                  เปิด Paradigm Collision Drawer
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {/* Paradigm Collision Drawer (Bible Vol.03 + Vol.09 Interactive UX) */}
      {drawerTerm && drawerTerm.paradigm_collision ? (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-label={`เส้นแบ่งกระบวนทัศน์: ${drawerTerm.lemma}`}
          onClick={() => setDrawerTerm(null)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[var(--color-line)] bg-[var(--color-white)] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-line)] pb-4">
              <div>
                <p className="flex items-center gap-1.5 text-[length:var(--type-micro)] font-semibold uppercase tracking-[0.08em] text-[color:var(--color-bronze-dark)]">
                  <ParadigmCollisionIcon className="ds-icon ds-icon-xs" />
                  Paradigm Collision Drawer
                </p>
                <h2 className="mt-1 font-serif text-[length:var(--type-h3)] font-semibold leading-ds-h3 text-[color:var(--color-ink)]">
                  {drawerTerm.lemma}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerTerm(null)}
                aria-label="ปิดลิ้นชักเส้นแบ่งกระบวนทัศน์"
                className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] text-[color:var(--color-ink)] hover:bg-[var(--color-paper)]"
              >
                <CloseIcon className="ds-icon ds-icon-sm" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-bronze)]/50 bg-[var(--color-paper)] p-4">
                <p className="text-[length:var(--type-micro)] font-semibold uppercase tracking-[0.06em] text-[color:var(--color-bronze-dark)]">
                  กฎเส้นแบ่งกระบวนทัศน์ (Boundary Rule)
                </p>
                <p className="mt-2 font-serif text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-ink)]">
                  {drawerTerm.paradigm_collision.boundary_rule}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] p-4">
                  <p className="text-[length:var(--type-micro)] font-semibold text-[color:var(--color-stone)]">
                    คำตั้งต้น ({DOMAIN_LABEL[drawerTerm.domain] ?? drawerTerm.domain})
                  </p>
                  <p className="mt-1 font-serif font-semibold text-[color:var(--color-ink)]">
                    {drawerTerm.lemma}
                  </p>
                  <p className="mt-1.5 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                    {drawerTerm.definition}
                  </p>
                </div>

                <div className="rounded-[var(--radius-md)] border border-[var(--color-line)] p-4">
                  <p className="text-[length:var(--type-micro)] font-semibold text-[color:var(--color-stone)]">
                    คู่ชนต่างกระบวนทัศน์
                  </p>
                  <p className="mt-1 font-serif font-semibold text-[color:var(--color-ink)]">
                    {collidedTarget ? collidedTarget.lemma : drawerTerm.paradigm_collision.collides_with}
                  </p>
                  <p className="mt-1.5 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
                    {collidedTarget
                      ? collidedTarget.definition
                      : "คำคู่ชนจากต่างสำนักคิด - ห้ามใช้แทนกันโดยไม่ระบุกรอบอ้างอิง"}
                  </p>
                </div>
              </div>

              {drawerTerm.avoid_renderings && drawerTerm.avoid_renderings.length > 0 ? (
                <div className="rounded-[var(--radius-md)] border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/5 p-4">
                  <p className="flex items-center gap-1.5 text-[length:var(--type-micro)] font-semibold text-[color:var(--color-danger)]">
                    <AvoidRenderingIcon className="ds-icon ds-icon-xs" />
                    คำแปลที่ห้ามใช้ปะปน
                  </p>
                  <p className="mt-1.5 text-[length:var(--type-caption)] text-[color:var(--color-ink)]">
                    {drawerTerm.avoid_renderings.join(" · ")}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
