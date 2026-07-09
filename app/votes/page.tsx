import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SectionHeader, SourceChip, VotePositionChip } from "@/components/ui";
import { VoteSpotlight } from "@/components/vote-spotlight";
import { getSite, getVotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "How They Voted — London Decides",
  description:
    "Landmark council votes, 2022–2026 : a factual For/Against/Absent record for every 2026 candidate with a council seat. Positions, not verdicts.",
  openGraph: {
    title: "How They Voted — London Decides",
    description:
      "Landmark council votes, 2022–2026 : a factual For/Against/Absent record for every 2026 candidate with a council seat. Positions, not verdicts.",
    type: "article",
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How They Voted — London Decides",
    description:
      "Landmark council votes, 2022–2026 : a factual For/Against/Absent record for every 2026 candidate with a council seat. Positions, not verdicts.",
    images: ["/opengraph-image.png"],
  },
};

export default function VotesPage() {
  const site = getSite();
  const record = getVotes();

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <VoteSpotlight members={record.members} />

      <main id="main" tabIndex={-1} className="outline-none">
      <section className="px-5 pt-7 pb-2">
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          How they voted
        </h1>
        <p className="text-[16.5px] leading-relaxed m-0 text-subink max-w-[62ch]">
          Landmark council votes from the 2022–2026 term, for every 2026
          candidate who holds or held a seat this term. One neutral sentence
          per vote, every position under it, every vote linked to the official
          record. <strong className="text-ink">Positions, not verdicts</strong>.{" "}
          No vote colour means good or bad.
        </p>
      </section>

      {/* how to read */}
      <section className="px-5 pt-4">
        <details className="bg-card border-2 border-ink rounded-md overflow-hidden">
          <summary className="list-none cursor-pointer px-[22px] py-4 flex justify-between items-center font-display text-[19px] font-bold">
            How to read this{" "}
            <span className="chrome text-[12px] text-grey-warm">▾</span>
          </summary>
          <div className="px-[22px] pb-5 flex flex-col gap-3 border-t border-line pt-4">
            {record.howToRead.map((p, i) => (
              <p key={i} className="m-0 text-[15px] leading-[1.65]">
                {p}
              </p>
            ))}
          </div>
        </details>
      </section>

      {/* the votes, each with its own positions grid */}
      <section className="px-5 pt-6">
        <SectionHeader eyebrow="THE ROLL CALL" title="The votes" />
        <p className="text-[14.5px] text-subink m-0 mt-1.5 mb-4 max-w-[70ch]">
          Labels show each member&rsquo;s 2026 race. An asterisk (*) marks a
          position worked out by complete arithmetic from the confirmed tally,
          never by inference from silence. Numbered superscripts point to the
          footnotes at the bottom.
        </p>
        <ol className="m-0 p-0 list-none flex flex-col gap-4">
          {record.votes.map((v) => (
            <li
              key={v.id}
              id={`vote-${v.id}`}
              className="bg-card border-2 border-ink rounded-md overflow-hidden"
            >
              <div className="px-[20px] pt-4 pb-3.5">
                <div className="chrome text-[11.5px] tracking-[0.06em] text-subink mb-1">
                  #{v.id} · {v.date} · {v.result}
                </div>
                <p className="m-0 text-[15.5px] leading-[1.55]">
                  {v.summary}{" "}
                  <SourceChip
                    source={
                      v.source.url
                        ? {
                            label:
                              v.sourceQuality === "primary"
                                ? "minutes"
                                : "news",
                            url: v.source.url,
                          }
                        : v.source
                    }
                  />
                  {v.sourceQuality === "secondary" && (
                    <span className="chrome text-[11px] tracking-[0.05em] text-subink">
                      {" "}
                      · SECONDARY-SOURCED
                    </span>
                  )}
                </p>
              </div>
              <div className="border-t-2 border-line bg-paper px-[20px] py-3.5">
                <div className="grid grid-cols-3 max-[430px]:grid-cols-2 gap-x-3 gap-y-2.5">
                  {record.members.map((m) => {
                    const parts = m.name.trim().split(/\s+/);
                    const short =
                      parts.length > 1
                        ? `${parts[0][0]}. ${parts[parts.length - 1]}`
                        : m.name;
                    return (
                    <div key={m.slug} data-member={m.slug} className="min-w-0">
                      <div className="chrome text-[11px] tracking-[0.04em] text-ink leading-tight truncate">
                        {short.toUpperCase()}{" "}
                        <span className="text-subink">
                          {m.label.toUpperCase()}
                        </span>
                      </div>
                      <div className="mt-0.5">
                        <VotePositionChip
                          cell={v.cells[m.slug] ?? { position: "na" }}
                        />
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* footnotes */}
      <section className="px-5 pt-6 pb-2">
        <h2 className="hd font-display text-[19px] font-bold m-0 mb-3">
          Footnotes
        </h2>
        <ol className="m-0 pl-5 flex flex-col gap-2.5 text-[14px] leading-[1.65] text-subink">
          {record.footnotes.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ol>
      </section>
      </main>

      <SiteFooter
        researchedDate={site.researchedDate}
        correctionsEmail={site.correctionsEmail}
      />
    </div>
  );
}
