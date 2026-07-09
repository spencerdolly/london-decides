import Link from "next/link";
import { getWardNumbers } from "@/lib/content";

/* Deep links straight into each ward's "What Ward N is wrestling with". */
export function WardIssuesLinks({
  lead = "This file lands differently on every street.",
}: {
  lead?: string;
}) {
  const wards = getWardNumbers();
  return (
    <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
      <h2 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-1">
        What your ward is wrestling with
      </h2>
      <p className="text-[14px] text-subink m-0 mb-2 leading-snug">
        {lead} Jump straight to your ward&rsquo;s own issue list:
      </p>
      <Link
        href="/wards/"
        className="chrome inline-block text-[12px] tracking-[0.05em] font-semibold text-marigold-dark mb-3 py-1 underline decoration-2 underline-offset-[3px] decoration-marigold"
      >
        DON&rsquo;T KNOW YOUR WARD? FIND IT BY ADDRESS →
      </Link>
      <div className="flex flex-wrap gap-2">
        {wards.map((n) => (
          <Link
            key={n}
            href={`/ward/${n}/#issues`}
            className="chrome text-[12px] tracking-[0.05em] font-semibold no-underline text-teal-deep bg-teal-tint rounded px-3 py-2 hover:bg-marigold-tint hover:text-ink"
          >
            WARD {n}
          </Link>
        ))}
      </div>
    </div>
  );
}
