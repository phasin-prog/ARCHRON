"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  CloseIcon,
  SettingsIcon,
} from "@/components/icons";

interface OpticalFocusEngineProps {
  /** CSS selector for the readable content container (fallback to main) */
  containerSelector?: string;
}

const RETICLE_RATIO = 0.42;
const VELOCITY_THRESHOLD = 1500; // px/s
const VELOCITY_REENGAGE_MS = 200;

/**
 * OpticalFocusEngine ("1 Par 1 Focus")
 *
 * Client-side optical depth-of-field reading engine for any readable page.
 * Starts OFF by default with a responsive ON/OFF pill + collapsible Lab HUD
 * usable on both desktop web-app and mobile touchscreens.
 */
export function OpticalFocusEngine({
  containerSelector = "#reading-article, .prose-archron, .md-body, main",
}: OpticalFocusEngineProps) {
  const [enabled, setEnabled] = useState(false);
  const [hudOpen, setHudOpen] = useState(false);
  const [maxBlur, setMaxBlur] = useState(5);
  const [showReticle, setShowReticle] = useState(false);
  const [laserEnabled, setLaserEnabled] = useState(false);
  const [vignetteEnabled, setVignetteEnabled] = useState(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [totalBlocks, setTotalBlocks] = useState(0);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(0);
  const [sentenceCount, setSentenceCount] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [isVelocityLift, setIsVelocityLift] = useState(false);

  const blocksRef = useRef<HTMLElement[]>([]);
  const activeIndexRef = useRef(0);
  const activeSentenceRef = useRef(0);
  const enabledRef = useRef(false);
  const laserRef = useRef(false);
  const programmaticTargetRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const velocityTimerRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    enabledRef.current = enabled;
    laserRef.current = laserEnabled;
    activeIndexRef.current = activeIndex;
    activeSentenceRef.current = activeSentenceIndex;
  }, [enabled, laserEnabled, activeIndex, activeSentenceIndex]);

  // Discover readable <p> and <blockquote> blocks inside the target container
  const collectBlocks = useCallback((): HTMLElement[] => {
    const selectors = containerSelector.split(",").map((s) => s.trim());
    let container: Element | null = null;
    for (const sel of selectors) {
      container = document.querySelector(sel);
      if (container) break;
    }
    if (!container) return [];

    const candidates = Array.from(
      container.querySelectorAll<HTMLElement>("p, blockquote"),
    );

    return candidates.filter((el) => {
      if (el.closest("header, nav, footer, aside, [data-optical-ignore]")) {
        return false;
      }
      if (el.getAttribute("aria-hidden") === "true") return false;
      const text = (el.textContent ?? "").trim();
      if (el.tagName === "BLOCKQUOTE") return text.length > 0;
      // Skip tiny 1-word metadata labels
      return text.length >= 20;
    });
  }, [containerSelector]);

  // Safely wrap sentences inside a block without destroying nested links/formatting
  const unwrapSentences = useCallback((block: HTMLElement) => {
    const spans = block.querySelectorAll("span.optical-sentence");
    if (spans.length === 0) return;
    spans.forEach((span) => {
      const parent = span.parentNode;
      if (!parent) return;
      while (span.firstChild) {
        parent.insertBefore(span.firstChild, span);
      }
      parent.removeChild(span);
    });
    block.normalize();
  }, []);

  const wrapSentencesInBlock = useCallback((block: HTMLElement): number => {
    if (block.querySelector("span.optical-sentence")) {
      const existing = new Set<string>();
      block.querySelectorAll<HTMLElement>("span.optical-sentence").forEach((s) => {
        if (s.dataset.opticalSentence) existing.add(s.dataset.opticalSentence);
      });
      return existing.size;
    }

    const segmenter =
      typeof Intl !== "undefined" && "Segmenter" in Intl
        ? new Intl.Segmenter("th", { granularity: "sentence" })
        : null;

    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const textNodes: Text[] = [];
    let current = walker.nextNode();
    while (current) {
      textNodes.push(current as Text);
      current = walker.nextNode();
    }

    let sentenceIdx = 0;
    for (const textNode of textNodes) {
      const val = textNode.nodeValue ?? "";
      const parts = segmenter
        ? Array.from(segmenter.segment(val), (s) => s.segment)
        : val.match(/[^.!?。\n]+[.!?。\n]*(?:\s|$)/g) || [val];

      if (parts.length <= 1) {
        const span = document.createElement("span");
        span.className = "optical-sentence";
        span.dataset.opticalSentence = String(sentenceIdx);
        span.textContent = val;
        textNode.parentNode?.replaceChild(span, textNode);
        sentenceIdx += 1;
      } else {
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          const span = document.createElement("span");
          span.className = "optical-sentence";
          span.dataset.opticalSentence = String(sentenceIdx);
          span.textContent = part;
          frag.appendChild(span);
          if (part.trim().length > 0) sentenceIdx += 1;
        }
        textNode.parentNode?.replaceChild(frag, textNode);
      }
    }

    return sentenceIdx;
  }, []);

  const applySentenceHighlight = useCallback(
    (blocks: HTMLElement[], activeIdx: number, sentIdx: number, isLaser: boolean) => {
      blocks.forEach((block, bIdx) => {
        if (!isLaser || bIdx !== activeIdx) {
          block
            .querySelectorAll(".optical-sentence.is-active-sentence")
            .forEach((s) => s.classList.remove("is-active-sentence"));
          return;
        }
        const total = wrapSentencesInBlock(block);
        setSentenceCount(total);
        const clamped = Math.max(0, Math.min(total - 1, sentIdx));
        if (clamped !== sentIdx) {
          activeSentenceRef.current = clamped;
          setActiveSentenceIndex(clamped);
        }
        block.querySelectorAll<HTMLElement>(".optical-sentence").forEach((span) => {
          const idx = Number(span.dataset.opticalSentence ?? "-1");
          span.classList.toggle("is-active-sentence", idx === clamped);
        });
      });
    },
    [wrapSentencesInBlock],
  );

  // Apply 4-plane graded DoF + Sliding-Window Blur Virtualizer [N-3, N+3]
  const applyDepthPlanes = useCallback(
    (blocks: HTMLElement[], activeIdx: number, isOn: boolean) => {
      blocks.forEach((block, i) => {
        if (!isOn) {
          block.removeAttribute("data-optical-block");
          block.removeAttribute("data-optical-depth");
          return;
        }

        block.setAttribute("data-optical-block", "true");
        const dist = Math.abs(i - activeIdx);

        if (dist === 0) {
          block.dataset.opticalDepth = "active";
        } else if (dist === 1) {
          block.dataset.opticalDepth = "adjacent";
        } else if (dist <= 3) {
          block.dataset.opticalDepth = "peripheral";
        } else {
          // GPU Sliding-Window Virtualizer: strip blur & will-change outside [N-3, N+3]
          block.dataset.opticalDepth = "outside";
        }
      });

      applySentenceHighlight(
        blocks,
        activeIdx,
        activeSentenceRef.current,
        isOn && laserRef.current,
      );
    },
    [applySentenceHighlight],
  );

  const detectActiveBlock = useCallback((blocks: HTMLElement[]): number => {
    if (programmaticTargetRef.current !== null) {
      return programmaticTargetRef.current;
    }
    if (blocks.length === 0) return 0;

    const reticleY = window.innerHeight * RETICLE_RATIO;
    let bestIdx = activeIndexRef.current;
    let bestDist = Infinity;

    for (let i = 0; i < blocks.length; i++) {
      const rect = blocks[i].getBoundingClientRect();
      if (rect.top <= reticleY && rect.bottom >= reticleY) {
        return i;
      }
      const center = (rect.top + rect.bottom) * 0.5;
      const dist = Math.abs(center - reticleY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  }, []);

  const focusBlockAt = useCallback(
    (index: number, sentenceIdx = 0) => {
      const blocks = blocksRef.current;
      if (blocks.length === 0) return;

      const clamped = Math.max(0, Math.min(blocks.length - 1, index));
      const target = blocks[clamped];

      activeIndexRef.current = clamped;
      activeSentenceRef.current = sentenceIdx;
      programmaticTargetRef.current = clamped;
      setActiveIndex(clamped);
      setActiveSentenceIndex(sentenceIdx);

      applyDepthPlanes(blocks, clamped, enabledRef.current);

      const rect = target.getBoundingClientRect();
      const targetTop =
        window.scrollY +
        rect.top +
        rect.height * 0.5 -
        window.innerHeight * RETICLE_RATIO;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });

      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
      }, 420);
    },
    [applyDepthPlanes],
  );

  const stepSentence = useCallback(
    (delta: number) => {
      const blocks = blocksRef.current;
      const currentBlock = blocks[activeIndexRef.current];
      if (!currentBlock) return;

      const total = wrapSentencesInBlock(currentBlock);
      const nextS = activeSentenceRef.current + delta;

      if (nextS >= 0 && nextS < total) {
        activeSentenceRef.current = nextS;
        setActiveSentenceIndex(nextS);
        applySentenceHighlight(blocks, activeIndexRef.current, nextS, true);
      } else if (delta > 0 && activeIndexRef.current < blocks.length - 1) {
        focusBlockAt(activeIndexRef.current + 1, 0);
      } else if (delta < 0 && activeIndexRef.current > 0) {
        const prevCount = wrapSentencesInBlock(blocks[activeIndexRef.current - 1]);
        focusBlockAt(activeIndexRef.current - 1, Math.max(0, prevCount - 1));
      }
    },
    [applySentenceHighlight, focusBlockAt, wrapSentencesInBlock],
  );

  // Sync CSS variables & body state classes
  useEffect(() => {
    document.documentElement.style.setProperty("--optical-max-blur", `${maxBlur}px`);
  }, [maxBlur]);

  useEffect(() => {
    document.body.classList.toggle("optical-focus-active", enabled);
    document.body.classList.toggle("optical-show-reticle", enabled && showReticle);
    document.body.classList.toggle("optical-laser-active", enabled && laserEnabled);
    document.body.classList.toggle("optical-vignette-active", enabled && vignetteEnabled);

    const blocks = collectBlocks();
    blocksRef.current = blocks;
    setTotalBlocks(blocks.length);

    if (!enabled) {
      document.body.classList.remove("optical-chrome-suppressed", "optical-velocity-lift");
      blocks.forEach((b) => unwrapSentences(b));
      applyDepthPlanes(blocks, 0, false);
      return;
    }

    const detected = detectActiveBlock(blocks);
    activeIndexRef.current = detected;
    setActiveIndex(detected);
    document.body.classList.toggle("optical-chrome-suppressed", window.scrollY > 24 || detected > 0);
    applyDepthPlanes(blocks, detected, true);
  }, [
    enabled,
    showReticle,
    laserEnabled,
    vignetteEnabled,
    collectBlocks,
    detectActiveBlock,
    applyDepthPlanes,
    unwrapSentences,
  ]);

  // Clean up body classes on unmount (e.g., route change)
  useEffect(() => {
    return () => {
      document.body.classList.remove(
        "optical-focus-active",
        "optical-chrome-suppressed",
        "optical-velocity-lift",
        "optical-show-reticle",
        "optical-laser-active",
        "optical-vignette-active",
      );
      blocksRef.current.forEach((b) => {
        b.removeAttribute("data-optical-block");
        b.removeAttribute("data-optical-depth");
        unwrapSentences(b);
      });
    };
  }, [unwrapSentences]);

  // Scroll listener (rAF throttled) + Click-to-focus + Chrome escape hatch + Keyboard shortcuts
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    lastScrollTimeRef.current = performance.now();

    const onScrollFrame = () => {
      scrollRafRef.current = null;
      if (!enabledRef.current) return;

      const blocks = blocksRef.current;
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.max(8, now - lastScrollTimeRef.current);
      const dy = Math.abs(y - lastScrollYRef.current);
      const instantVel = (dy / dt) * 1000;

      lastScrollYRef.current = y;
      lastScrollTimeRef.current = now;
      setVelocity(Math.round(instantVel));

      if (instantVel > VELOCITY_THRESHOLD) {
        setIsVelocityLift(true);
        document.body.classList.add("optical-velocity-lift");
      }

      if (document.body.classList.contains("optical-velocity-lift")) {
        if (velocityTimerRef.current) window.clearTimeout(velocityTimerRef.current);
        velocityTimerRef.current = window.setTimeout(() => {
          setIsVelocityLift(false);
          setVelocity(0);
          document.body.classList.remove("optical-velocity-lift");
        }, VELOCITY_REENGAGE_MS);
      }

      const detected = detectActiveBlock(blocks);
      if (detected !== activeIndexRef.current) {
        activeIndexRef.current = detected;
        activeSentenceRef.current = 0;
        setActiveIndex(detected);
        setActiveSentenceIndex(0);
        applyDepthPlanes(blocks, detected, true);
      }

      document.body.classList.toggle(
        "optical-chrome-suppressed",
        y > 24 || detected > 0,
      );
    };

    const onScroll = () => {
      if (scrollRafRef.current === null) {
        scrollRafRef.current = requestAnimationFrame(onScrollFrame);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!enabledRef.current) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Ignore clicks on interactive links inside paragraphs
      if (target.closest("a, button")) return;

      const block = target.closest<HTMLElement>("[data-optical-block]");
      if (!block) return;

      const idx = blocksRef.current.indexOf(block);
      if (idx === -1) return;

      const sentEl = target.closest<HTMLElement>(".optical-sentence");
      const sIdx = sentEl ? Number(sentEl.dataset.opticalSentence ?? "0") : 0;

      if (idx !== activeIndexRef.current) {
        focusBlockAt(idx, sIdx);
      } else if (laserRef.current && sentEl) {
        activeSentenceRef.current = sIdx;
        setActiveSentenceIndex(sIdx);
        applySentenceHighlight(blocksRef.current, idx, sIdx, true);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName ?? "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        setEnabled((prev) => !prev);
        return;
      }

      if (!enabledRef.current) return;

      switch (e.key) {
        case "j":
        case "J":
        case "ArrowDown":
          e.preventDefault();
          focusBlockAt(activeIndexRef.current + 1, 0);
          break;
        case "k":
        case "K":
        case "ArrowUp":
          e.preventDefault();
          focusBlockAt(activeIndexRef.current - 1, 0);
          break;
        case "s":
        case "S":
          e.preventDefault();
          setLaserEnabled((prev) => !prev);
          break;
        case "ArrowRight":
          if (laserRef.current) {
            e.preventDefault();
            stepSentence(1);
          }
          break;
        case "ArrowLeft":
          if (laserRef.current) {
            e.preventDefault();
            stepSentence(-1);
          }
          break;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKeyDown);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
      if (velocityTimerRef.current) window.clearTimeout(velocityTimerRef.current);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
    };
  }, [applyDepthPlanes, applySentenceHighlight, detectActiveBlock, focusBlockAt, stepSentence]);

  return (
    <>
      {/* 42% Optical Reticle Guide */}
      {enabled && showReticle && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-[42vh] z-30 border-t border-dashed border-[var(--color-bronze-dark,#76613F)]/50"
        >
          <span className="absolute -top-3 left-3 rounded border border-[var(--color-bronze-dark,#76613F)]/40 bg-[var(--color-paper,#F7F6F2)] px-1.5 py-0.5 font-mono text-[length:var(--type-micro)] text-[color:var(--color-bronze-dark,#76613F)]">
            42% Reticle
          </span>
        </div>
      )}

      {/* Perceptual Edge Vignette */}
      {enabled && vignetteEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--color-paper, #F7F6F2) 85%, transparent) 0%, transparent 24%, transparent 62%, color-mix(in srgb, var(--color-paper, #F7F6F2) 85%, transparent) 100%)",
          }}
        />
      )}

      {/* Collapsible Lab HUD & Mobile/Desktop ON-OFF Pill (Exempt from blur) */}
      <aside
        data-optical-ignore
        aria-label="โหมดโฟกัสทีละย่อหน้า (1 Par 1 Focus)"
        className="fixed right-3 bottom-[calc(64px+env(safe-area-inset-bottom,0px))] z-40 flex flex-col items-end gap-2 lg:right-6 lg:bottom-6 print:hidden"
      >
        {hudOpen && (
          <div className="w-[min(92vw,320px)] rounded-[var(--radius-lg)] border border-[var(--color-line,#E4E1D9)] bg-[var(--color-white,#FFFFFF)] p-4 text-[color:var(--color-ink,#20201E)]  ">
            <div className="flex items-center justify-between border-b border-[var(--color-line,#E4E1D9)] pb-2.5">
              <span className="text-[length:var(--type-caption)] font-semibold tracking-wide uppercase">
                1 Par 1 Focus · Lab HUD
              </span>
              <button
                type="button"
                onClick={() => setHudOpen(false)}
                aria-label="พับหน้าต่าง Lab HUD"
                className="min-h-[32px] min-w-[32px] rounded-[var(--radius-md)] px-2 text-[length:var(--type-caption)] text-[color:var(--color-graphite,#454541)] hover:bg-[var(--color-paper,#EFECE5)] cursor-pointer"
              >
                ปิด
              </button>
            </div>

            <div className="mt-3 space-y-3 text-[length:var(--type-caption)]">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span>
                  <span className="block font-medium">เปิดโหมดโฟกัส (F)</span>
                  <span className="block text-[color:var(--color-graphite,#454541)]">
                    ชัดเฉพาะย่อหน้าตรงระดับสายตา
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-bronze-dark,#76613F)] cursor-pointer"
                />
              </label>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">ความเบลอสูงสุด (Max Blur)</span>
                  <span className="font-mono text-[color:var(--color-graphite,#454541)]">
                    {maxBlur.toFixed(1)}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={maxBlur}
                  onChange={(e) => setMaxBlur(parseFloat(e.target.value))}
                  className="w-full accent-[var(--color-bronze-dark,#76613F)] cursor-pointer"
                />
              </div>

              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="font-medium">เส้นนำสายตา 42% (Reticle)</span>
                <input
                  type="checkbox"
                  checked={showReticle}
                  onChange={(e) => setShowReticle(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-bronze-dark,#76613F)] cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="font-medium">โฟกัสทีละประโยค (S)</span>
                <input
                  type="checkbox"
                  checked={laserEnabled}
                  onChange={(e) => setLaserEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-bronze-dark,#76613F)] cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="font-medium">ขอบมืดนุ่มนวล (Vignette)</span>
                <input
                  type="checkbox"
                  checked={vignetteEnabled}
                  onChange={(e) => setVignetteEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-bronze-dark,#76613F)] cursor-pointer"
                />
              </label>

              {enabled && totalBlocks > 0 && (
                <div className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] bg-[var(--color-paper,#EFECE5)] p-2">
                  <button
                    type="button"
                    onClick={() => focusBlockAt(activeIndex - 1, 0)}
                    disabled={activeIndex <= 0}
                    className="inline-flex min-h-[36px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line,#E4E1D9)] bg-[var(--color-white,#FFFFFF)] px-2 text-[length:var(--type-caption)] font-medium disabled:opacity-40"
                  >
                    <ArrowUpIcon className="ds-icon ds-icon-xs" />
                    ย่อหน้าก่อน
                  </button>
                  <span className="font-mono text-[length:var(--type-caption)] px-1">
                    {activeIndex + 1}/{totalBlocks}
                  </span>
                  <button
                    type="button"
                    onClick={() => focusBlockAt(activeIndex + 1, 0)}
                    disabled={activeIndex >= totalBlocks - 1}
                    className="inline-flex min-h-[36px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line,#E4E1D9)] bg-[var(--color-white,#FFFFFF)] px-2 text-[length:var(--type-caption)] font-medium disabled:opacity-40"
                  >
                    ย่อหน้าถัดไป
                    <ChevronDownIcon className="ds-icon ds-icon-xs" />
                  </button>
                </div>
              )}

              {enabled && laserEnabled && sentenceCount > 1 && (
                <div className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] bg-[var(--color-paper,#EFECE5)] p-2">
                  <button
                    type="button"
                    onClick={() => stepSentence(-1)}
                    className="inline-flex min-h-[36px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line,#E4E1D9)] bg-[var(--color-white,#FFFFFF)] px-2 text-[length:var(--type-caption)] font-medium"
                  >
                    <ArrowLeftIcon className="ds-icon ds-icon-xs" />
                    ประโยคก่อน
                  </button>
                  <span className="font-mono text-[length:var(--type-caption)] px-1">
                    {activeSentenceIndex + 1}/{sentenceCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepSentence(1)}
                    className="inline-flex min-h-[36px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-line,#E4E1D9)] bg-[var(--color-white,#FFFFFF)] px-2 text-[length:var(--type-caption)] font-medium"
                  >
                    ประโยคถัดไป
                    <ArrowRightIcon className="ds-icon ds-icon-xs" />
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-[var(--color-line,#E4E1D9)] pt-2 font-mono text-[length:var(--type-caption)] text-[color:var(--color-graphite,#454541)]">
                <span>{isVelocityLift ? "Auto-Lift" : enabled ? "DoF Active" : "Standby"}</span>
                <span>{velocity} px/s</span>
              </div>
            </div>
          </div>
        )}

        {/* Primary ON/OFF Toggle + HUD Expander */}
        <div className="flex items-center gap-1 rounded-full border border-[var(--color-line,#E4E1D9)] bg-[var(--color-white,#FFFFFF)] p-1  ">
          <button
            type="button"
            onClick={() => setEnabled((prev) => !prev)}
            aria-pressed={enabled}
            className={`min-h-[38px] rounded-full px-3.5 text-[length:var(--type-caption)] font-semibold transition-colors cursor-pointer ${
              enabled
                ? "bg-[var(--color-bronze-dark,#76613F)] text-[color:var(--color-paper)]"
                : "text-[color:var(--color-ink,#20201E)] hover:bg-[var(--color-paper,#EFECE5)]"
            }`}
          >
            {enabled ? "โฟกัสอ่าน: เปิด" : "โฟกัสอ่าน"}
          </button>
          <button
            type="button"
            onClick={() => setHudOpen((prev) => !prev)}
            aria-expanded={hudOpen}
            aria-label="ตั้งค่า Lab HUD"
            className="flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-full px-2.5 text-[length:var(--type-caption)] font-medium text-[color:var(--color-graphite,#454541)] hover:bg-[var(--color-paper,#EFECE5)] hover:text-[color:var(--color-ink,#20201E)]"
          >
            {hudOpen ? (
              <CloseIcon className="ds-icon ds-icon-sm" />
            ) : (
              <SettingsIcon className="ds-icon ds-icon-sm" />
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
