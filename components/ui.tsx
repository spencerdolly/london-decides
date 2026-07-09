import type {
  Jurisdiction,
  SeatStatus,
  SourceRef,
  Specificity,
  VoteCell,
} from "@/lib/types";

/* Section divider (max 2×/page) — the Thames forking, drawn in river teal. */
export function ForkDivider() {
  return (
    <div className="flex justify-center py-6">
      <svg width="120" height="18" viewBox="0 0 150 20" aria-hidden="true">
        <path
          d="M0 10 H80 C96 10 100 4 116 4 M80 10 C96 10 100 16 116 16"
          fill="none"
          stroke="#14595F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* Section lockup: a coloured eyebrow (teal tick + label) ABOVE the heading.
   One marigold exception per page — the "everyone votes" races. Replaces the
   old kicker-below-heading so sections read as scannable landmarks. */
export function SectionHeader({
  eyebrow,
  title,
  accent = "teal",
  sub,
}: {
  eyebrow: string;
  title: string;
  accent?: "teal" | "marigold";
  sub?: string;
}) {
  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <span
          className={`w-[7px] h-[3px] flex-none ${accent === "marigold" ? "bg-marigold" : "bg-teal"}`}
          aria-hidden="true"
        />
        <span
          className={`chrome text-[12px] tracking-[0.09em] ${accent === "marigold" ? "text-marigold-dark" : "text-teal-deep"}`}
        >
          {eyebrow}
        </span>
      </div>
      <h2 className="hd font-display text-[26px] font-extrabold leading-[1.02] m-0">
        {title}
      </h2>
      {sub && (
        <p className="text-[14.5px] text-subink m-0 mt-1.5">{sub}</p>
      )}
    </>
  );
}

/* Inline source citation chip. Renders plain mono text when there is no URL.
   Labels may wrap (long labels broke 320-460px layouts); the ↗ stays glued
   to the last word. */
export function SourceChip({
  source,
  onDark = false,
}: {
  source?: SourceRef;
  onDark?: boolean;
}) {
  if (!source) return null;
  if (!source.url) {
    return (
      <span
        className={`chrome text-[11.5px] align-[2px] ${
          onDark ? "text-cream-dim" : "text-subink"
        }`}
      >
        {source.label}
      </span>
    );
  }
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`chrome inline text-[11.5px] underline decoration-1 underline-offset-2 align-[2px] ${
        onDark
          ? "text-teal-soft decoration-teal-soft hover:decoration-cream-dim"
          : "text-teal-deep decoration-teal-soft hover:decoration-teal-deep"
      }`}
    >
      {source.label}
      {" "}↗
    </a>
  );
}

export function ResearchedLine({
  date,
  extra,
}: {
  date: string;
  extra?: string;
}) {
  return (
    <div className="chrome text-[11.5px] tracking-[0.06em] text-subink">
      Researched {date}
      {extra ? ` · ${extra}` : ""}
    </div>
  );
}

export function SeatStatusBadge({
  status,
  postElection,
}: {
  status: SeatStatus;
  postElection: boolean;
}) {
  if (postElection) {
    return (
      <span className="chrome inline-flex items-center gap-2 bg-ink text-marigold rounded px-3 py-1.5 text-[12px] font-semibold tracking-[0.07em]">
        DECIDED · OCT 26, 2026
      </span>
    );
  }
  const map = {
    open: {
      label: "OPEN SEAT",
      cls: "bg-marigold-tint text-marigold-dark",
      dot: "bg-marigold",
    },
    incumbent: {
      label: "INCUMBENT RUNNING",
      cls: "bg-teal-tint text-teal-deep",
      dot: "bg-teal",
    },
    contested: {
      label: "CONTESTED",
      cls: "bg-grey-bg text-grey-dark",
      dot: "bg-grey-warm",
    },
  }[status];
  return (
    <span
      className={`chrome inline-flex items-center gap-2 ${map.cls} border-[1.5px] border-ink rounded px-3 py-1.5 text-[12px] font-semibold tracking-[0.07em]`}
    >
      <span className={`w-2 h-2 rounded-full ${map.dot}`} />
      {map.label}
    </span>
  );
}

