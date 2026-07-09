import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SupportThis } from "@/components/support-this";
import { getMethodology, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Methodology — London Decides",
  description:
    "How London Decides was researched: sources, rules, the specificity check, update policy, and corrections.",
};

export default function MethodologyPage() {
  const site = getSite();
  const m = getMethodology();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">
      <section className="px-5 pt-7 pb-2">
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          How we researched this
        </h1>
        <p className="text-[16.5px] leading-relaxed m-0 text-subink">
          The trust page. If you only read one thing about us, read this.
        </p>
        {/* how a claim gets onto this site */}
        <div className="mt-4 border-2 border-ink rounded-md bg-card overflow-hidden">
          <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep px-[18px] pt-3 pb-1.5">
            HOW A CLAIM GETS ONTO THIS SITE
          </div>
          <div className="grid grid-cols-2 max-[420px]:grid-cols-1">
            {[
              ["RESEARCH", "public documents, candidate sites, news"],
              ["SOURCE", "a link on the claim, or it doesn't run"],
              ["CAN'T VERIFY?", "published as a gap, in the open"],
              ["CORRECT", "errors fixed promptly, and noted"],
            ].map(([label, body], i) => (
              <div
                key={label}
                className={`px-[18px] py-2.5 border-t border-line-soft ${i % 2 === 0 ? "min-[421px]:border-r" : ""}`}
              >
                <span className="chrome text-[11px] tracking-[0.07em] text-marigold-dark">
                  {i + 1} · {label}
                </span>
                <span className="block text-[13px] text-subink leading-snug">
                  {body}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 pt-4 flex flex-col gap-3.5">
        {m.sections.map((s, i) => (
          <div
            key={i}
            className="bg-card border-2 border-ink rounded-md px-[22px] py-5"
          >
            <h2 className="hd font-display text-[21px] font-bold leading-[1.05] m-0 mb-3">
              {s.title}
            </h2>
            {s.body.map((p, j) => (
              <p
                key={j}
                className="m-0 mb-2.5 text-[15.5px] leading-[1.65] last:mb-0"
              >
                {p}
              </p>
            ))}
          </div>
        ))}
        <div className="bg-marigold-tint border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[21px] font-bold leading-[1.05] m-0 mb-2">
            Spot an error
          </h2>
          <p className="m-0 text-[15.5px] leading-[1.65]">
            Tell us:{" "}
            <a
              href={`mailto:${m.correctionsEmail ?? site.correctionsEmail}`}
              className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]"
            >
              {m.correctionsEmail ?? site.correctionsEmail}
            </a>
            . Corrections are made promptly and noted. Candidates have the same
            path. Send updates or corrections any time.
          </p>
        </div>
      </section>
      <SupportThis correctionsEmail={site.correctionsEmail} />
      </main>
      <SiteFooter
        researchedDate={m.researchedDate}
        correctionsEmail={site.correctionsEmail}
      />
    </div>
  );
}
