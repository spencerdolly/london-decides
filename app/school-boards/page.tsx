import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SectionNav } from "@/components/section-nav";
import { OnYourBallot } from "@/components/on-your-ballot";
import {
  ForkDivider,
  ResearchedLine,
  SectionHeader,
  SourceChip,
} from "@/components/ui";
import { getSchoolBoards, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Your School Board Vote — London Decides",
  description:
    "The most overlooked race on your ballot: how school board trustees work in London, Ontario, why Thames Valley is under provincial control, and what to ask the candidates. October 26, 2026.",
  openGraph: {
    title: "Your School Board Vote — London Decides",
    description:
      "How school board trustees work in London, Ontario, why Thames Valley is under provincial supervision, and what to ask the candidates.",
    type: "article",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your School Board Vote — London Decides",
    description:
      "How school board trustees work in London, Ontario, why Thames Valley is under provincial supervision, and what to ask the candidates.",
    images: ["/opengraph-image.png"],
  },
};

const NAV = [
  ["#ballot", "BALLOT"],
  ["#decides", "WHO DECIDES"],
  ["#catch", "THE CATCH"],
  ["#heard", "BE HEARD"],
  ["#ask", "ASK"],
] as const;

export default function SchoolBoardsPage() {
  const site = getSite();
  const sb = getSchoolBoards();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-5">
        <span className="chrome inline-flex items-center gap-2 bg-marigold-tint text-marigold-dark border-[1.5px] border-ink rounded px-3 py-1.5 text-[12px] font-semibold tracking-[0.07em]">
          <span className="w-2 h-2 rounded-full bg-marigold" />
          {sb.kicker}
        </span>
        <h1 className="hd font-display text-[52px] max-[360px]:text-[40px] font-extrabold leading-[0.95] tracking-[-0.02em] mt-3.5 mb-2.5">
          {sb.title}
        </h1>
        <p className="m-0 text-[16px] leading-normal text-subink">
          {sb.glance}
        </p>
        <div className="mt-3">
          <ResearchedLine date={sb.researchedDate} />
        </div>
      </section>

      <SectionNav items={NAV} />

      {/* 1 — what you're voting for */}
      <section id="ballot" className="px-5 pt-6 pb-1">
        <SectionHeader eyebrow="YOUR BALLOT" title={sb.ballot.heading} />
        <p className="text-[16px] leading-[1.65] m-0 mb-4 mt-3">
          {sb.ballot.intro}
        </p>
        <div className="flex flex-col gap-2.5">
          {sb.ballot.boards.map((b) => (
            <div
              key={b.name}
              className="border-2 border-ink rounded-md bg-card px-[18px] py-3.5"
            >
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <span className="font-display text-[18px] font-extrabold leading-tight">
                  {b.name}
                </span>
                <span className="chrome text-[11px] tracking-[0.06em] text-teal-deep whitespace-nowrap">
                  {b.marks}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2 flex-wrap">
                <span className="chrome text-[11px] tracking-[0.05em] text-subink">
                  {b.system.toUpperCase()}
                </span>
                {b.isDefault && (
                  <span className="chrome text-[10.5px] tracking-[0.05em] bg-marigold-tint text-marigold-dark rounded px-1.5 py-0.5">
                    MOST LONDONERS, BY DEFAULT
                  </span>
                )}
              </div>
              {b.note && (
                <p className="text-[13.5px] leading-snug text-subink mt-1.5 mb-0">
                  {b.note}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="text-[14.5px] leading-[1.6] text-subink mt-3.5 mb-0">
          {sb.ballot.findYours.text}{" "}
          <SourceChip source={sb.ballot.findYours.source} />
        </p>
      </section>

      <ForkDivider />

      {/* 2 — who decides what */}
      <section id="decides" className="px-5 pt-1 pb-1">
        <SectionHeader eyebrow="JURISDICTION" title={sb.whoDecides.heading} />
        <div className="grid grid-cols-2 max-[420px]:grid-cols-1 gap-2.5 mt-3.5">
          <div className="border-2 border-ink rounded-md bg-teal-tint px-[18px] py-3.5">
            <div className="chrome text-[11px] tracking-[0.07em] text-teal-deep mb-1.5">
              ■ THE BOARD DECIDES
            </div>
            <p className="text-[14.5px] leading-[1.55] m-0">
              {sb.whoDecides.board}
            </p>
          </div>
          <div className="border-2 border-ink rounded-md bg-grey-bg px-[18px] py-3.5">
            <div className="chrome text-[11px] tracking-[0.07em] text-grey-dark mb-1.5">
              □ THE PROVINCE DECIDES
            </div>
            <p className="text-[14.5px] leading-[1.55] m-0">
              {sb.whoDecides.province}
            </p>
          </div>
        </div>
        <p className="text-[15.5px] leading-[1.6] mt-3.5 mb-0">
          {sb.whoDecides.takeaway}{" "}
          <SourceChip source={sb.whoDecides.source} />
        </p>
      </section>

      {/* 3 — the catch: supervision */}
      <section id="catch" className="px-5 pt-7 pb-1">
        <div className="bg-marigold-tint border-2 border-ink rounded-md px-[22px] py-5">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-marigold-dark mb-2">
            THE PART THAT&rsquo;S NOT ON A LAWN SIGN
          </div>
          <h2 className="hd font-display text-[24px] font-extrabold leading-[1.08] m-0 mb-3">
            {sb.supervision.heading}
          </h2>
          <div className="text-[15.5px] leading-[1.65] flex flex-col gap-3">
            {sb.supervision.body.map((p, i) => (
              <p key={i} className="m-0">
                {p}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3.5">
            {sb.supervision.sources.map((s, i) => (
              <SourceChip key={i} source={s} />
            ))}
          </div>
        </div>
        <p className="text-[14.5px] leading-[1.6] text-subink mt-3.5 mb-0">
          {sb.supervision.othersNote.text}{" "}
          <SourceChip source={sb.supervision.othersNote.source} />
        </p>
      </section>

      <ForkDivider />

      {/* 4 — how to be heard */}
      <section id="heard" className="px-5 pt-1 pb-1">
        <SectionHeader eyebrow="GET INVOLVED" title={sb.beHeard.heading} />
        <p className="text-[15.5px] leading-[1.6] m-0 mb-3 mt-3">
          {sb.beHeard.intro}
        </p>
        <ul className="m-0 p-0 list-none flex flex-col gap-3">
          {sb.beHeard.items.map((item, i) => (
            <li key={i} className="text-[15.5px] leading-[1.6] pl-6 relative">
              <span
                className="absolute left-0 top-[7px] w-3 h-3 bg-teal-deep rounded-[2px]"
                aria-hidden="true"
              />
              {item.text} <SourceChip source={item.source} />
            </li>
          ))}
        </ul>
        <p className="text-[15px] leading-[1.6] text-subink mt-3.5 mb-0 italic">
          {sb.beHeard.outro}
        </p>
      </section>

      {/* who's running — roster-pending disclaimer */}
      <section className="px-5 pt-7 pb-1">
        <div className="border-2 border-dashed border-grey-warm rounded-md bg-paper px-[22px] py-5">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep mb-2">
            COMING AFTER NOMINATIONS CLOSE
          </div>
          <h2 className="hd font-display text-[22px] font-bold leading-[1.1] m-0 mb-2.5">
            {sb.whosRunning.heading}
          </h2>
          <p className="text-[15px] leading-[1.6] text-subink m-0">
            {sb.whosRunning.body}
          </p>
        </div>
      </section>

      {/* 5 — what to ask */}
      <section id="ask" className="px-5 pt-7">
        <div className="bg-marigold-tint border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[16px] font-bold leading-[1.05] m-0 mb-1.5 text-marigold-dark tracking-[0.03em]">
            {sb.askCandidates.heading}
          </h2>
          <p className="text-[14.5px] text-subink m-0 mb-3.5">
            Any candidate can say this race matters. These are the questions
            that make them get specific. Bring them to a debate, a doorstep, or
            an email.
          </p>
          <ol className="m-0 pl-[1.5em] list-decimal marker:font-bold marker:text-teal-deep space-y-2.5">
            {sb.askCandidates.questions.map((q, i) => (
              <li key={i} className="text-[15.5px] leading-[1.6] pl-1">
                {q}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* also on your ballot — the mayor + your ward */}
      <OnYourBallot exclude="school-board" />

      {/* closing nudge — empowerment brand moment */}
      <section className="px-5 pt-7">
        <div className="bg-ink text-paper border-2 border-ink rounded-md px-[22px] py-6">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-marigold mb-2.5">
            Before you go
          </div>
          <h2 className="hd font-display text-[27px] font-extrabold leading-[1.06] m-0 mb-3">
            The most overlooked box on your ballot
          </h2>
          <p className="text-[15.5px] leading-[1.62] m-0 text-cream-dim">
            The school board controls one of the biggest public budgets in the
            region, and its decisions close schools and reshape neighbourhoods.
            Yet it&rsquo;s the race no one explains, which makes it the one most
            likely to be left blank. That&rsquo;s the opening:{" "}
            <span className="text-paper font-bold">
              where fewer people weigh in, the ones who do carry more weight
            </span>
            . You don&rsquo;t need to be an education expert. You just need to
            mark the box that&rsquo;s easiest to skip.
          </p>
        </div>
      </section>

      {/* 6 — check it yourself */}
      <section className="px-5 pt-7 pb-2">
        <SectionHeader eyebrow="DON'T TAKE OUR WORD" title={sb.checkIt.heading} />
        <p className="text-[15px] leading-[1.6] text-subink m-0 mt-3">
          {sb.checkIt.body}
        </p>
        <p className="text-[15px] leading-relaxed mt-4 mb-0">
          <Link href="/how-to-vote/" className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]">
            How to vote: dates, ID, and where to go →
          </Link>
        </p>
      </section>

      </main>
      <SiteFooter
        researchedDate={sb.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="Page ends here. Now go mark the box."
      />
    </div>
  );
}
