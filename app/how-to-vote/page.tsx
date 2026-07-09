import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { DatesStrip } from "@/components/ui";
import { getHowToVote, getSite } from "@/lib/content";
import { linkify } from "@/lib/linkify";

export const metadata: Metadata = {
  title: "How To Vote — London Decides",
  description:
    "Dates, ID, advance polls, registration, students, and first-time voters: how to vote in London, Ontario on October 26, 2026.",
};

export default function HowToVotePage() {
  const site = getSite();
  const guide = getHowToVote();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">
      <section className="px-5 pt-7 pb-2">
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-3.5">
          How to vote
        </h1>
        <DatesStrip dates={guide.dates ?? site.advanceDates} />
        {/* three steps, that's it */}
        <div className="mt-4 grid grid-cols-3 max-[420px]:grid-cols-1 gap-2">
          {[
            ["1", "GET ON THE LIST", "registertovoteon.ca, two minutes"],
            ["2", "GRAB ONE ID", "anything with your name and address"],
            ["3", "SHOW UP", "advance days or Oct 26, 10 am – 8 pm"],
          ].map(([n, label, sub]) => (
            <div
              key={n}
              className="border-2 border-ink rounded-md bg-card px-3.5 py-3 flex items-start gap-2.5"
            >
              <span className="flex-none w-7 h-7 rounded-full bg-teal text-paper font-display font-extrabold text-[15px] flex items-center justify-center">
                {n}
              </span>
              <span>
                <span className="chrome block text-[11px] tracking-[0.07em] text-teal-deep">
                  {label}
                </span>
                <span className="text-[12.5px] text-subink leading-snug block">
                  {linkify(sub)}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="px-5 pt-5 flex flex-col gap-3.5">
        {guide.sections.map((s, i) => (
          <div
            key={i}
            className="bg-card border-2 border-ink rounded-md px-[22px] py-5"
          >
            <h2 className="hd font-display text-[23px] font-bold leading-[1.05] m-0 mb-3">
              {s.title}
            </h2>
            {s.body.map((p, j) => (
              <p
                key={j}
                className="m-0 mb-2.5 text-[15.5px] leading-[1.65] last:mb-0"
              >
                {linkify(p)}
              </p>
            ))}
            {s.checklist && s.checklist.length > 0 && (
              <ul className="mt-3 mb-0 p-0 list-none flex flex-col gap-2">
                {s.checklist.map((item, k) => (
                  <li
                    key={k}
                    className="text-[15px] leading-normal pl-6 relative"
                  >
                    <span
                      className="absolute left-0 top-[5px] w-3.5 h-3.5 border-2 border-teal-deep rounded-sm"
                      aria-hidden="true"
                    />
                    {linkify(item)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
      </main>
      <SiteFooter
        researchedDate={guide.researchedDate}
        correctionsEmail={site.correctionsEmail}
      />
    </div>
  );
}
