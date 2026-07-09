import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { CandidateCard } from "@/components/candidate-card";
import { CompareTable } from "@/components/compare-table";
import { IssueCard } from "@/components/issue-card";
import { SectionNav } from "@/components/section-nav";
import {
  DatesStrip,
  ForkDivider,
  ResearchedLine,
  SectionHeader,
} from "@/components/ui";
import { getCitywide, getMayor, getSite } from "@/lib/content";
import { WardIssuesLinks } from "@/components/ward-issues-links";
import { BeHeardStrip } from "@/components/be-heard";
import { OnYourBallot } from "@/components/on-your-ballot";
import { surnameOf } from "@/lib/names";

/* How a London budget becomes law under strong-mayor powers — the four steps. */
function StrongMayorStrip() {
  const steps: [string, string][] = [
    ["1 · MAYOR TABLES", "The mayor alone writes and tables the budget"],
    ["2 · COUNCIL AMENDS", "Council can only pass amendments, by ordinary vote"],
    ["3 · VETO WINDOW", "The mayor has 10 days to veto any amendment"],
    ["4 · DEEMED ADOPTED", "No veto? It becomes law with no final vote"],
  ];
  return (
    <div className="bg-card border-2 border-ink rounded-md overflow-hidden">
      <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep px-[18px] pt-3.5 pb-2">
        HOW THE BUDGET ACTUALLY PASSES: THE STRONG-MAYOR STEPS
      </div>
      <div className="grid grid-cols-2 max-[380px]:grid-cols-1">
        {steps.map(([label, body], i) => (
          <div
            key={i}
            className={`px-[18px] py-3 border-t border-line-soft ${i % 2 === 0 ? "min-[381px]:border-r" : ""}`}
          >
            <div className="chrome text-[11px] tracking-[0.07em] text-marigold-dark mb-0.5">
              {label}
            </div>
            <div className="text-[13.5px] leading-snug text-subink">{body}</div>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-[18px] py-2.5 text-[12.5px] text-subink">
        Whoever wins this race holds step 1, 3 and the pen. Mayor Morgan has
        vetoed zero amendments this term.
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "The Mayor's Race — London Decides",
  description:
    "Every mayoral candidate in London, Ontario's October 26, 2026 election: platforms, records, and the specificity check.",
  openGraph: {
    title: "The Mayor's Race — London Decides",
    description:
      "Every mayoral candidate in London, Ontario's October 26, 2026 election: platforms, records, and the specificity check.",
    type: "article",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Mayor's Race — London Decides",
    description:
      "Every mayoral candidate in London, Ontario's October 26, 2026 election: platforms, records, and the specificity check.",
    images: ["/opengraph-image.png"],
  },
};

const NAV = [
  ["#glance", "GLANCE"],
  ["#issues", "ISSUES"],
  ["#candidates", "CANDIDATES"],
  ["#race", "THE RACE"],
  ["#vote", "HOW TO VOTE"],
] as const;

export default function MayorPage() {
  const site = getSite();
  const mayor = getMayor();
  const citywide = getCitywide();
  const surnames = mayor.candidates.map((c) => surnameOf(c.name));

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-5">
        <span className="chrome inline-flex items-center gap-2 bg-marigold-tint text-marigold-dark border-[1.5px] border-ink rounded px-3 py-1.5 text-[12px] font-semibold tracking-[0.07em]">
          <span className="w-2 h-2 rounded-full bg-marigold" />
          CITYWIDE: EVERYONE VOTES IN THIS RACE
        </span>
        <h1 className="hd font-display text-[52px] max-[360px]:text-[40px] font-extrabold leading-[0.95] tracking-[-0.02em] mt-3.5 mb-2.5">
          The Mayor&rsquo;s Race
        </h1>
        <p className="m-0 text-[16px] leading-normal text-subink">
          One mayor for all of London, with strong-mayor powers over the
          budget.
        </p>
        <div className="mt-3">
          <ResearchedLine
            date={mayor.researchedDate}
            extra={`${mayor.candidates.length} candidate${
              mayor.candidates.length === 1 ? "" : "s"
            } registered`}
          />
        </div>
      </section>

      <SectionNav items={NAV} />

      <section id="glance" className="px-5 pt-6 pb-1">
        <SectionHeader eyebrow="THE SHORT VERSION" title="The race at a glance" />
        <p className="text-[17px] leading-[1.65] m-0 mt-3">{mayor.glance}</p>
      </section>

      <section className="px-5 pt-5 pb-1">
        <StrongMayorStrip />
      </section>

      <ForkDivider />

      <section id="issues" className="px-5 pt-1 pb-1">
        <SectionHeader
          eyebrow="WHAT'S AT STAKE"
          title="The issues, explained"
          sub="Every citywide file in one place: the situation, the numbers, and what to ask the people who want to run the city."
        />
        <div className="flex flex-col gap-3.5 mt-4">
          {citywide.issues.map((issue, i) => (
            <IssueCard key={i} issue={issue} defaultOpen={i === 0} />
          ))}
        </div>
      </section>

      <section className="px-5 pt-5 pb-1">
        <WardIssuesLinks lead="These are the citywide files; your ward has its own list too." />
      </section>

      <section id="candidates" className="px-5 pt-7 pb-1">
        <SectionHeader
          eyebrow="THE FIELD"
          title="Who's running"
          sub="Listed alphabetically. Identical treatment for every candidate. That's the deal."
        />
        {mayor.candidates.length === 0 ? (
          <div className="border-2 border-dashed border-grey-warm rounded-md bg-paper px-[22px] py-5 mt-3">
            <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep mb-2">
              COMING AFTER NOMINATIONS CLOSE
            </div>
            <h2 className="hd font-display text-[22px] font-bold leading-[1.1] m-0 mb-2.5">
              No candidates registered yet
            </h2>
            <p className="text-[15px] leading-[1.6] text-subink m-0">
              No candidates have registered here yet. They&rsquo;ll be listed
              here after nominations close on August 21, 2026.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-2 mb-4 mt-3">
              {mayor.candidates.map((c) => (
                <a
                  key={c.slug}
                  href={`#${c.slug}`}
                  className="chrome text-[12px] tracking-[0.05em] no-underline text-teal-deep bg-teal-tint rounded px-3 py-2 hover:bg-marigold-tint hover:text-ink"
                >
                  {surnameOf(c.name).toUpperCase()}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              {mayor.candidates.map((c) => (
                <CandidateCard
                  key={c.slug}
                  candidate={c}
                  postElection={site.postElection}
                />
              ))}
            </div>
            {mayor.compare && mayor.compare.length > 0 && (
              <CompareTable candidateNames={surnames} rows={mayor.compare} />
            )}
          </>
        )}
      </section>

      <section id="race" className="px-5 pt-7 pb-1">
        <SectionHeader eyebrow="THE DYNAMICS" title="The race" />
        <div className="text-[16.5px] leading-[1.7] flex flex-col gap-3.5 mt-3">
          {mayor.race.map((p, i) => (
            <p key={i} className="m-0">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* how to be heard — change can start now, not just in October */}
      <section className="px-5 pt-7">
        <BeHeardStrip />
      </section>

      {/* also on your ballot — your ward + the trustee */}
      <OnYourBallot exclude="mayor" />

      {/* closing nudge — empowerment brand moment */}
      <section className="px-5 pt-7">
        <div className="bg-ink text-paper border-2 border-ink rounded-md px-[22px] py-6">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-marigold mb-2.5">
            Before you go
          </div>
          <h2 className="hd font-display text-[27px] font-extrabold leading-[1.06] m-0 mb-3">
            It comes down to who shows up
          </h2>
          <p className="text-[15.5px] leading-[1.62] m-0 text-cream-dim">
            Everyone in London votes for mayor, and it&rsquo;s decided by{" "}
            <span className="text-paper font-bold">whoever turns out</span>. In a
            low-turnout election that&rsquo;s a smaller group than you&rsquo;d
            think, so your vote weighs more, not less. You&rsquo;ve got the whole
            race. The rest is October 26.
          </p>
        </div>
      </section>

      <section id="vote" className="px-5 pt-7 pb-2">
        <SectionHeader eyebrow="BEFORE OCT 26" title="How to vote" />
        <div className="mt-3.5">
          <DatesStrip dates={site.advanceDates} />
        </div>
        <p className="text-[15px] leading-relaxed mt-3.5 mb-0 text-subink">
          You&rsquo;ll need ID with your name and address.{" "}
          <Link href="/how-to-vote/" className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]">
            Full voting guide: where, what to bring, who can vote →
          </Link>
        </p>
      </section>

      {mayor.gaps && mayor.gaps.length > 0 && (
        <section className="px-5 pt-6">
          <details className="bg-paper border-2 border-dashed border-grey-warm rounded-md">
            <summary className="list-none cursor-pointer px-[18px] py-3 chrome text-[12px] tracking-[0.08em] text-subink">
              WHAT WE COULDN&rsquo;T CONFIRM YET ▾
            </summary>
            <ul className="mt-0 mb-3.5 pl-9 pr-4 text-[14px] leading-[1.65] text-subink">
              {mayor.gaps.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>
          </details>
        </section>
      )}

      </main>
      <SiteFooter
        researchedDate={mayor.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Page ends here. You've got the whole race."
      />
    </div>
  );
}
