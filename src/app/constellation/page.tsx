import type { Metadata } from "next";
import Link from "next/link";
import { CONCEPT_FAMILIES } from "@/lib/content/core/seeds/concept-roots";
import { ConceptRootsTree } from "@/components/constellation/concept-roots-tree";
import { BridgeFinder } from "@/components/constellation/bridge-finder";
import { PageScaffold } from "@/components/page-scaffold";

export const metadata: Metadata = {
  title: "รากแนวคิดและตระกูลแนวคิด | ARCHRON",
  description:
    "สำรวจสายตระกูลและรากที่มาของแนวคิดใน ARCHRON ตั้งแต่รากต้นทาง แขนงหลัก ไปจนถึงแนวคิดสืบสาน",
};

export default async function ConstellationPage({
  searchParams,
}: {
  searchParams: Promise<{ focus?: string }>;
}) {
  const { focus } = await searchParams;

  return (
    <PageScaffold
      breadcrumb={[
        { label: "หน้าแรก", href: "/" },
        { label: "คลังความรู้", href: "/library" },
        { label: "รากแนวคิด (ตระกูลแนวคิด)" },
      ]}
      kicker="Concept Lineage & Roots"
      title="รากแนวคิดและตระกูลแนวคิด"
      lead="สำรวจลำดับการสืบทอดทางความคิดตามสายตระกูล ตั้งแต่รากศัพท์ต้นทาง แขนงหลัก ไปจนถึงแนวคิดที่แตกแขนงต่อยอด"
      ambient
      className="atmo-observatory"
    >
      <section className="tpl-content">
        <ConceptRootsTree initialFocus={focus} />
        <BridgeFinder />

        {/* Fallback (no-JS / a11y) */}
        <noscript>
          <div className="mt-10 space-y-6">
            <p className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
              ตระกูลแนวคิดในคลัง (โหมดไม่มี JavaScript):
            </p>
            {CONCEPT_FAMILIES.map((fam) => (
              <div key={fam.id} className="space-y-2">
                <h2 className="font-serif text-[length:var(--type-h4)] text-[color:var(--color-ink)]">{fam.name}</h2>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[length:var(--type-body-sm)]">
                  <li>
                    <Link href={fam.root.href} className="font-semibold text-[color:var(--color-bronze-dark)]">
                      {fam.root.title} ({fam.root.thai})
                    </Link>
                  </li>
                  {fam.branches.flatMap((br) => [
                    <li key={br.slug}>
                      <Link href={br.href} className="text-[color:var(--color-ink)] hover:text-[color:var(--color-bronze-dark)]">
                        {br.title}
                      </Link>
                    </li>,
                    ...br.children.map((ch) => (
                      <li key={ch.slug}>
                        <Link href={ch.href} className="text-[color:var(--color-graphite)] hover:text-[color:var(--color-bronze-dark)]">
                          {ch.title}
                        </Link>
                      </li>
                    )),
                  ])}
                </ul>
              </div>
            ))}
          </div>
        </noscript>
      </section>
    </PageScaffold>
  );
}