/* Filled square = your councillor can act on this. Hollow = advocate, not decide. */
export function JurisdictionChip({ j }: { j: Jurisdiction }) {
  const map: Record<Jurisdiction, { label: string; filled: boolean }> = {
    city: { label: "CITY DECIDES", filled: true },
    province: { label: "PROVINCE DECIDES", filled: false },
    "shared-province": { label: "SHARED: CITY + PROVINCE", filled: false },
    "shared-federal": { label: "SHARED: CITY + FEDS", filled: false },
  };
  const { label, filled } = map[j];
  return (
    <span
      className={`chrome inline-flex items-center gap-2 rounded px-2.5 py-1 text-[12px] font-semibold tracking-[0.07em] ${
        filled ? "bg-teal-tint text-teal-deep" : "bg-grey-bg text-grey-dark"
      }`}
    >
      {filled ? "■" : "□"} {label}
    </span>
  );
}

/* Counts, not scores. A proportional split of two EQUAL kinds of commitment —
   teal-deep square = concrete (a specific proposal), teal-soft circle =
   aspirational (a broad theme). Both solid, both same weight: the mix is
   information, not a grade. */
export function SpecificityMeter({ spec }: { spec: Specificity }) {
  if (spec.kind === "no-platform") {
    return (
      <div className="mx-[22px] mt-4 border-[1.5px] border-ink rounded px-3.5 py-2.5 flex flex-wrap items-center gap-3 bg-paper">
        <span className="chrome text-[11.5px] tracking-[0.09em] text-subink">
          SPECIFICITY
        </span>
        <span className="text-[15px] text-subink">
          No platform published yet, checked {spec.checkedDate}
        </span>
      </div>
    );
  }
  const total = spec.concrete + spec.aspirational;
  const pct = total > 0 ? (spec.concrete / total) * 100 : 0;
  return (
    <div className="mx-[22px] mt-4 border-[1.5px] border-ink rounded px-3.5 py-3 bg-paper">
      <div className="chrome text-[11.5px] tracking-[0.09em] text-subink mb-2">
        SPECIFICITY
      </div>
      <div
        className="flex h-2.5 rounded-full overflow-hidden bg-tile"
        aria-hidden="true"
      >
        {spec.concrete > 0 && (
          <div className="bg-teal-deep h-full" style={{ width: `${pct}%` }} />
        )}
        {spec.aspirational > 0 && (
          <div
            className="bg-teal-soft h-full"
            style={{ width: `${100 - pct}%` }}
          />
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2.5 text-[13.5px] leading-tight">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-[2px] bg-teal-deep flex-none"
            aria-hidden="true"
          />
          {spec.concrete} concrete{" "}
          {spec.concrete === 1 ? "proposal" : "proposals"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-full bg-teal-soft flex-none"
            aria-hidden="true"
          />
          {spec.aspirational} aspirational{" "}
          {spec.aspirational === 1 ? "theme" : "themes"}
        </span>
      </div>
    </div>
  );
}

/* Positions, not verdicts: shape + word always accompany colour. */
export function VotePositionChip({ cell }: { cell: VoteCell }) {
  const map = {
    for: { text: "● FOR", cls: "bg-teal-tint text-teal-deep" },
    against: { text: "○ AGAINST", cls: "bg-ochre-bg text-ochre-dark" },
    absent: { text: "— ABSENT", cls: "bg-grey-bg text-grey-dark" },
    recused: { text: "RECUSED", cls: "bg-grey-bg text-grey-dark" },
    unconf: { text: "UNCONF", cls: "bg-grey-bg text-subink" },
    na: { text: "—", cls: "text-grey-warm" },
  }[cell.position];
  if (cell.position === "na") {
    return <span className="chrome text-[12px] text-grey-warm">—</span>;
  }
  return (
    <span
      className={`chrome inline-flex items-center gap-1.5 ${map.cls} rounded px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap`}
    >
      {map.text}
      {cell.arithmetic && <sup aria-label="filled by arithmetic">*</sup>}
      {cell.footnote && <sup>{cell.footnote}</sup>}
    </span>
  );
}

export function DatesStrip({
  dates,
  compactLast = false,
}: {
  dates: { label: string; date: string }[];
  compactLast?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {dates.map((d, i) => {
        const isElection = d.label === "ELECTION DAY";
        return (
          <div
            key={i}
            className={`${
              isElection && !compactLast ? "flex-auto bg-marigold-tint" : "bg-card"
            } border-2 border-ink rounded px-4 py-3`}
          >
            <div
              className={`chrome text-[11.5px] tracking-[0.09em] mb-1 font-semibold ${
                isElection ? "text-marigold-dark" : "text-teal-deep"
              }`}
            >
              {d.label}
            </div>
            <div className="font-display text-[19px] font-bold leading-none">
              {d.date}
            </div>
          </div>
        );
      })}
    </div>
  );
}
