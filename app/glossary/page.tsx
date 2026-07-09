import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { getGlossary, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Glossary — London Decides",
  description:
    "BIA, CIP, strong-mayor powers, deemed adopted: London, Ontario municipal jargon in plain sentences.",
};

export default function GlossaryPage() {
  const site = getSite();
  const glossary = getGlossary();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">
      <section className="px-5 pt-7 pb-2">
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          Glossary
        </h1>
        <p className="text-[16.5px] leading-relaxed m-0 text-subink">
          City-hall jargon, one plain sentence at a time.
        </p>
      </section>
      <section className="px-5 pt-4 pb-2">
        <dl className="m-0 bg-card border-2 border-ink rounded-md overflow-hidden">
          {glossary.terms.map((t, i) => (
            <div
              key={t.term}
              className={`px-[22px] py-4 ${
                i > 0 ? "border-t border-line-soft" : ""
              }`}
            >
              <dt className="font-display text-[17px] font-bold text-teal-deep">
                {t.term}
              </dt>
              <dd className="m-0 mt-1 text-[15px] leading-[1.65] text-subink">
                {t.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      </main>
      <SiteFooter
        researchedDate={glossary.researchedDate ?? site.researchedDate}
        correctionsEmail={site.correctionsEmail}
      />
    </div>
  );
}
