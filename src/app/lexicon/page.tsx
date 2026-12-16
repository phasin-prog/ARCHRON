import type { Metadata } from "next";
import Link from "next/link";
import { getPublicEntries } from "@/lib/content/publishing/public-source";
import { buildLexicon, type LexiconEntry } from "@/lib/content/lexicon/store";
import {
  CONTENT_TYPE_REGISTRY,
  EPISTEMIC_STATUSES,
  STRATA,
} from "@/lib/content/taxonomy/registry";
import { TermIcon, ConceptIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "พจนานุกรมศัพท์ — ARCHRON Lexicon",
  description:
    "คลังศัพท์บัญญัติข้ามศาสตร์ 6 ชั้น: คำบัญญัติไทย รากศัพท์ ความหมายต่างสำนัก สถานะความรู้ และลิงก์เชื่อมโยง",
};

export const revalidate = 300;

const RELATION_LABEL: Record<string, string> = {
  prerequisite: "ควรอ่านก่อน",
  related: "เกี่ยวข้อง",
  "contrasts-with": "เปรียบเทียบ",
  "part-of": "เป็นส่วนหนึ่งของ",
  "source-of": "แหล่งที่มา",
  "used-in": "ใช้ใน",
  "influenced-by": "ได้รับอิทธิพลจาก",
};

function EpistemicBadge({ entry }: { entry: LexiconEntry }) {
  const status = entry.layer5Epistemic.epistemicStatus;
  if (!status) {
    return (
      <span className="inline-flex items-center rounded-full border border-dashed border-[var(--color-line)] px-2 py-0.5 text-[length:var(--type-micro)] leading-ds-caption text-[color:var(--color-stone)]">
        รอการตัดสินสถานะความรู้
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--color-bronze)] bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-bronze-dark)]">
      {EPISTEMIC_STATUSES[status].labelTh}
    </span>
  );
}

function Layer({
  no,
  title,
  children,
}: {
  no: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-[var(--color-line)] py-3 first:border-t-0 first:pt-0">
      <h3 className="ds-num text-[length:var(--type-micro)] font-semibold tracking-[0.08em] text-[color:var(--color-bronze-dark)]">
        {String(no).padStart(2, "0")} · {title}
      </h3>
      <div className="mt-1.5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
        {children}
      </div>
    </div>
  );
}

export default async function LexiconPage() {
  const entries = await getPublicEntries();
  const lexicon = buildLexicon(entries);
  const typeCount = Object.keys(CONTENT_TYPE_REGISTRY).length;

  return (
    <main className="tpl-reference pb-24 pt-14">
      <header className="max-w-[var(--container-article-header)]">
        <p className="ds-num text-[length:var(--type-micro)] font-medium tracking-[0.08em] text-[color:var(--color-bronze-dark)] uppercase">
          Lexicon &amp; Dictionary
        </p>
        <h1 className="ds-balance mt-3 font-serif text-[length:var(--type-h1)] font-semibold leading-ds-h1 text-[color:var(--color-ink)]">
          พจนานุกรมศัพท์ข้ามศาสตร์
        </h1>
        <p className="mt-4 max-w-[var(--container-longform)] font-serif text-[length:var(--type-body-lg)] leading-ds-body-lg text-[color:var(--color-graphite)]">
          ศัพท์ทุกคำแตกเป็น 6 ชั้น — คำบัญญัติไทย รากศัพท์เดิม ความหมายต่างสำนัก
          ตัวอย่างการใช้ สถานะความรู้ และลิงก์เชื่อมโยง — เนื้อหา {lexicon.length} คำจากคลัง
          หมวดหมู่หลัก {typeCount} ประเภท · 10 ชั้นธรรมชาติมนุษย์
        </p>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="ชั้นธรรมชาติมนุษย์ 10 ชั้น">
          {STRATA.map((s) => (
            <span
              key={s.index}
              className="ds-num inline-flex items-center rounded-full border border-[var(--color-line)] bg-[var(--color-white)] px-2.5 py-1 text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-graphite)]"
            >
              {s.index} · {s.nameTh}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {lexicon.map((entry) => (
          <article
            key={entry.slug}
            className="rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-serif text-[length:var(--type-h4)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
                <TermIcon className="ds-icon ds-icon-sm text-[color:var(--color-bronze-dark)]" />
                {entry.layer1Canonical.term}
              </span>
              {entry.layer1Canonical.thai ? (
                <span className="text-[length:var(--type-body-sm)] text-[color:var(--color-graphite)]">
                  {entry.layer1Canonical.thai}
                </span>
              ) : null}
              <EpistemicBadge entry={entry} />
            </div>

            <div className="mt-4">
              <Layer no={2} title="รากศัพท์เดิม">
                {entry.layer2Etymology.originalTerm || entry.layer2Etymology.roots?.etymology ? (
                  <p>
                    {entry.layer2Etymology.originalTerm}
                    {entry.layer2Etymology.languageRoot ? ` (${entry.layer2Etymology.languageRoot})` : ""}
                    {entry.layer2Etymology.roots?.etymology ? ` — ${entry.layer2Etymology.roots.etymology}` : ""}
                  </p>
                ) : (
                  <p className="text-[color:var(--color-stone)]">ยังไม่มีข้อมูลรากศัพท์ในคลัง</p>
                )}
              </Layer>
              <Layer no={3} title="ความหมายต่างสำนัก (Polysemy)">
                {entry.layer3Polysemy ? (
                  <ul className="list-disc ps-5">
                    {entry.layer3Polysemy.map((p) => (
                      <li key={p.school}>
                        {p.school}: {p.meaning}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[color:var(--color-stone)]">รอการเรียบเรียงความหมายแต่ละสำนัก</p>
                )}
              </Layer>
              <Layer no={4} title="ตัวอย่างการใช้ (Collocations)">
                {entry.layer4Collocations ? (
                  <ul className="list-disc ps-5">
                    {entry.layer4Collocations.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[color:var(--color-stone)]">รอเติมตัวอย่างประโยคการใช้จริง</p>
                )}
              </Layer>
              <Layer no={5} title="แหล่งอ้างอิง">
                {entry.layer5Epistemic.sources.length > 0 ? (
                  <ul className="list-disc ps-5">
                    {entry.layer5Epistemic.sources.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[color:var(--color-stone)]">ยังไม่มีรายการอ้างอิงกำกับคำนี้</p>
                )}
              </Layer>
              <Layer no={6} title="เชื่อมโยง">
                {entry.layer6Links.related.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {entry.layer6Links.related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/concepts/${r.slug}`}
                        className="ds-num inline-flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-2 py-0.5 text-[length:var(--type-micro)] font-medium leading-ds-caption text-[color:var(--color-graphite)] transition-colors hover:border-[var(--color-bronze)] hover:text-[color:var(--color-bronze-dark)]"
                      >
                        <ConceptIcon className="ds-icon ds-icon-xs text-[color:var(--color-bronze-dark)]" />
                        {r.slug}
                        <span className="text-[color:var(--color-stone)]">· {RELATION_LABEL[r.relation] ?? r.relation}</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-[color:var(--color-stone)]">ยังไม่มีลิงก์เชื่อมโยง</p>
                )}
              </Layer>
            </div>
          </article>
        ))}
      </div>

      {lexicon.length === 0 ? (
        <p className="mt-10 text-[length:var(--type-body)] leading-ds-body text-[color:var(--color-graphite)]">
          ยังไม่มีรายการศัพท์ในคลัง — เนื้อหาใหม่จะถูกจัดเข้า Lexicon อัตโนมัติเมื่อเผยแพร่
        </p>
      ) : null}
    </main>
  );
}
