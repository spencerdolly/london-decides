import Link from "next/link";
import {
  DatesStrip,
  ForkDivider,
  SectionHeader,
  SourceChip,
} from "@/components/ui";
import { SiteFooter, SiteMenu, Wordmark } from "@/components/site-chrome";
import { WardFinder } from "@/components/ward-finder";
import { SupportThis } from "@/components/support-this";
import {
  getCitywide,
  getHardFile,
  getMayor,
  getSite,
  getWardNumbers,
  getWard,
} from "@/lib/content";
import { OFFICIAL_MAP_URL, getFsaMap } from "@/lib/wards";

const RECEIPTS: [string, string, string][] = [
  ["How They Voted", "12 landmark votes, minutes-linked", "/votes/"],
  ["The Money: 2022", "every campaign's public filing", "/money-2022/"],
  ["Councillor Office Spending", "what each office billed, 2023–2026", "/spending/"],
  [
    "What Council Is Paid",
    "salary, stipends and benefits, from the signed statements",
    "/pay/",
  ],
  [
    "The Conduct File",
    "every public Integrity Commissioner matter, both ways",
    "/integrity/",
  ],
];

const FILE_ICONS: Record<string, React.ReactNode> = {
  homelessness: <path d="M4 13 L12 5l8 8 M6.5 11.5 V19 h11 v-7.5 M10 19 v-4.5 h4 V19" />,
  housing: (
    <path d="M4 20 h16 M7.5 20 V4.5 M7.5 4.5 H18 M7.5 9 L13 4.5 M16 4.5 v4 M14.2 8.5 h3.6 v3.6 h-3.6 Z" />
  ),
  safety: (
    <path d="M12 3.5 l7 2.6 v5.2 c0 4.6 -3.1 7.2 -7 8.7 c-3.9 -1.5 -7 -4.1 -7 -8.7 V6.1 Z M9 11.8 l2.1 2.1 4-4.6" />
  ),
  downtown: (
    <path d="M4 19 h16 M6 19 V9 h4.5 v10 M10.5 12 h4 v7 M14.5 19 V6 h4 v13 M8 11.5 h.01 M16.5 8.5 h.01 M16.5 11.5 h.01" />
  ),
  taxes: (
    <path d="M12 4 v16 M16 6.5 c-1.5-1.5-6.5-1.7-6.5 1.5 s6.5 1.6 6.5 4.8 c0 3.2-5 3-6.9 1.4" />
  ),
  transit: (
    <path d="M5.5 5 h13 v10.5 a2 2 0 0 1-2 2 h-9 a2 2 0 0 1-2-2 Z M5.5 9.5 h13 M8.5 17.5 v2 M15.5 17.5 v2 M8 14 h.01 M16 14 h.01" />
  ),
};

