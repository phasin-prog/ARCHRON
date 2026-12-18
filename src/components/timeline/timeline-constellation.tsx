export type ConstellationEvent = {
  year: string;
  label: string;
  domain?: string;
  description?: string;
};

export function TimelineConstellation({
  events,
  className = "",
}: {
  events: ConstellationEvent[];
  className?: string;
}) {
  return (
    <div className={`relative overflow-x-auto ${className}`} style={{ padding: "40px 20px" }}>
      <div className="relative flex min-w-0 w-full items-center" style={{ padding: "0 24px" }}>
        <div
          className="absolute pointer-events-none"
          style={{
            left: "24px",
            right: "24px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--color-line), transparent)",
          }}
        />
        <div className="relative z-10 flex w-full justify-between">
          {events.map((ev, i) => (
            <div
              key={i}
              data-domain={ev.domain || ""}
              data-tag={`TIMELINE ${ev.year}`}
              data-concept={ev.description || ""}
              className="group relative cursor-pointer"
              style={{ position: "relative", width: "16px", height: "16px" }}
            >
              {/* Dot */}
              <div
                className="rounded-full transition-all duration-500"
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  background: "var(--color-paper)",
                  border: "3px solid var(--color-bronze-dark)",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  boxShadow: "0 0 0 1px color-mix(in srgb, var(--color-bronze) 20%, transparent)",
                }}
              />
              {/* Year badge */}
              <span
                className="pointer-events-none absolute left-1/2 whitespace-nowrap rounded px-2 py-0.5 font-mono text-[length:var(--type-micro)] font-semibold"
                style={{
                  top: "-32px",
                  transform: "translateX(-50%)",
                  color: "var(--color-bronze-dark)",
                  background: "color-mix(in srgb, var(--color-bronze) 15%, var(--color-white))",
                  border: "1px solid var(--color-bronze-dark)",
                }}
              >
                {ev.year}
              </span>
              {/* Label */}
              <span
                className="pointer-events-none absolute left-1/2 whitespace-nowrap text-center font-serif text-[length:var(--type-caption)] font-semibold transition-colors duration-300 group-hover:text-[color:var(--color-bronze-dark)]"
                style={{
                  top: "24px",
                  transform: "translateX(-50%)",
                  color: "var(--color-ink)",
                }}
              >
                {ev.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
