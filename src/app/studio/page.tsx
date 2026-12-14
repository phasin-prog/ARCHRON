"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ClerkLoading, SignIn, SignedIn, SignedOut, useUser, useClerk } from "@clerk/nextjs";
import {
  ArchronLogomark,
  EditIcon,
  ArrowRightIcon,
  QuoteIcon,
  LogoutIcon,
  PersonIcon,
} from "@/components/icons";
import { roleFromMetadata, canWrite, isAdmin } from "@/lib/content/utils/roles";

export default function StudioLandingPage() {
  const { user, isLoaded } = useUser();
  const clerk = useClerk();
  const router = useRouter();
  const role = roleFromMetadata(user?.publicMetadata);
  const admin = isAdmin(role);
  const writer = canWrite(role);

  useEffect(() => {
    if (user && writer) {
      router.replace("/studio/dashboard");
    }
  }, [user, writer, router]);

  if (!isLoaded) {
    return (
      <main className="flex min-h-[85vh] flex-col items-center justify-center bg-[var(--color-paper)] px-5 py-16">
        <div className="mx-auto grid w-full max-w-[1000px] grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-7">
            <div className="h-6 w-40 rounded-[var(--radius-sm)] bg-[var(--color-line)]" />
            <div className="h-10 w-72 rounded-[var(--radius-sm)] bg-[var(--color-line)]" />
            <div className="h-20 w-full rounded-[var(--radius-sm)] bg-[var(--color-line)]" />
          </div>
          <div className="md:col-span-5">
            <div className="h-80 w-full rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6" />
          </div>
        </div>
      </main>
    );
  }

  if (user && writer) return null;

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <div className="mx-auto max-w-[1000px] px-5 pt-6">
        <Link href="/" className="text-[13px] text-[var(--color-graphite)] hover:text-[var(--color-ink)]">
          ← กลับหน้าแรก
        </Link>
      </div>

      <main className="flex min-h-[85vh] flex-col items-center justify-center px-5 py-12">
        <ClerkLoading>
          <div className="w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-8 text-center" role="status" aria-label="กำลังเตรียมห้องเขียน">
            <div className="mx-auto h-14 w-14 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)]" />
            <div className="mx-auto mt-4 h-5 w-44 rounded-[var(--radius-sm)] bg-[var(--color-line)]" />
            <p className="mt-4 text-[13px] text-[var(--color-stone)]">กำลังเตรียมห้องเขียน…</p>
          </div>
        </ClerkLoading>

        <SignedOut>
          <div className="mx-auto grid w-full max-w-[1000px] grid-cols-1 items-center gap-10 md:grid-cols-12">
            {/* Editorial Intro Column */}
            <div className="flex flex-col justify-center text-left md:col-span-7">
              <div className="mb-6 flex items-center gap-2.5 text-[var(--color-ink)]">
                <ArchronLogomark className="h-7 w-7" />
                <span className="font-wordmark text-[18px] font-semibold tracking-[0.18em]">ARCHRON</span>
              </div>

              <p className="ds-num text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--color-bronze-dark)]">
                Studio · ห้องเขียน
              </p>

              <h1 className="mt-3 font-serif text-[32px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-ink)] md:text-[40px]">
                พื้นที่สำหรับเรียบเรียงความรู้
              </h1>

              <p className="mt-4 max-w-xl font-serif text-[17px] leading-[1.8] text-[var(--color-graphite)]">
                ห้องทำงานสำหรับผู้ดูแลและผู้ร่วมเขียน ใช้บันทึก ตรวจทาน และจัดระบบข้อมูลทางวิชาการ
                ก่อนเผยแพร่ เราแยกข้อเท็จจริง แหล่งอ้างอิง และการตีความออกจากกันให้ชัดเจน
              </p>

              <div className="mt-6 border-l-2 border-[var(--color-bronze)] pl-4 text-[14px] text-[var(--color-graphite)]">
                <p className="italic">งานเขียนที่ดีระบุแหล่งที่มาและขอบเขตของข้อสรุป</p>
                <p className="mt-1 text-[12px] text-[var(--color-stone)]">หลักการทำงานของคลังความรู้ ARCHRON</p>
              </div>
            </div>

            {/* SignIn Column (Light Academic Card) */}
            <div className="flex flex-col justify-center md:col-span-5 md:items-end">
              <div className="w-full max-w-sm rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-2">
                <SignIn
                  routing="hash"
                  signUpUrl="/th/register"
                  fallbackRedirectUrl="/studio/editor"
                  appearance={{
                    variables: {
                      colorPrimary: "#76613F",
                      colorBackground: "#FFFFFF",
                      colorInputBackground: "#F7F6F2",
                      colorInputText: "#20201E",
                      colorText: "#20201E",
                      colorTextSecondary: "#454541",
                      fontFamily: "var(--font-sans), sans-serif",
                    },
                    elements: {
                      cardBox: "shadow-none border-0",
                      card: "bg-transparent p-5 border-0 shadow-none",
                      formButtonPrimary:
                        "bg-[#20201E] hover:bg-[#454541] text-[#F7F6F2] font-medium py-2.5 rounded-[4px] border-0",
                      footerActionLink: "text-[#76613F] hover:text-[#20201E]",
                      headerTitle: "font-serif text-lg text-[#20201E] font-semibold",
                      headerSubtitle: "text-[#8C8981] text-xs",
                      formFieldLabel: "text-xs font-medium text-[#454541]",
                      formFieldInput:
                        "border-[#D8D5CD] bg-[#FFFFFF] text-[#20201E] focus:border-[#76613F] rounded-[4px] py-2 px-3",
                      socialButtonsBlockButton:
                        "border border-[#E4E1D9] bg-[#F7F6F2] text-[#20201E] hover:border-[#9A8057] rounded-[4px]",
                      socialButtonsBlockButtonText: "text-[#20201E] font-medium",
                      dividerLine: "bg-[#E4E1D9]",
                      dividerText: "text-xs text-[#8C8981]",
                      formFieldWarningText: "text-[#A77B35] text-xs",
                      formFieldErrorText: "text-[#A34F4A] text-xs",
                      alert: "bg-[#A34F4A]/10 border border-[#A34F4A]/30 text-[#A34F4A] rounded-[4px] text-xs",
                    },
                  }}
                />
              </div>
              <p className="mt-4 w-full max-w-sm text-center text-[12px] text-[var(--color-stone)] md:text-right">
                สำหรับการอ่านและเก็บบทความ ไปที่{" "}
                <Link href="/th/login" className="font-medium text-[var(--color-bronze-dark)] hover:underline">
                  บัญชีนักอ่าน
                </Link>
              </p>
            </div>
          </div>
        </SignedOut>

        <SignedIn>
          <div className="w-full max-w-[520px]">
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-6 sm:p-8">
              <div className="flex items-start gap-4 border-b border-[var(--color-line)] pb-6">
                {user?.imageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={user.imageUrl}
                    alt={user.fullName || "รูปภาพโปรไฟล์"}
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-[var(--radius-md)] border border-[var(--color-line)] object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-stone)]">
                    <PersonIcon className="h-7 w-7" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-serif text-[22px] font-semibold text-[var(--color-ink)]">
                    {user?.fullName || user?.username || "ผู้ร่วมเขียน"}
                  </h2>
                  <p className="mt-0.5 truncate font-mono text-[12px] text-[var(--color-stone)]">
                    {user?.primaryEmailAddress?.emailAddress}
                  </p>
                  <span className="ds-num mt-2 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-bronze)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-bronze-dark)]">
                    {admin ? "ผู้ดูแลระบบ" : "นักเขียน"}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Link
                  href="/studio/editor"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-ink)] px-5 text-[14px] font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-graphite)]"
                >
                  <EditIcon className="h-4 w-4" />
                  <span>เข้าสู่ห้องเขียน</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                {admin ? (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/studio/users"
                      className="flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] px-3 text-[13px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
                    >
                      <EditIcon className="h-4 w-4 text-[var(--color-bronze-dark)]" />
                      <span>จัดการผู้ใช้</span>
                    </Link>
                    <Link
                      href="/studio/comments"
                      className="flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-paper)] px-3 text-[13px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze)]"
                    >
                      <QuoteIcon className="h-4 w-4 text-[var(--color-bronze-dark)]" />
                      <span>ดูแลความเห็น</span>
                    </Link>
                  </div>
                ) : null}

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => clerk.openUserProfile()}
                    className="flex h-10 flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 text-[13px] font-medium text-[var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    จัดการบัญชี
                  </button>
                  <button
                    type="button"
                    onClick={() => clerk.signOut({ redirectUrl: "/studio" })}
                    className="flex h-10 flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-white)] px-3 text-[13px] font-medium text-[var(--color-danger)] transition-colors hover:border-[var(--color-danger)] cursor-pointer"
                  >
                    <LogoutIcon className="h-4 w-4" />
                    <span>ออกจากระบบ</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-[12px] text-[var(--color-stone)]">
              สำหรับการอ่านและเก็บบทความ ไปที่{" "}
              <Link href="/th/login" className="font-medium text-[var(--color-bronze-dark)] hover:underline">
                บัญชีนักอ่าน
              </Link>
            </p>
          </div>
        </SignedIn>
      </main>
    </div>
  );
}
