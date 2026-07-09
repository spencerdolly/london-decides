import Link from "next/link";
import { SectionHeader } from "@/components/ui";

/* "Also on your ballot" — on any one ballot race's page, point to the OTHER
   two. A voter looking at their ward is reminded they also pick a mayor and a
   trustee, and vice versa. Pass the current race to exclude it. */
type BallotKey = "mayor" | "ward" | "school-board";

const BALLOT: Record<BallotKey, { href: string; title: string; sub: string }> = {
  mayor: {
    href: "/mayor/",
    title: "The Mayor's Race",
    sub: "Everyone in London votes in this one: strong-mayor powers over the budget",
  },
  ward: {
    href: "/wards/",
    title: "Your Ward Councillor",
    sub: "The race closest to your street. Find your ward",
  },
  "school-board": {
    href: "/school-boards/",
    title: "Your School Board Vote",
    sub: "The most overlooked race on your ballot. Thames Valley is under provincial control right now",
  },
};

const ORDER: BallotKey[] = ["mayor", "ward", "school-board"];

export function OnYourBallot({ exclude }: { exclude: BallotKey }) {
  const items = ORDER.filter((k) => k !== exclude);
  return (
    <section className="px-5 pt-11">
      <SectionHeader eyebrow="DON'T STOP AT ONE RACE" title="Also on your ballot" />
      <div className="flex flex-col gap-2 mt-3.5">
        {items.map((k) => {
          const it = BALLOT[k];
          return (
            <Link
              key={k}
              href={it.href}
              className="flex items-center justify-between gap-3 border-2 border-ink rounded-md px-[18px] py-4 no-underline text-ink bg-card hover:bg-marigold-tint"
            >
              <div>
                <div className="font-display text-[19px] font-extrabold">
                  {it.title}
                </div>
                <div className="text-[14px] text-subink mt-0.5">{it.sub}</div>
              </div>
              <span className="text-[20px] font-extrabold">→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
