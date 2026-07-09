import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SectionHeader, SourceChip } from "@/components/ui";
import { getSite, getWhyVote } from "@/lib/content";

export const metadata: Metadata = {
  title: "Why Your Vote Matters — London Decides",
  description:
    "In London, races are won by a few dozen votes and a small group of neighbours decides the whole city. Why showing up matters: local, sourced examples. October 26, 2026.",
  openGraph: {
    title: "Why Your Vote Matters — London Decides",
    description:
      "Races here are won by a few dozen votes, and people coming together move real decisions. The collective-power case, with local sourced examples.",
    type: "article",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Your Vote Matters — London Decides",
    description:
      "Races here are won by a few dozen votes, and people coming together move real decisions. The collective-power case, with local sourced examples.",
    images: ["/opengraph-image.png"],
  },
};

export default function WhyVotePage() {
  const site = getSite();
  const wv = getWhyVote();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-2">
        <div className="kicker text-marigold-dark mb-3">{wv.kicker}</div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[34px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-3.5">
          {wv.title}
        </h1>
        {wv.intro.map((p, i) => (
          <p
            key={i}
            className="text-[16.5px] leading-[1.6] m-0 mb-3 last:mb-0 text-subink"
          >
            {p}
          </p>
        ))}
      </section>

      {wv.sections.map((s, i) => (
        <section key={i} className="px-5 pt-9">
          <SectionHeader eyebrow={s.eyebrow} title={s.heading} sub={s.lead} />
          <ul className="m-0 p-0 list-none flex flex-col gap-3.5 mt-3.5">
            {s.items.map((it, j) => (
              <li key={j} className="text-[15.5px] leading-[1.6] pl-4 relative">
                <span
                  className="absolute left-0 top-[9px] w-1.5 h-1.5 bg-teal-deep rounded-[1px]"
                  aria-hidden="true"
                />
                {it.text} <SourceChip source={it.source} />
              </li>
            ))}
          </ul>
          {s.note && (
            <div className="mt-4 border-l-[3px] border-marigold pl-3.5">
              <p className="text-[15px] leading-[1.6] m-0 font-semibold text-ink">
                {s.note}
              </p>
            </div>
          )}
        </section>
      ))}

      {/* closing nudge — the "show up" brand moment */}
      <section className="px-5 pt-9 pb-2">
        <div className="bg-ink text-paper border-2 border-ink rounded-md px-[22px] py-6">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-marigold mb-2.5">
            Before you go
          </div>
          <h2 className="hd font-display text-[26px] font-extrabold leading-[1.06] m-0 mb-3">
            Then show up
          </h2>
          <p className="text-[15.5px] leading-[1.62] m-0 text-cream-dim">
            You don&rsquo;t need to know everything, just what&rsquo;s on your
            ballot and where to go.{" "}
            <Link href="/#find" className="text-teal-soft font-bold underline decoration-2 underline-offset-[3px]">
              Find your ward →
            </Link>{" "}
            or{" "}
            <Link href="/how-to-vote/" className="text-teal-soft font-bold underline decoration-2 underline-offset-[3px]">
              see how to vote →
            </Link>
          </p>
        </div>
      </section>

      </main>
      <SiteFooter
        researchedDate={wv.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="The rest is October 26."
      />
    </div>
  );
}
