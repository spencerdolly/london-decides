import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { JurisdictionChip, SectionHeader, SourceChip } from "@/components/ui";
import { getHardFile, getHardFileSlugs, getSite } from "@/lib/content";
import { WardIssuesLinks } from "@/components/ward-issues-links";
import { Fragment } from "react";
import type { BothTrue, HardFile, SourcedText } from "@/lib/types";

export function generateStaticParams() {
  return getHardFileSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const file = getHardFile(slug);
  return {
    title: `${file.title}: London Decides`,
    description: file.kicker,
    openGraph: { title: `${file.title}: London Decides`, description: file.kicker, type: "article", images: ["/opengraph-image.png"] },
    twitter: { card: "summary_large_image", title: `${file.title}: London Decides`, description: file.kicker, images: ["/opengraph-image.png"] },
  };
}

/* Surface the load-bearing figures inside prose: currency, percentages and
   comma-grouped numbers get display-font weight so a thumb-skim catches them
   first. Weight + typeface only — never marigold (brand-reserved). */
const NUM_RE =
  /(\$\d[\d,.]*(?:\s?(?:million|billion|M|B))?|\d[\d.,]*\s?%|\d{1,3}(?:,\d{3})+)/g;
export function highlightNums(text: string): React.ReactNode {
  return text.split(NUM_RE).map((p, i) =>
    i % 2 === 1 ? (
      <b key={i} className="font-display font-semibold text-ink tabular-nums">
        {p}
      </b>
    ) : (
      p
    ),
  );
}

