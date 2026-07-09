import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SourceChip } from "@/components/ui";
import { DualScroll } from "@/components/dual-scroll";
import { getPay, getSite, getVotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "What Council Is Paid — London Decides",
  description:
    "Base pay, role stipends, benefits and expenses for London's mayor and councillors, from the city's signed annual statements of remuneration.",
};

export default function PayPage() {
  const site = getSite();
  const pay = getPay();
  const votes = getVotes();
  const raiseVote = votes.votes.find((v) => v.id === 10);
  const raiseCellFor = (name: string) => {
    if (!raiseVote) return null;
    const last = name.trim().split(/\s+/).slice(-1)[0].toLowerCase();
    const slug = last === "lehman" ? "s-lehman" : last;
    return raiseVote.cells[slug] ?? null;
  };
  const latest = pay.years[pay.years.length - 1];
  const fmt = (n: number | null | undefined) =>
    n == null ? "—" : "$" + Math.round(n).toLocaleString("en-CA");

  const sorted = [...pay.members].sort(
    (a, b) => (b.byYear[latest]?.total ?? 0) - (a.byYear[latest]?.total ?? 0),
  );
  const max = Math.max(...sorted.map((m) => m.byYear[latest]?.total ?? 0), 1);

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-1">
        <div className="kicker text-marigold-dark mb-3">
          PUBLIC RECORD · SIGNED STATEMENTS OF REMUNERATION, {pay.years[0]}–
          {latest}
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          What council is paid
        </h1>
        <p className="text-[15.5px] leading-[1.65] m-0 text-subink">
          {pay.note}
        </p>
      </section>

      {/* latest year, to scale */}
      <section className="px-5 pt-4">
        <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
          <p className="chrome text-[11.5px] tracking-[0.05em] text-subink m-0 mb-1.5">
            {latest} TOTALS (PAY + BENEFITS + EXPENSES), TO SCALE · SET BY
            BYLAW, NOT A VERDICT
          </p>
          <p className="m-0 mb-4 text-[13.5px] leading-relaxed text-subink">
            The raise chips show each member&rsquo;s position on the November
            2025 vote that takes base pay to roughly $94,000 next term
            (passed 9–6; news-sourced; * = worked out by arithmetic from the
            confirmed tally:{" "}
            <a
              href="/votes/#vote-10"
              className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]"
            >
              details on the scorecard
            </a>
            ).
          </p>
          <div className="flex flex-col gap-3">
            {sorted.map((m) => {
              const y = m.byYear[latest];
              const rc = raiseCellFor(m.name);
              return (
                <div key={m.name}>
                  <div className="chrome text-[11.5px] tracking-[0.04em] text-ink leading-tight mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>
                      {m.name.toUpperCase()}{" "}
                      <span className="text-subink">
                        {m.role.toUpperCase()}
                      </span>
                      {m.runningIn2026 && (
                        <span
                          className={
                            /mayor/i.test(m.runningIn2026)
                              ? "text-marigold-dark"
                              : "text-teal-deep"
                          }
                        >
                          {" "}
                          · 2026: {m.runningIn2026.toUpperCase()}
                        </span>
                      )}
                    </span>
                    {rc && (rc.position === "for" || rc.position === "against") && (
                      <a
                        href="/votes/#vote-10"
                        className={`no-underline rounded px-2 py-0.5 text-[10.5px] ${
                          rc.position === "for"
                            ? "bg-teal-tint text-teal-deep"
                            : "bg-ochre-bg text-ochre-dark"
                        }`}
                        title="Their position on the Nov 2025 pay-raise vote. See the scorecard"
                      >
                        {rc.position === "for" ? "● FOR" : "○ AGAINST"} THE
                        RAISE{rc.arithmetic ? "*" : ""}
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3.5 bg-teal rounded-sm flex-none"
                      style={{
                        width: `${Math.max(((y?.total ?? 0) / max) * 55, 0.8)}%`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-[12.5px] font-bold whitespace-nowrap">
                      {fmt(y?.total)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <details className="mt-4 border-t border-line pt-3">
            <summary className="list-none cursor-pointer chrome text-[12px] tracking-[0.06em] text-teal-deep py-1">
              THE FULL BREAKDOWN, EVERY YEAR ▾
            </summary>
            <DualScroll>
              <table className="border-collapse w-full min-w-[640px] text-[13.5px] mt-2">
                <thead>
                  <tr className="bg-teal-deep">
                    {["MEMBER", "YEAR", "BASE", "ROLE STIPEND", "BENEFITS", "EXPENSES", "TOTAL"].map(
                      (h) => (
                        <th
                          key={h}
                          className="text-left px-3 py-2.5 chrome text-[11px] text-paper whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {pay.members.flatMap((m) =>
                    pay.years
                      .filter((y) => m.byYear[y])
                      .map((y, yi) => {
                        const d = m.byYear[y];
                        return (
                          <tr key={m.name + y}>
                            <th
                              scope="row"
                              className="text-left px-3 py-2 border-b border-line-soft font-bold whitespace-nowrap"
                            >
                              {yi === 0 ? (
                                m.name
                              ) : (
                                <span className="sr-only">{m.name}</span>
                              )}
                            </th>
                            <td className="px-3 py-2 border-b border-line-soft">{y}</td>
                            <td className="px-3 py-2 border-b border-line-soft bg-teal-tint/40 whitespace-nowrap">
                              {fmt(d.base)}
                            </td>
                            <td className="px-3 py-2 border-b border-line-soft whitespace-nowrap">
                              {d.roleStipend ? `${fmt(d.roleStipend)} (${d.roleTitle ?? "role"})` : "—"}
                            </td>
                            <td className="px-3 py-2 border-b border-line-soft bg-teal-tint/40 whitespace-nowrap">
                              {fmt(d.benefits)}
                            </td>
                            <td className="px-3 py-2 border-b border-line-soft whitespace-nowrap">
                              {fmt(d.expenses)}
                            </td>
                            <td className="px-3 py-2 border-b border-line-soft font-bold whitespace-nowrap">
                              {fmt(d.total)}
                              {d.totalComputed ? "*" : ""}
                            </td>
                          </tr>
                        );
                      }),
                  )}
                </tbody>
              </table>
            </DualScroll>
            <p className="m-0 mt-2 text-[12.5px] text-subink leading-relaxed">
              * {latest} totals are computed from the statement&rsquo;s columns.
              That year&rsquo;s report format publishes no grand total and
              counts benefits differently, so compare across years with care.
            </p>
          </details>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {pay.sources.map((s, i) => (
              <SourceChip key={i} source={s} />
            ))}
          </div>
          {pay.caveats.length > 0 && (
            <details className="mt-3 border-t border-line pt-2.5">
              <summary className="list-none cursor-pointer chrome text-[11.5px] tracking-[0.06em] text-subink py-1">
                WHAT THESE NUMBERS DO AND DON&rsquo;T INCLUDE ▾
              </summary>
              <ul className="m-0 mt-1.5 pl-5 text-[13px] leading-[1.6] text-subink">
                {pay.caveats.map((cv, i) => (
                  <li key={i}>{cv}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>

      </main>
      <SiteFooter
        researchedDate={pay.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Receipts, not verdicts."
      />
    </div>
  );
}
