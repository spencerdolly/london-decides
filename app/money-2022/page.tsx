import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SectionHeader, SourceChip } from "@/components/ui";
import { getMoney2022, getSite } from "@/lib/content";
import { DualScroll } from "@/components/dual-scroll";

export const metadata: Metadata = {
  title: "The Money: 2022 — London Decides",
  description:
    "What the public campaign-finance filings from London's 2022 election show about the candidates running again in 2026. Facts from Form 4, with the rules explained.",
};

export default function Money2022Page() {
  const site = getSite();
  const m = getMoney2022();

  return (
    <div className="max-w-[860px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-2">
        <div className="kicker text-marigold-dark mb-3">
          PUBLIC RECORD · FORM 4 FILINGS, 2022 ELECTION
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          The Money: 2022
        </h1>
        {m.intro.map((p, i) => (
          <p key={i} className="text-[16px] leading-[1.65] m-0 mb-2.5 last:mb-0">
            {p}
          </p>
        ))}
      </section>

      {/* the rules — read this first */}
      <section className="px-5 pt-4">
        <div className="bg-teal-tint border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-3 text-teal-deep">
            {m.rules.title}
          </h2>
          {m.rules.body.map((p, i) => (
            <p
              key={i}
              className="m-0 mb-2 last:mb-0 text-[15px] leading-[1.65]"
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* aggregate */}
      <section className="px-5 pt-5">
        <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-3">
            Across all eighteen filings
          </h2>
          <ul className="m-0 p-0 list-none flex flex-col gap-2">
            {m.aggregate.map((s, i) => (
              <li key={i} className="text-[15px] leading-[1.65] pl-4 relative">
                <span
                  className="absolute left-0 top-[9px] w-1.5 h-1.5 bg-teal-deep rounded-[1px]"
                  aria-hidden="true"
                />
                {s.text} <SourceChip source={s.source} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* raised vs the legal limit */}
      <section className="px-5 pt-5">
        <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-1 text-teal-deep">
            Raised, against the legal limit
          </h2>
          <p className="chrome text-[11.5px] tracking-[0.05em] text-subink m-0 mb-4">
            OUTLINE = SPENDING LIMIT · FILLED = RAISED · RAISED ≠ MERIT
          </p>
          {(() => {
            const parse = (s?: string) =>
              s ? parseFloat(s.replace(/[^0-9.]/g, "")) || 0 : 0;
            const rows = m.candidates.map((c) => ({
              name: c.name,
              race2026: c.race2026,
              raised: c.raised,
              limit: c.limit,
              rv: parse(c.raised),
              lv: parse(c.limit),
              isMayor2022: /mayor/i.test(c.race2022),
            }));
            const groups: [string, typeof rows][] = [
              ["THE 2022 MAYOR'S RACE", rows.filter((r) => r.isMayor2022)],
              [
                "THE 2022 WARD AND TRUSTEE RACES",
                rows.filter((r) => !r.isMayor2022),
              ],
            ];
            return groups.map(([label, list]) => {
              const max = Math.max(...list.map((r) => Math.max(r.rv, r.lv)), 1);
              return (
                <div key={label} className="mb-5 last:mb-0">
                  <div className="chrome text-[11.5px] tracking-[0.06em] text-marigold-dark mb-2.5">
                    {label}: OWN SCALE
                  </div>
                  <div className="flex flex-col gap-3">
                    {[...list]
                      .sort((a, b) => b.rv - a.rv)
                      .map((r) => (
                        <div key={r.name}>
                          <div className="chrome text-[11.5px] tracking-[0.04em] text-ink leading-tight mb-1">
                            {r.name.toUpperCase()}
                            {r.race2026 && (
                              <span
                                className={
                                  /mayor/i.test(r.race2026)
                                    ? "text-marigold-dark"
                                    : "text-subink"
                                }
                              >
                                {" "}
                                · 2026: {r.race2026.toUpperCase()}
                              </span>
                            )}
                          </div>
                          {r.lv > 0 ? (
                            <div className="flex items-center gap-2 mb-1">
                              <div
                                className="h-3.5 border-2 border-teal-deep rounded-sm bg-teal-tint flex-none"
                                style={{ width: `${(r.lv / max) * 55}%` }}
                                aria-hidden="true"
                              />
                              <span className="text-[12px] text-subink whitespace-nowrap">
                                limit {r.limit}
                              </span>
                            </div>
                          ) : (
                            <div className="text-[12px] text-subink mb-1">
                              limit: not machine-readable from the filing
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <div
                              className="h-3.5 bg-teal rounded-sm flex-none"
                              style={{
                                width: `${Math.max((r.rv / max) * 55, 0.5)}%`,
                              }}
                              aria-hidden="true"
                            />
                            <span className="text-[12.5px] font-bold whitespace-nowrap">
                              raised {r.raised}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              );
            });
          })()}
          <p className="m-0 mt-3 text-[13px] leading-relaxed text-subink">
            The two groups use different scales. A mayoral campaign&rsquo;s
            limit is roughly ten times a ward campaign&rsquo;s. A small
            campaign is information, not a verdict.
          </p>
        </div>
      </section>

      {/* the table */}
      <section className="px-5 pt-6">
        <SectionHeader eyebrow="THE FILINGS" title="Candidate by candidate" />
        <p className="text-[14px] text-subink m-0 mt-1.5 mb-4 max-w-[70ch]">
          Alphabetical. Every row links to the candidate&rsquo;s actual filing
          on london.ca. Identical treatment. A small campaign is information,
          not a verdict.
        </p>
        <div className="bg-card border-2 border-ink rounded-md overflow-hidden">
          <DualScroll>
            <table className="border-collapse w-full min-w-[820px] text-[14px]">
              <thead>
                <tr className="bg-teal-deep">
                  {[
                    "CANDIDATE",
                    "2022 RACE",
                    "2026 RACE",
                    "RAISED",
                    "SPENT",
                    "LIMIT",
                    "SELF-FUNDED",
                    "DONORS >$100",
                    "SURPLUS",
                    "FILING",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-3 py-3 chrome text-[11.5px] tracking-[0.07em] text-paper font-semibold whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {m.candidates.map((c) => (
                  <tr key={c.name}>
                    <th
                      scope="row"
                      className="text-left px-3 py-3 border-b border-line-soft font-bold whitespace-nowrap"
                    >
                      {c.name}
                    </th>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.race2022}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.race2026}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.raised}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.spent}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap text-subink">
                      {c.limit ?? "—"}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.selfFunded ?? "—"}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.donorsOver100 ?? "—"}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      {c.surplus ?? "—"}
                    </td>
                    <td className="px-3 py-3 border-b border-line-soft whitespace-nowrap">
                      <SourceChip source={c.source} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DualScroll>
        </div>
      </section>

      {/* notable notes per candidate */}
      <section className="px-5 pt-6">
        <div className="flex flex-col gap-3">
          {m.candidates
            .filter((c) => c.notes && c.notes.length > 0)
            .map((c) => (
              <div
                key={c.name}
                className="bg-card border-2 border-ink rounded-md px-[22px] py-4"
              >
                <h3 className="font-display text-[17px] font-bold m-0 mb-2">
                  {c.name}
                </h3>
                <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
                  {c.notes!.map((n, i) => (
                    <li
                      key={i}
                      className="text-[14.5px] leading-[1.6] pl-4 relative text-subink"
                    >
                      <span
                        className="absolute left-0 top-[8px] w-1.5 h-1.5 bg-teal-deep rounded-[1px]"
                        aria-hidden="true"
                      />
                      {n.text} <SourceChip source={n.source} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </section>

      {/* no filing */}
      {m.noFiling && m.noFiling.length > 0 && (
        <section className="px-5 pt-5">
          <div className="bg-paper border-2 border-dashed border-grey-warm rounded-md px-[18px] py-3.5">
            <div className="chrome text-[12px] tracking-[0.08em] text-subink mb-2">
              2026 CANDIDATES WITH NO 2022 FILING
            </div>
            {m.noFiling.map((n, i) => (
              <p
                key={i}
                className="m-0 mb-1.5 last:mb-0 text-[14px] leading-relaxed text-subink"
              >
                <strong className="text-ink">{n.name}</strong>: {n.note}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* methodology */}
      <section className="px-5 pt-5 pb-2">
        <details className="bg-card border-2 border-ink rounded-md">
          <summary className="list-none cursor-pointer px-[22px] py-4 font-display text-[17px] font-bold">
            How these numbers were extracted{" "}
            <span className="chrome text-[12px] text-grey-warm">▾</span>
          </summary>
          <div className="px-[22px] pb-4 border-t border-line pt-3">
            {m.methodology.map((p, i) => (
              <p
                key={i}
                className="m-0 mb-2 last:mb-0 text-[14px] leading-[1.65] text-subink"
              >
                {p}
              </p>
            ))}
          </div>
        </details>
      </section>

      </main>
      <SiteFooter
        researchedDate={m.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Facts from public filings. The reading is yours."
      />
    </div>
  );
}