function Sourced({ items }: { items: SourcedText[] }) {
  return (
    <ul className="m-0 p-0 list-none flex flex-col gap-2">
      {items.map((s, i) => (
        <Fragment key={i}>
          {s.subhead && (
            <li className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep pt-2 first:pt-0">
              {s.subhead}
            </li>
          )}
          <li className="text-[15px] leading-[1.65] pl-4 relative">
            <span
              className="absolute left-0 top-[9px] w-1.5 h-1.5 bg-teal-deep rounded-[1px]"
              aria-hidden="true"
            />
            {highlightNums(s.text)} <SourceChip source={s.source} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}

/* Neutral two-up "both true at once" callout — two equal tiles, no colour
   verdict, so a matched pair of truths reads as opposed, not ranked. */
function BothTrueBlock({ bt }: { bt: BothTrue }) {
  return (
    <div className="mt-4 border-t-2 border-line pt-4">
      <div className="chrome text-[11.5px] tracking-[0.07em] text-ink mb-3">
        {bt.label ?? "BOTH TRUE AT ONCE"}
      </div>
      <div className="grid grid-cols-2 max-[380px]:grid-cols-1 gap-2.5">
        {[bt.left, bt.right].map((side, i) => (
          <div
            key={i}
            className="border-2 border-ink rounded-md bg-paper px-3.5 py-3"
          >
            <div className="font-display text-[23px] font-extrabold leading-none mb-1.5 tabular-nums">
              {side.fig}
            </div>
            <div className="text-[13.5px] leading-snug text-subink">
              {side.text}
            </div>
          </div>
        ))}
      </div>
      {bt.source && (
        <p className="m-0 mt-2.5 text-[12.5px]">
          <SourceChip source={bt.source} />
        </p>
      )}
    </div>
  );
}

/* Promised-vs-delivered bars — rendered inside its baseline card. */
function ChartBlock({ chart }: { chart: NonNullable<HardFile["chart"]> }) {
  return (
    <div className="mt-4 border-t-2 border-line pt-4">
      <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep mb-3">
        {chart.title.toUpperCase()}: TO SCALE
      </div>
      <div className="flex flex-col gap-5">
        {chart.rows.map((r) => {
          const max = Math.max(r.promised, r.delivered, 1);
          return (
            <div key={r.label}>
              <div className="font-display text-[15px] font-bold mb-2">
                {r.label}
              </div>
              <div className="flex items-center gap-2.5 mb-1.5 overflow-hidden">
                <div
                  className="h-6 border-2 border-teal-deep rounded-sm bg-teal-tint flex-none"
                  style={{ width: `${(r.promised / max) * 55}%` }}
                  aria-hidden="true"
                />
                <span className="chrome text-[11.5px] tracking-[0.05em] text-teal-deep min-w-0 break-words">
                  {r.promisedLabel}
                </span>
              </div>
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div
                  className="h-6 bg-teal-deep rounded-sm flex-none"
                  style={{ width: `${Math.max((r.delivered / max) * 55, 1.5)}%` }}
                  aria-hidden="true"
                />
                <span className="chrome text-[11.5px] tracking-[0.05em] text-ink min-w-0 break-words">
                  {r.deliveredLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      {chart.note && (
        <p className="m-0 mt-3.5 text-[13px] leading-relaxed text-subink">
          {chart.note} <SourceChip source={chart.source} />
        </p>
      )}
    </div>
  );
}

/* Single-series bars — rendered inside its baseline card. */
function BarsBlock({
  bars,
}: {
  bars: NonNullable<HardFile["bars"]>[number];
}) {
  const max = Math.max(...bars.rows.map((x) => x.value), 1);
  return (
    <div className="mt-4 border-t-2 border-line pt-4">
      <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep mb-3">
        {bars.title.toUpperCase()}: TO SCALE
      </div>
      <div className="flex flex-col gap-3">
        {bars.rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3 flex-wrap overflow-hidden">
            <span className="chrome text-[11.5px] tracking-[0.05em] text-subink w-[86px] flex-none text-right leading-tight">
              {r.label}
            </span>
            <div
              className="h-6 bg-teal rounded-sm flex-none"
              style={{ width: `${Math.max((r.value / max) * 50, 1.5)}%` }}
              aria-hidden="true"
            />
            <span className="font-display text-[15px] font-bold min-w-0 break-words">
              {r.display}
            </span>
          </div>
        ))}
      </div>
      {bars.note && (
        <p className="m-0 mt-3.5 text-[13px] leading-relaxed text-subink">
          {bars.note} <SourceChip source={bars.source} />
        </p>
      )}
    </div>
  );
}

export default async function HardFilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = getSite();
  const file = getHardFile(slug);
  const barsList = file.bars ?? [];
  const chartList = [file.chart, ...(file.charts ?? [])].filter(
    Boolean,
  ) as NonNullable<HardFile["chart"]>[];
  const attachedTitles = new Set(
    [
      ...chartList.map((c) => c.afterSection),
      ...barsList.map((b) => b.afterSection),
    ].filter(Boolean),
  );

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-2">
        <div className="kicker text-marigold-dark mb-3">
          THE HARD FILES · AN OPTIONS BRIEF, NOT A PLAN
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          {file.title}
        </h1>
        <div className="flex flex-wrap gap-2 mb-4">
          {file.kicker.split("·").map((frag, i) => (
            <span
              key={i}
              className="text-[13px] leading-snug bg-card border-[1.5px] border-ink rounded px-2.5 py-1.5"
            >
              {highlightNums(frag.trim())}
            </span>
          ))}
        </div>
        {file.intro.map((p, i) => (
          <p key={i} className="text-[16px] leading-[1.65] m-0 mb-2.5 last:mb-0">
            {highlightNums(p)}
          </p>
        ))}
        <nav className="flex flex-wrap gap-2 mt-4">
          {[
            ["#numbers", "The numbers"],
            ["#options", "The options"],
            ["#ask", "Ask your candidates"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="chrome text-[11.5px] tracking-[0.05em] no-underline text-teal-deep bg-teal-tint rounded px-3 py-1.5 hover:bg-marigold-tint hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
      </section>

      {file.ruler && (
        <div className="mx-5 mt-2 border-2 border-ink rounded-md bg-marigold-tint px-4 py-3">
          <div className="chrome text-[10.5px] tracking-[0.07em] text-marigold-dark mb-1">
            READ EVERY NUMBER HERE WITH THIS
          </div>
          <p className="text-[14.5px] leading-snug m-0">
            {highlightNums(file.ruler)}
          </p>
        </div>
      )}

      {/* baseline — visuals live inside the card they belong to */}
      <section id="numbers" className="px-5 pt-5">
        <SectionHeader
          eyebrow="THE BASELINE"
          title="The honest numbers"
          sub="Where London actually stands, every figure linked to its source."
        />
        <div className="flex flex-col gap-3.5 mt-4">
          {file.baseline.map((b, i) => (
            <div
              key={i}
              className="bg-card border-2 border-ink rounded-md px-[22px] py-5"
            >
              <h3 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-3 text-teal-deep">
                {b.title}
              </h3>
              <Sourced items={b.body} />
              {chartList
                .filter((c) => c.afterSection === b.title)
                .map((c, k) => (
                  <ChartBlock key={`c${k}`} chart={c} />
                ))}
              {barsList
                .filter((x) => x.afterSection === b.title)
                .map((x, k) => (
                  <BarsBlock key={k} bars={x} />
                ))}
              {(file.bothTrue ?? [])
                .filter((bt) => bt.afterSection === b.title)
                .map((bt, k) => (
                  <BothTrueBlock key={`bt${k}`} bt={bt} />
                ))}
            </div>
          ))}
        </div>
        {/* fallback: visuals with no matching section */}
        {chartList
          .filter((c) => !file.baseline.some((b) => b.title === c.afterSection))
          .map((c, k) => (
            <div
              key={`cf${k}`}
              className="bg-card border-2 border-ink rounded-md px-[22px] py-5 mt-3.5"
            >
              <ChartBlock chart={c} />
            </div>
          ))}
        {barsList
          .filter((x) => !x.afterSection || !file.baseline.some((b) => b.title === x.afterSection))
          .map((x, k) => (
            <div
              key={k}
              className="bg-card border-2 border-ink rounded-md px-[22px] py-5 mt-3.5"
            >
              <BarsBlock bars={x} />
            </div>
          ))}
      </section>

      {/* options — headline + one-liner visible, evidence collapsible */}
      <section id="options" className="px-5 pt-7">
        <SectionHeader
          eyebrow="THE CHOICES"
          title="The option space"
          sub="What cities try for this. Evidence for, evidence against, real costs, and who actually decides, for every option, identically. We don't pick one. That's the candidates' job."
        />
        <div className="flex flex-col gap-4 mt-4">
          {file.options.map((o, i) => (
            <article
              key={i}
              className="bg-card border-2 border-ink rounded-md overflow-hidden"
            >
              <div className="px-[22px] pt-5 pb-4">
                <h3 className="font-display text-[21px] font-bold leading-[1.05] m-0 mb-2">
                  {o.name}
                </h3>
                <p className="m-0 text-[15.5px] leading-[1.6]">
                  {highlightNums(o.whatItIs)}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <JurisdictionChip j={o.whoDecides.jurisdiction} />
                  <span
                    className={`chrome inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-semibold tracking-[0.06em] ${
                      o.londonScale.derivable
                        ? "bg-teal-tint text-teal-deep"
                        : "bg-grey-bg text-grey-dark"
                    }`}
                  >
                    {o.londonScale.derivable ? "■ COSTED" : "□ COST NOT DERIVABLE"}
                  </span>
                </div>
              </div>
              <details className="border-t-2 border-ink group">
                <summary className="list-none cursor-pointer px-[22px] py-3.5 flex justify-between items-center bg-teal-tint hover:bg-marigold-tint">
                  <span className="chrome text-[12px] tracking-[0.07em] text-teal-deep font-semibold">
                    THE EVIDENCE, THE COSTS, WHO DECIDES
                  </span>
                  <span className="chrome text-[12px] text-teal-deep group-open:rotate-180 transition-transform">
                    ▾
                  </span>
                </summary>
                <div className="border-t border-line px-[22px] py-4">
                  <div className="chrome text-[11.5px] tracking-[0.08em] text-teal-deep mb-2.5">
                    EVIDENCE FOR
                  </div>
                  <Sourced items={o.evidenceFor} />
                </div>
                <div className="border-t border-line px-[22px] py-4">
                  <div className="chrome text-[11.5px] tracking-[0.08em] text-ochre-dark mb-2.5">
                    EVIDENCE AGAINST / LIMITS
                  </div>
                  <Sourced items={o.evidenceAgainst} />
                </div>
                {o.costElsewhere.length > 0 && (
                  <div className="border-t border-line px-[22px] py-4">
                    <div className="chrome text-[11.5px] tracking-[0.08em] text-grey-warm mb-2.5">
                      WHAT IT COST ELSEWHERE
                    </div>
                    <Sourced items={o.costElsewhere} />
                  </div>
                )}
                <div className="bg-teal-tint border-t-2 border-ink px-[22px] py-4">
                  <div className="chrome text-[11.5px] tracking-[0.08em] text-teal-deep mb-1.5">
                    {o.londonScale.derivable
                      ? "AT LONDON'S SCALE: ARITHMETIC SHOWN"
                      : "AT LONDON'S SCALE: NOT DERIVABLE FROM PUBLIC DATA"}
                  </div>
                  <p className="m-0 text-[15px] leading-[1.6] text-ink">
                    {o.londonScale.text}{" "}
                    <SourceChip source={o.londonScale.source} />
                  </p>
                </div>
                <div className="border-t border-line px-[22px] py-3.5 flex flex-wrap items-center gap-2.5">
                  <JurisdictionChip j={o.whoDecides.jurisdiction} />
                  <span className="text-[13.5px] text-subink leading-snug">
                    {o.whoDecides.note}
                  </span>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      {/* cross-file interface */}
      {file.interfaceNote && (
        <section className="px-5 pt-7">
          <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
            <h2 className="hd font-display text-[21px] font-bold leading-[1.05] m-0 mb-3">
              {file.interfaceNote.title}
            </h2>
            <Sourced items={file.interfaceNote.body} />
          </div>
        </section>
      )}

      {/* ask your candidates */}
      <section id="ask" className="px-5 pt-7">
        <div className="bg-marigold-tint border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[16px] font-bold leading-[1.05] m-0 mb-1.5 text-marigold-dark tracking-[0.03em]">
            What to ask the candidates
          </h2>
          <p className="text-[14.5px] text-subink m-0 mb-3.5">
            Any candidate can say this issue matters. These are the questions
            that make them get specific. Bring them to a debate, a doorstep, or
            an email.
          </p>
          <ol className="m-0 pl-[1.5em] list-decimal marker:font-bold marker:text-teal-deep space-y-2.5">
            {file.askYourCandidates.map((q, i) => (
              <li key={i} className="text-[15.5px] leading-[1.6] pl-1">
                {q}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* your ward, this file */}
      <section className="px-5 pt-6">
        <WardIssuesLinks />
      </section>

      {/* honesty appendix */}
      {file.notSourced && file.notSourced.length > 0 && (
        <section className="px-5 pt-6">
          <details className="bg-paper border-2 border-dashed border-grey-warm rounded-md">
            <summary className="list-none cursor-pointer px-[18px] py-3 chrome text-[12px] tracking-[0.08em] text-subink">
              CLAIMS WE COULDN&rsquo;T VERIFY, SO THEY&rsquo;RE NOT ON THIS
              PAGE ▾
            </summary>
            <div className="px-[18px] pb-3.5">
              <p className="m-0 mb-2 text-[13.5px] text-subink leading-relaxed">
                These circulate in coverage of this issue but could not be
                traced to a source that loads and says what&rsquo;s claimed.
                We&rsquo;d rather show you the gap than publish the number.
              </p>
              <ul className="m-0 pl-5 text-[13.5px] leading-[1.65] text-subink">
                {file.notSourced.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          </details>
        </section>
      )}

      </main>
      <SiteFooter
        researchedDate={file.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Options, not endorsements — the choosing is yours."
      />
    </div>
  );
}