export default function Home() {
  const site = getSite();
  const citywide = getCitywide();
  const mayor = getMayor();
  const wardNumbers = getWardNumbers();
  const wards = wardNumbers.map((n) => {
    const w = getWard(n);
    return { number: w.number, region: w.region };
  });
  const fsa = getFsaMap();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <a
        href="#main"
        className="chrome sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-2 focus:left-2 focus:bg-ink focus:text-paper focus:px-3 focus:py-2 focus:rounded focus:text-[12px] no-underline"
      >
        Skip to content
      </a>

      {/* header — river rule below */}
      <header className="flex items-center justify-between px-5 py-4 bg-ink border-b-4 border-teal">
        <Link href="/" className="text-paper no-underline">
          <Wordmark size={17} />
        </Link>
        <SiteMenu />
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        {/* hero — river rule below */}
        <div className="bg-ink text-paper px-5 pt-6 pb-8 border-b-4 border-teal">
          <div className="chrome text-[12px] tracking-[0.1em] text-marigold mb-3.5">
            MUNICIPAL ELECTION · MON OCT 26
          </div>
          <h1 className="font-display text-[52px] max-[360px]:text-[44px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 uppercase">
            Your ward.
            <br />
            Your city.
            <br />
            <span className="text-teal-soft">Your call.</span>
          </h1>
          <p className="text-[16.5px] leading-[1.55] mt-4 mb-6 text-cream-dim">
            The whole election in one honest place: the races, the records,{" "}
            <Link
              href="#receipts"
              className="text-paper underline decoration-teal-soft decoration-2 underline-offset-2"
            >
              the receipts
            </Link>
            . All sourced. You decide.
          </p>
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-[7px] h-[3px] bg-teal-soft flex-none" aria-hidden="true" />
            <span className="chrome text-[12px] tracking-[0.09em] text-teal-soft">
              START HERE · FIND WHAT&rsquo;S ON YOUR BALLOT
            </span>
          </div>
          <div id="find" className="scroll-mt-4">
            <WardFinder wards={wards} fsa={fsa} officialMapUrl={OFFICIAL_MAP_URL} />
          </div>
          <a
            href={OFFICIAL_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="chrome inline-block text-[13px] tracking-[0.05em] font-semibold text-teal-soft mt-3.5 py-2 underline decoration-2 underline-offset-[3px] decoration-teal-soft"
          >
            NOT SURE WHICH WARD? CHECK THE CITY&rsquo;S OFFICIAL MAP ↗
          </a>
          <p className="text-[16.5px] leading-[1.45] font-semibold text-paper mt-5 mb-0">
            Barely 1 in 4 Londoners turned out in 2022, so the ones who show
            up <span className="text-teal-soft">decide the whole city</span>. On
            October 26, be one of them.
          </p>
        </div>

        {/* trust line — the hero's claims, made checkable up top */}
        <div className="px-5 pt-4 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[12.5px] text-subink">
          <span>Nonpartisan. No ads, no endorsements. Every claim sourced.</span>
          <Link
            href="/methodology/"
            className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]"
          >
            How we source →
          </Link>
        </div>

        {/* when + how to vote — tight under the finder */}
        <section className="px-5 pt-5">
          <DatesStrip dates={site.advanceDates} />
          <Link
            href="/how-to-vote/"
            className="flex items-center justify-between gap-3 mt-2 bg-card border-2 border-ink rounded-md px-4 py-3.5 no-underline text-ink hover:bg-marigold-tint"
          >
            <span className="text-[15.5px]">
              <strong>How to vote</strong>: dates, ID, advance polls, in three
              steps
            </span>
            <span className="font-display font-extrabold text-teal text-[18px]">
              →
            </span>
          </Link>
        </section>

        {/* on every ballot — the three races (the one marigold eyebrow) */}
        <section className="px-5 pt-11">
          <SectionHeader
            eyebrow="THREE RACES, ONE BALLOT"
            title="On every ballot"
            accent="marigold"
            sub="A mayor, your ward councillor, and a school-board trustee. You'll mark all three on October 26."
          />
          <div className="flex flex-col gap-2 mt-3.5">
            <Link
              href="/mayor/"
              className="flex items-center justify-between gap-3 border-2 border-ink rounded-md px-[18px] py-4 no-underline text-ink bg-marigold-tint hover:bg-marigold-hover"
            >
              <div>
                <div className="font-display text-[19px] font-extrabold">
                  THE MAYOR&rsquo;S RACE
                </div>
                <div className="text-[14px] text-subink mt-0.5">
                  {mayor.candidates.length} candidates · strong-mayor powers
                  over the budget
                </div>
              </div>
              <span className="text-[20px] font-extrabold">→</span>
            </Link>
            <Link
              href="/wards/"
              className="flex items-center justify-between gap-3 border-2 border-ink rounded-md px-[18px] py-4 no-underline text-ink bg-card hover:bg-marigold-tint"
            >
              <div>
                <div className="font-display text-[19px] font-extrabold">
                  YOUR WARD COUNCILLOR
                </div>
                <div className="text-[14px] text-subink mt-0.5">
                  The race closest to your street. Find your ward
                </div>
              </div>
              <span className="text-[20px] font-extrabold">→</span>
            </Link>
            <Link
              href="/school-boards/"
              className="flex items-center justify-between gap-3 border-2 border-ink rounded-md px-[18px] py-4 no-underline text-ink bg-card hover:bg-marigold-tint"
            >
              <div>
                <div className="font-display text-[19px] font-extrabold">
                  YOUR SCHOOL BOARD VOTE
                </div>
                <div className="text-[14px] text-subink mt-0.5">
                  The most overlooked race on your ballot · Thames Valley is under
                  provincial control right now
                </div>
              </div>
              <span className="text-[20px] font-extrabold">→</span>
            </Link>
          </div>
        </section>

        <ForkDivider />

        {/* the hard files */}
        <section className="px-5 pt-9">
          <SectionHeader
            eyebrow="THE ISSUES, IN DEPTH · OPTIONS AND REAL COSTS"
            title="The hard files"
            sub="Read one, read none, or come back later. You don't need all of these to vote well."
          />
          <div className="grid grid-cols-2 gap-2.5 max-[380px]:grid-cols-1 mt-3.5">
            {(
              ["homelessness", "housing", "downtown", "safety", "taxes", "transit"] as const
            ).map((slug) => {
              const f = getHardFile(slug);
              const hook = f.kicker.split("·")[0].trim();
              return (
                <Link
                  key={slug}
                  href={`/files/${slug}/`}
                  className="border-2 border-ink rounded-md px-4 py-3.5 no-underline text-ink bg-card hover:bg-marigold-tint flex flex-col gap-1.5 min-h-[132px]"
                >
                  <span className="flex items-center gap-2">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#14595F"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="flex-none"
                    >
                      {FILE_ICONS[slug]}
                    </svg>
                    <span className="chrome text-[11px] tracking-[0.07em] text-teal-deep">
                      {slug.toUpperCase()}
                    </span>
                  </span>
                  <span className="font-display text-[19px] font-extrabold leading-[1.05]">
                    {hook}
                  </span>
                  <span className="text-[13px] text-subink leading-snug mt-auto">
                    {f.title} <span className="text-teal-deep font-bold">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* the receipts — a bound ledger panel */}
        <section id="receipts" className="px-5 pt-11 scroll-mt-4">
          <SectionHeader
            eyebrow="THE RECORD · VOTES, MONEY, PAY, CONDUCT"
            title="The receipts"
            sub="Built only from the City's own minutes, public filings, and signed statements. Every row links to the primary document."
          />
          <div className="mt-3.5 border-2 border-ink rounded-md bg-card overflow-hidden">
            {RECEIPTS.map(([label, sub, href], i) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center justify-between gap-3 px-[18px] py-4 no-underline text-ink hover:bg-marigold-tint ${
                  i < RECEIPTS.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <span>
                  <span className="font-display text-[16.5px] font-bold block leading-tight">
                    {label}
                  </span>
                  <span className="text-[13.5px] text-subink block mt-0.5">
                    {sub}
                  </span>
                </span>
                <span className="text-teal-deep font-bold text-[18px]">→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* why vote — closing crescendo, in the dark "show up" treatment */}
        <section className="px-5 pt-11">
          <div className="bg-ink text-paper border-2 border-ink rounded-md p-[22px]">
            <div className="chrome text-[11.5px] tracking-[0.07em] text-marigold mb-2.5">
              Why this matters
            </div>
            <h2 className="hd font-display text-[26px] max-[360px]:text-[22px] font-extrabold leading-[1.06] m-0 mb-4">
              Your vote counts for more than you think
            </h2>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div className="font-display text-[64px] font-extrabold leading-[0.95] tracking-[-0.03em] text-paper">
                {citywide.whyVote.stat.replace("%", "")}
                <span className="text-[36px]">%</span>
              </div>
              <svg
                width="148"
                height="56"
                viewBox="0 0 76 28"
                aria-hidden="true"
                className="mb-1.5"
              >
                {[0, 1, 2, 3].map((i) => (
                  <g key={i} transform={`translate(${i * 20},0)`}>
                    <circle
                      cx="8"
                      cy="5.5"
                      r="4.5"
                      fill={i === 0 ? "#7FB3B8" : "none"}
                      stroke={i === 0 ? "#7FB3B8" : "#857E72"}
                      strokeWidth="2"
                    />
                    <path
                      d="M1 27 C1 17 15 17 15 27 Z"
                      fill={i === 0 ? "#7FB3B8" : "none"}
                      stroke={i === 0 ? "#7FB3B8" : "#857E72"}
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </g>
                ))}
              </svg>
            </div>
            <p className="text-[16px] leading-[1.55] mt-2.5 mb-0 text-cream-dim">
              {citywide.whyVote.text}{" "}
              <SourceChip source={citywide.whyVote.source} onDark />
            </p>
            <Link
              href="/why-vote/"
              className="chrome inline-flex items-center gap-1.5 mt-4 border-2 border-teal-soft rounded-md px-3.5 py-2 text-[12px] tracking-[0.06em] font-semibold text-teal-soft no-underline hover:bg-teal-deep"
            >
              WHY YOUR VOTE IS BIGGER THAN YOU THINK →
            </Link>
          </div>
        </section>

        <SupportThis correctionsEmail={site.correctionsEmail} />
      </main>

      <SiteFooter
        researchedDate={site.researchedDate}
        correctionsEmail={site.correctionsEmail}
      />
    </div>
  );
}
