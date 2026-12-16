"use client";

import { useEffect, useState } from "react";
import { findShortestPath } from "@/lib/content/graph-path";
import { ArrowRightIcon } from "@/components/icons";
import { haptic } from "@/lib/mobile/feedback";

// Constellation Bridge-Finder (Vol.04/07) - เลือก 2 โหนดที่เหมือนไม่เกี่ยวกัน
// แล้วกราฟคำนวณ Shortest Epistemic Path ให้ทันทีจาก graph.json ที่คอมไพล์ตอน build

interface GraphData {
  nodes: Array<{ slug: string; title: string; contentType: string }>;
  edges: Array<{ from: string; to: string; type: string }>;
}

export function BridgeFinder() {
  const [graph, setGraph] = useState<GraphData | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [path, setPath] = useState<string[] | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/data/graph.json")
      .then((r) => (r.ok ? (r.json() as Promise<GraphData>) : null))
      .then((data) => {
        if (!active || !data) return;
        setGraph(data);
        setFrom(data.nodes[0]?.slug ?? "");
        setTo(data.nodes[1]?.slug ?? "");
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  if (!graph) {
    return (
      <section aria-label="เกมหาสะพานเชื่อมมโนทัศน์" className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
        <p className="text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">กำลังโหลดโครงข่ายความรู้…</p>
      </section>
    );
  }

  const titleOf = (slug: string) => graph.nodes.find((n) => n.slug === slug)?.title ?? slug;

  const search = () => {
    haptic(12);
    setPath(findShortestPath(graph.edges, from, to));
    setSearched(true);
  };

  const selectClass =
    "min-h-[44px] w-full rounded-[var(--radius-md)] border border-[var(--color-input-border)] bg-[var(--color-white)] px-3 text-[length:var(--type-body-sm)] text-[color:var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]";

  return (
    <section aria-label="เกมหาสะพานเชื่อมมโนทัศน์ข้ามศาสตร์" className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-white)] p-5">
      <h2 className="text-[length:var(--type-body)] font-semibold leading-ds-h4 text-[color:var(--color-ink)]">
        หาสะพานเชื่อมมโนทัศน์ <span className="text-[length:var(--type-micro)] font-normal text-[color:var(--color-stone)]">(Bridge-Finder)</span>
      </h2>
      <p className="mt-1 text-[length:var(--type-caption)] leading-ds-caption text-[color:var(--color-graphite)]">
        เลือก 2 โหนดที่ดูเหมือนไม่เกี่ยวกันเลย แล้วดูกราฟลากเส้นเชื่อมที่สั้นที่สุดให้ - สะพานอาจผ่านศาสตราวิชาที่คุณไม่เคยคิดจะเดินผ่าน
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-end">
        <div>
          <label htmlFor="bridge-from" className="text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-graphite)]">
            จุดเริ่มต้น
          </label>
          <select id="bridge-from" value={from} onChange={(e) => setFrom(e.target.value)} className={selectClass}>
            {graph.nodes.map((n) => (
              <option key={n.slug} value={n.slug}>
                {n.title} ({n.slug})
              </option>
            ))}
          </select>
        </div>
        <ArrowRightIcon className="ds-icon ds-icon-sm hidden text-[color:var(--color-stone)] sm:mb-3.5 sm:block" />
        <div>
          <label htmlFor="bridge-to" className="text-[length:var(--type-caption)] font-medium leading-ds-caption text-[color:var(--color-graphite)]">
            ปลายทาง
          </label>
          <select id="bridge-to" value={to} onChange={(e) => setTo(e.target.value)} className={selectClass}>
            {graph.nodes.map((n) => (
              <option key={n.slug} value={n.slug}>
                {n.title} ({n.slug})
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={search}
          disabled={!from || !to}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[length:var(--type-body-sm)] font-semibold text-[color:var(--color-paper)] transition-opacity duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze-dark)]"
        >
          หาสะพาน
        </button>
      </div>

      {searched ? (
        path ? (
          <div aria-live="polite" className="mt-5">
            <p className="text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
              เส้นทางสั้นที่สุด {path.length - 1} ทอด จาก <strong className="text-[color:var(--color-ink)]">{titleOf(path[0])}</strong> ถึง{" "}
              <strong className="text-[color:var(--color-ink)]">{titleOf(path[path.length - 1])}</strong>
            </p>
            <ol className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="เส้นทางเชื่อมโยง">
              {path.map((slug, i) => (
                <li key={`${slug}-${i}`} className="flex items-center gap-1.5">
                  {i > 0 ? <ArrowRightIcon className="ds-icon ds-icon-xs text-[color:var(--color-bronze)]" /> : null}
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[length:var(--type-caption)] font-medium leading-ds-caption ${
                      i === 0 || i === path.length - 1
                        ? "border-[var(--color-bronze)] bg-[var(--color-paper)] text-[color:var(--color-bronze-dark)]"
                        : "border-[var(--color-line)] bg-[var(--color-white)] text-[color:var(--color-ink)]"
                    }`}
                  >
                    <span className="ds-num me-1 text-[color:var(--color-stone)]">{i + 1}</span>
                    {titleOf(slug)}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <p aria-live="polite" className="mt-5 text-[length:var(--type-body-sm)] leading-ds-body-sm text-[color:var(--color-graphite)]">
            คู่นี้ยังไม่มีสะพานเชื่อมในคลังปัจจุบัน - ลองคู่ที่อยู่ใกล้กันกว่านี้ หรือรอดูเนื้อหาใหม่เชื่อมเข้ามา
          </p>
        )
      ) : null}
    </section>
  );
}
