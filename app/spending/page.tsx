import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SourceChip } from "@/components/ui";
import { DualScroll } from "@/components/dual-scroll";
import { getExpenses, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Councillor Office Spending — London Decides",
  description:
    "What each London councillor office billed to the city, 2023-2026, from the city own year-end expense disclosures.",
};

export default function SpendingPage() {
  const site = getSite();
  const exp = getExpenses();
  const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-CA");

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-1">
        <div className="kicker text-marigold-dark mb-3">
          PUBLIC RECORD · CITY EXPENSE DISCLOSURES, 2023–2026
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0">
          Office spending
        </h1>
      </section>

      {/* office spending, this term */}
      <section className="px-5 pt-4">
        <p className="text-[14px] text-subink m-0 mb-4 max-w-[70ch]">
          {exp.note} Spending exists so councillors can do constituency work.
          Low is not automatically virtue, high is not automatically waste.
        </p>
        <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
          <p className="chrome text-[11.5px] tracking-[0.05em] text-subink m-0 mb-4">
            TERM TOTALS, TO SCALE · 2023 THROUGH 2026 Q1 · WARD = THIS TERM
          </p>
          <div className="flex flex-col gap-3">
            {[...exp.councillors]
              .sort((a, b) => b.total - a.total)
              .map((c, _, arr) => (
                <div key={c.name}>
                  <div className="chrome text-[11.5px] tracking-[0.04em] text-ink leading-tight mb-1">
                    {c.name.toUpperCase()}{" "}
                    <span className="text-subink">W{c.ward}</span>
                    {c.runningIn2026 && (
                      <span
                        className={
                          /mayor/i.test(c.runningIn2026)
                            ? "text-marigold-dark"
                            : "text-teal-deep"
                        }
                      >
                        {" "}
                        · 2026: {c.runningIn2026.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3.5 bg-teal rounded-sm flex-none"
                      style={{
                        width: `${Math.max((c.total / arr[0].total) * 55, 0.8)}%`,
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-[12.5px] font-bold whitespace-nowrap">
                      {fmt(c.total)}
                    </span>
                  </div>
                </div>
              ))}
          </div>
          <details className="mt-4 border-t border-line pt-3">
            <summary className="list-none cursor-pointer chrome text-[12px] tracking-[0.06em] text-teal-deep py-1">
              YEAR BY YEAR, EVERY COUNCILLOR ▾
            </summary>
            <DualScroll>
              <table className="border-collapse w-full min-w-[560px] text-[13.5px] mt-2">
                <thead>
                  <tr className="bg-teal-deep">
                    <th className="text-left px-3 py-2.5 chrome text-[11px] text-paper">
                      COUNCILLOR
                    </th>
                    {exp.years.map((y) => (
                      <th
                        key={y}
                        className="text-right px-3 py-2.5 chrome text-[11px] text-paper whitespace-nowrap"
                      >
                        {y}
                      </th>
                    ))}
                    <th className="text-right px-3 py-2.5 chrome text-[11px] text-paper">
                      TOTAL
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[...exp.councillors]
                    .sort((a, b) => a.ward - b.ward)
                    .map((c) => (
                      <tr key={c.name}>
                        <td className="px-3 py-2.5 border-b border-line-soft font-bold whitespace-nowrap">
                          {c.name}{" "}
                          <span className="text-subink font-normal">
                            W{c.ward}
                          </span>
                        </td>
                        {exp.years.map((y, yi) => (
                          <td
                            key={y}
                            className={`px-3 py-2.5 border-b border-line-soft text-right whitespace-nowrap ${yi % 2 === 0 ? "bg-teal-tint/40" : ""}`}
                          >
                            {c.byYear[y] == null ? "—" : fmt(c.byYear[y]!)}
                          </td>
                        ))}
                        <td className="px-3 py-2.5 border-b border-line-soft text-right font-bold whitespace-nowrap">
                          {fmt(c.total)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </DualScroll>
          </details>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {exp.sources.map((s, i) => (
              <SourceChip key={i} source={s} />
            ))}
          </div>
          {exp.caveats.length > 0 && (
            <details className="mt-3 border-t border-line pt-2.5">
              <summary className="list-none cursor-pointer chrome text-[11.5px] tracking-[0.06em] text-subink py-1">
                WHAT THESE NUMBERS DO AND DON&rsquo;T INCLUDE ▾
              </summary>
              <ul className="m-0 mt-1.5 pl-5 text-[13px] leading-[1.6] text-subink">
                {exp.caveats.map((cv, i) => (
                  <li key={i}>{cv}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>


      </main>
      <SiteFooter
        researchedDate={exp.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Receipts, not verdicts."
      />
    </div>
  );
}
