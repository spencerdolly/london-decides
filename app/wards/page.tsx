import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SectionHeader } from "@/components/ui";
import { WardFinder } from "@/components/ward-finder";
import { WardMap, WardMapCaption } from "@/components/ward-map";
import { getSite, getWard, getWardNumbers } from "@/lib/content";
import { OFFICIAL_MAP_URL, getFsaMap, shortRegion } from "@/lib/wards";

export const metadata: Metadata = {
  title: "Your Ward Councillor — London Decides",
  description:
    "London's 14 wards, each electing one councillor, the local seat closest to your street. Find your ward by address, tap the map, or browse all 14. London, Ontario, October 26, 2026.",
  openGraph: {
    title: "Your Ward Councillor — London Decides",
    description:
      "London's 14 wards, each electing one councillor. Find yours by address, tap the map, or browse all 14.",
    type: "article",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Ward Councillor — London Decides",
    description:
      "London's 14 wards, each electing one councillor. Find yours by address, tap the map, or browse all 14.",
    images: ["/opengraph-image.png"],
  },
};

export default function WardsPage() {
  const site = getSite();
  const wardNumbers = getWardNumbers();
  const wards = wardNumbers.map((n) => {
    const w = getWard(n);
    return { number: w.number, region: w.region };
  });
  const fsa = getFsaMap();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-2">
        <div className="kicker text-marigold-dark mb-3">
          ONE OF YOUR THREE VOTES · OCT 26
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          Your ward councillor
        </h1>
        <p className="text-[16.5px] leading-[1.6] text-subink m-0">
          London splits into 14 wards, and each elects one councillor, the
          local seat with the most direct say over your street: road and
          sidewalk repairs, zoning and infill, parks and trees, and how the
          ward&rsquo;s slice of the budget gets spent. It&rsquo;s the one race
          that&rsquo;s only yours. Find it below.
        </p>
      </section>

      {/* find by address — the primary path */}
      <section id="find" className="px-5 pt-6 scroll-mt-4">
        <SectionHeader eyebrow="FIND YOURS" title="Search by address" />
        <div className="mt-3.5">
          <WardFinder wards={wards} fsa={fsa} officialMapUrl={OFFICIAL_MAP_URL} />
        </div>
      </section>

      {/* the map — the browse path */}
      <section className="px-5 pt-9">
        <SectionHeader eyebrow="PREFER TO BROWSE?" title="Tap your ward" />
        <div className="kicker text-marigold-dark mt-2 mb-3">
          THE 2026 MAP HAS NEW BOUNDARIES. YOURS MAY HAVE CHANGED
        </div>
        <WardMap linked />
        <div className="px-1.5">
          <WardMapCaption />
        </div>
      </section>

      {/* all 14 — straight to each ward's full coverage */}
      <section className="px-5 pt-9 pb-2">
        <SectionHeader
          eyebrow="ALL 14 WARDS"
          title="Browse by ward"
          sub="Open any ward for its full coverage: candidates, issues, and how to vote."
        />
        <div className="flex flex-col gap-2 mt-3.5">
          {wards.map((w) => (
            <Link
              key={w.number}
              href={`/ward/${w.number}/`}
              className="flex items-center justify-between gap-3 border-2 border-ink rounded-md bg-card px-[18px] py-3.5 no-underline text-ink hover:bg-marigold-tint"
            >
              <span className="min-w-0">
                <span className="font-display text-[18px] font-extrabold leading-tight block">
                  Ward {w.number}
                </span>
                <span className="text-[13px] text-subink leading-snug block mt-0.5">
                  {shortRegion(w.region)}
                </span>
              </span>
              <span className="text-teal-deep font-bold text-[18px] flex-none">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-5 pt-6 pb-2">
        <p className="text-[15px] leading-relaxed m-0 text-subink">
          Everyone also votes for a mayor and a school-board trustee.{" "}
          <Link href="/mayor/" className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]">
            The mayor&rsquo;s race →
          </Link>{" "}
          ·{" "}
          <Link href="/school-boards/" className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]">
            Your school board vote →
          </Link>
        </p>
      </section>

      </main>
      <SiteFooter
        researchedDate={site.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="One seat, closest to your street."
      />
    </div>
  );
}
