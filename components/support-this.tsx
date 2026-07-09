import { SectionHeader } from "@/components/ui";

/* "Support this" — no money, ever. The asks that actually grow the project:
   reach and accuracy. */
export function SupportThis({
  correctionsEmail,
}: {
  correctionsEmail: string;
}) {
  const items: [string, React.ReactNode][] = [
    [
      "Share it",
      "Group chats, Facebook groups, the neighbour who says their vote doesn't matter. That's how this spreads. There's no ad budget; you're it.",
    ],
    [
      "Correct it",
      <>
        Spot an error, a dead link, or something unfair?{" "}
        <a
          href={`mailto:${correctionsEmail}`}
          className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]"
        >
          {correctionsEmail}
        </a>
        . Corrections are made promptly and noted.
      </>,
    ],
    [
      "Nudge your candidates",
      "The same questionnaire goes to every candidate. Answers get published word for word as they come in, and “no response” is public information too. Push yours to be on the record.",
    ],
    [
      "Tell us what's missing",
      "An issue your street cares about that isn't on your ward page? Say so. The best pages here were built from what residents actually raise.",
    ],
  ];
  return (
    <section className="px-5 pt-11 pb-2">
      <SectionHeader
        eyebrow="NO MONEY, NO ADS: JUST HELP US GET IT RIGHT"
        title="Support this"
      />
      <div className="mt-3.5 bg-card border-2 border-ink rounded-md overflow-hidden">
        <div className="px-[22px] pt-4 pb-1">
          <p className="text-[14.5px] text-subink m-0 mb-2">
            No donations, no ads, no memberships. This project doesn&rsquo;t
            take money. Four things help more:
          </p>
        </div>
        <ul className="m-0 p-0 list-none">
        {items.map(([title, body], i) => (
          <li
            key={i}
            className={`px-[22px] py-3.5 ${i > 0 ? "border-t border-line-soft" : ""}`}
          >
            <div className="font-display text-[16px] font-bold mb-0.5 text-teal-deep">
              {title}
            </div>
            <p className="m-0 text-[14.5px] leading-relaxed text-subink">
              {body}
            </p>
          </li>
        ))}
        </ul>
      </div>
    </section>
  );
}
