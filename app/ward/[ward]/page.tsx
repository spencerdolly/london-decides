import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { CandidateCard } from "@/components/candidate-card";
import { CompareTable } from "@/components/compare-table";
import { IssueCard } from "@/components/issue-card";
import { SectionNav } from "@/components/section-nav";
import { WardMap } from "@/components/ward-map";
import {
  DatesStrip,
  ForkDivider,
  ResearchedLine,
  SeatStatusBadge,
  SectionHeader,
} from "@/components/ui";
import { getSite, getWard, getWardNumbers } from "@/lib/content";
import { surnameOf } from "@/lib/names";
import { BeHeardStrip } from "@/components/be-heard";
import { OnYourBallot } from "@/components/on-your-ballot";
import Link from "next/link";

export function generateStaticParams() {
  return getWardNumbers().map((n) => ({ ward: String(n) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ward: string }>;
}): Promise<Metadata> {
  const { ward } = await params;
  return {
    title: `Ward ${ward}: London Decides`,
    description: `Who's running in Ward ${ward}, what the ward is wrestling with, and how to vote. London, Ontario, October 26, 2026.`,
    openGraph: { title: `Ward ${ward}: London Decides`, description: `Who's running in Ward ${ward}, what the ward is wrestling with, and how to vote.`, type: "article", images: ["/opengraph-image.png"] },
    twitter: { card: "summary_large_image", title: `Ward ${ward}: London Decides`, description: `Who's running in Ward ${ward}, what the ward is wrestling with, and how to vote.`, images: ["/opengraph-image.png"] },
  };
}

const NAV = [
  ["#glance", "GLANCE"],
  ["#issues", "ISSUES"],
  ["#candidates", "CANDIDATES"],
  ["#race", "THE RACE"],
  ["#vote", "HOW TO VOTE"],
] as const;

export default async function WardPage({
  params,
}: {
  params: Promise<{ ward: string }>;
}) {
  const { ward: wardParam } = await params;
  const site = getSite();
  const ward = getWard(parseInt(wardParam, 10));
  const surnames = ward.candidates.map((c) => surnameOf(c.name));

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      {/* ward header */}
      <section className="px-5 pt-7 pb-5 flex gap-4 items-start justify-between">
        <div className="min-w-0">
          <SeatStatusBadge
            status={ward.seatStatus}
            postElection={site.postElection}
          />
          <h1 className="hd font-display text-[52px] max-[360px]:text-[40px] font-extrabold leading-[0.95] tracking-[-0.02em] mt-3.5 mb-2.5">
            {ward.title}
          </h1>
          <p className="m-0 text-[16px] leading-normal text-subink">
            {ward.region}
          </p>
          <div className="mt-3">
            <ResearchedLine
              date={ward.researchedDate}
              extra={`${ward.candidates.length} candidate${
                ward.candidates.length === 1 ? "" : "s"
              } registered`}
            />
          </div>
        </div>
        <WardMap
          highlightWard={ward.number}
          className="w-[104px] flex-none mt-1.5 h-auto"
          labelSize={30}
        />
      </section>

      {/* sticky mini-nav */}
      <SectionNav items={NAV} />

      {/* at a glance */}
      <section id="glance" className="px-5 pt-6 pb-1">
        <SectionHeader eyebrow="THE SHORT VERSION" title="Your ward at a glance" />
        <p className="text-[17px] leading-[1.65] m-0 mt-3">{ward.glance}</p>
      </section>

      <ForkDivider />

      {/* issues */}
      <section id="issues" className="px-5 pt-1 pb-1">
        <SectionHeader
          eyebrow="WHAT'S AT STAKE"
          title={`What ${ward.title} is wrestling with`}
          sub="Honestly told: the situation, the numbers, and what to ask the people who want your vote."
        />
        <div className="flex flex-col gap-3.5 mt-4">
          {ward.issues.map((issue, i) => (
            <IssueCard key={i} issue={issue} defaultOpen={i === 0} />
          ))}
        </div>
      </section>

      {/* candidates */}
      <section id="candidates" className="px-5 pt-7 pb-1">
        <SectionHeader
          eyebrow="THE FIELD"
          title="Who's running"
          sub="Listed alphabetically. Identical treatment for every candidate. That's the deal."
        />
        {ward.candidates.length === 0 ? (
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
              {ward.candidates.map((c) => (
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
              {ward.candidates.map((c) => (
                <CandidateCard
                  key={c.slug}
                  candidate={c}
                  postElection={site.postElection}
                />
              ))}
            </div>
            {ward.compare && ward.compare.length > 0 && (
              <CompareTable candidateNames={surnames} rows={ward.compare} />
            )}
          </>
        )}
      </section>

      {/* the race */}
      <section id="race" className="px-5 pt-7 pb-1">
        <SectionHeader eyebrow="THE DYNAMICS" title="The race" />
        <div className="text-[16.5px] leading-[1.7] flex flex-col gap-3.5 mt-3">
          {ward.race.map((p, i) => (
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

      {/* also on your ballot — the mayor + the trustee */}
      <OnYourBallot exclude="ward" />

      {/* closing nudge — empowerment brand moment */}
      <section className="px-5 pt-7">
        <div className="bg-ink text-paper border-2 border-ink rounded-md px-[22px] py-6">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-marigold mb-2.5">
            Before you go
          </div>
          <h2 className="hd font-display text-[27px] font-extrabold leading-[1.06] m-0 mb-3">
            The rest is showing up
          </h2>
          <p className="text-[15.5px] leading-[1.62] m-0 text-cream-dim">
            You&rsquo;ve read the ward. Ward races here can come down to{" "}
            <span className="text-paper font-bold">
              a few hundred ballots, sometimes fewer
            </span>
            . In a race that close, your vote is one of the ones that decides
            it. You don&rsquo;t need to know everything. You just need to show
            up, informed.
          </p>
        </div>
      </section>

      {/* how to vote */}
      <section id="vote" className="px-5 pt-7 pb-2">
        <SectionHeader
          eyebrow="BEFORE OCT 26"
          title={`How to vote in ${ward.title}`}
        />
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

      {ward.gaps && ward.gaps.length > 0 && (
        <section className="px-5 pt-6">
          <details className="bg-paper border-2 border-dashed border-grey-warm rounded-md">
            <summary className="list-none cursor-pointer px-[18px] py-3 chrome text-[12px] tracking-[0.08em] text-subink">
              WHAT WE COULDN&rsquo;T CONFIRM YET ▾
            </summary>
            <ul className="mt-0 mb-3.5 pl-9 pr-4 text-[14px] leading-[1.65] text-subink">
              {ward.gaps.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>
          </details>
        </section>
      )}

      </main>
      <SiteFooter
        researchedDate={ward.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Page ends here. You've got the whole ward."
      />
    </div>
  );
}
