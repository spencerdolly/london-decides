import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { WardMap, WardMapCaption } from "@/components/ward-map";
import { getSite, getWardNumbers } from "@/lib/content";

export default function NotFound() {
  const site = getSite();
  const wardNumbers = getWardNumbers();
  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader backLabel="Back to the start" />
      <main id="main" tabIndex={-1} className="outline-none">
      <section className="px-5 pt-8 pb-2">
        <div className="kicker text-subink mb-3">
          404 · PAGE NOT FOUND
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-3">
          This page took a wrong turn at the Forks
        </h1>
        <p className="text-[16.5px] leading-relaxed m-0 text-subink">
          The address may be mistyped or out of date. Everything on the site is
          two taps away from here.
        </p>
      </section>
      <div className="px-3.5 pt-4">
        <WardMap linked />
        <div className="px-1.5">
          <WardMapCaption />
        </div>
      </div>
      <div className="px-5 pt-4 pb-2">
        <div className="grid grid-cols-4 gap-2 mb-4">
          {wardNumbers.map((n) => (
            <Link
              key={n}
              href={`/ward/${n}/`}
              className="border-2 border-ink rounded-md py-3 px-1.5 text-center no-underline text-ink bg-card hover:bg-marigold-tint"
            >
              <span className="chrome block text-[11px] tracking-[0.08em] text-subink">
                WARD
              </span>
              <span className="font-display text-[19px] font-extrabold leading-none">
                {n}
              </span>
            </Link>
          ))}
        </div>
        <div className="flex flex-col">
          {[
            ["The Mayor's Race", "/mayor/"],
            ["How To Vote", "/how-to-vote/"],
            ["Back to the start", "/"],
          ].map(([label, href], i, arr) => (
            <Link
              key={href}
              href={href}
              className={`flex justify-between py-3.5 px-0.5 no-underline text-ink font-display text-[17px] font-bold hover:text-teal-deep ${
                i < arr.length - 1 ? "border-b-2 border-ink" : ""
              }`}
            >
              {label} <span>→</span>
            </Link>
          ))}
        </div>
      </div>
      </main>
      <SiteFooter
        researchedDate={site.researchedDate}
        correctionsEmail={site.correctionsEmail}
      />
    </div>
  );
}
