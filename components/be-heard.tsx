import { SourceChip } from "@/components/ui";
import type { SourceRef } from "@/lib/types";

/* "You don't have to wait until October." City-level civic engagement, shown
   on ward + mayor pages. The point: the ballot is one lever, but change can
   start now and at any point — you don't have to wait four years. Content is
   identical everywhere (the city process is the same), so it lives here as
   static chrome rather than per-page content. */
export function BeHeardStrip() {
  const items: { text: string; source?: SourceRef }[] = [
    {
      text: "Email or call your councillor. Every office lists a phone number and address, and a single resident's message still lands.",
      source: {
        label: "City of London",
        url: "https://london.ca/government/council-civic-administration/city-council",
      },
    },
    {
      text: "Speak at a committee. Any resident can register as a delegation and take five minutes to address a Standing Committee on an item that's on its agenda.",
      source: {
        label: "City of London",
        url: "https://london.ca/government/council-civic-administration/council-committee-meetings",
      },
    },
    {
      text: "Read the record. Agendas, staff reports, and every recorded vote are posted publicly on the city's meeting portal.",
      source: {
        label: "City meetings",
        url: "https://london.ca/government/council-civic-administration/council-committee-meetings/meetings",
      },
    },
  ];
  return (
    <div className="bg-card border-2 border-ink rounded-md px-[22px] py-5">
      <div className="chrome text-[11.5px] tracking-[0.07em] text-teal-deep mb-2">
        YOU DON&rsquo;T HAVE TO WAIT UNTIL OCTOBER
      </div>
      <h2 className="hd font-display text-[23px] font-extrabold leading-[1.1] m-0 mb-2.5">
        Change can start now, at any point
      </h2>
      <p className="text-[15px] leading-[1.6] m-0 mb-3.5 text-subink">
        The ballot is one lever, not the only one. Between elections, the people
        who show up are the ones who get heard, and you can start today, not
        next fall.
      </p>
      <ul className="m-0 p-0 list-none flex flex-col gap-3">
        {items.map((item, i) => (
          <li key={i} className="text-[15px] leading-[1.55] pl-6 relative">
            <span
              className="absolute left-0 top-[7px] w-3 h-3 bg-teal-deep rounded-[2px]"
              aria-hidden="true"
            />
            {item.text} <SourceChip source={item.source} />
          </li>
        ))}
      </ul>
      <p className="text-[14.5px] leading-[1.55] text-subink mt-3.5 mb-0 italic">
        None of it waits four years. The people already in the room are the ones
        who asked to be.
      </p>
    </div>
  );
}
