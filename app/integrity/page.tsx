import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { SectionHeader, SourceChip } from "@/components/ui";
import { getIntegrity, getPay, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Conduct File — London Decides",
  description:
    "Every public Integrity Commissioner matter of London's 2022-2026 council term: the headline cases in full, the rest of the record beside them. A complaint is not a finding.",
};

export default function IntegrityPage() {
  const site = getSite();
  const ic = getIntegrity();
  const pay = getPay();

  const runningTag = (subject: string) => {
    const member = pay.members.find((m) =>
      subject.toLowerCase().includes(m.name.split(/\s+/).slice(-1)[0].toLowerCase()),
    );
    return member?.runningIn2026 ?? null;
  };

  const isNamed = (s: string) =>
    !/undisclosed|council-wide|annual/i.test(s);
  const headline = ic.entries.filter((e) => isNamed(e.subject));
  const rest = ic.entries.filter((e) => !isNamed(e.subject));

  const outcomeChip = (outcome: string) => {
    const cleared =
      /no violation|declined|dismissed|withdrawn|abandoned|terminated/i.test(
        outcome,
      );
    const isFinding = /upheld|finding|breach/i.test(outcome) && !cleared;
    return (
      <span
        className={`chrome text-[11.5px] tracking-[0.05em] rounded px-2.5 py-1 ${
          isFinding
            ? "bg-ochre-bg text-ochre-dark"
            : "bg-teal-tint text-teal-deep"
        }`}
      >
        {outcome.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="max-w-[640px] mx-auto w-full">
      <PageHeader />
      <main id="main" tabIndex={-1} className="outline-none">

      <section className="px-5 pt-7 pb-1">
        <div className="kicker text-marigold-dark mb-3">
          PUBLIC RECORD · INTEGRITY COMMISSIONER, 2022–2026 TERM
        </div>
        <h1 className="hd font-display text-[44px] max-[360px]:text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em] m-0 mb-2.5">
          The conduct file
        </h1>
        <p className="text-[15.5px] leading-[1.65] m-0 text-subink">
          {ic.note}
        </p>
      </section>

      {/* headline cases — the ones voters have heard about, told completely */}
      <section className="px-5 pt-5">
        <SectionHeader eyebrow="THE CONDUCT FILE" title="The headline cases" />
        <p className="text-[14.5px] text-subink m-0 mt-1.5 mb-4 max-w-[70ch]">
          The matters involving named members, told completely: what was
          alleged, how it ended, what council did, and the member&rsquo;s own
          response. Cleared and sanctioned get the same treatment.
        </p>
        <ol className="m-0 p-0 list-none flex flex-col gap-4">
          {headline.map((e, i) => {
            const tag = runningTag(e.subject);
            return (
              <li
                key={i}
                className="bg-card border-2 border-ink rounded-md overflow-hidden"
              >
                <div className="px-[20px] pt-4 pb-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-display text-[19px] font-bold">
                    {e.subject}
                  </span>
                  <span className="chrome text-[11.5px] tracking-[0.05em] text-subink">
                    {e.date}
                    {tag && (
                      <span className="text-marigold-dark">
                        {" "}
                        · ON THE 2026 BALLOT: {tag.toUpperCase()}
                      </span>
                    )}
                  </span>
                </div>
                <div className="px-[20px] pb-3">
                  <p className="m-0 text-[15.5px] leading-[1.6]">
                    {e.matter} <SourceChip source={e.source} />
                  </p>
                </div>
                <div className="border-t border-line px-[20px] py-3 flex flex-wrap items-center gap-2.5">
                  {outcomeChip(e.outcome)}
                  {e.sanction && (
                    <span className="text-[13.5px] text-subink">
                      {e.sanction}
                    </span>
                  )}
                </div>
                {e.response && (
                  <div className="bg-paper border-t border-line px-[20px] py-3">
                    <p className="m-0 text-[14px] leading-[1.6] text-subink">
                      <span className="chrome text-[11px] tracking-[0.05em] text-subink">
                        THEIR RESPONSE:{" "}
                      </span>
                      {e.response}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* the term in numbers */}
      <section className="px-5 pt-6">
        <div className="bg-teal-tint border-2 border-ink rounded-md px-[22px] py-5">
          <h2 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-3 text-teal-deep">
            The whole term, in numbers
          </h2>
          <ul className="m-0 p-0 list-none flex flex-col gap-2">
            {ic.aggregate.map((a, i) => (
              <li key={i} className="text-[15px] leading-[1.65] pl-4 relative">
                <span
                  className="absolute left-0 top-[9px] w-1.5 h-1.5 bg-teal-deep rounded-[1px]"
                  aria-hidden="true"
                />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* the rest of the record */}
      {rest.length > 0 && (
        <section className="px-5 pt-6">
          <h2 className="hd font-display text-[19px] font-bold leading-[1.05] m-0 mb-1.5">
            The rest of the record
          </h2>
          <p className="text-[14px] text-subink m-0 mb-3.5 max-w-[70ch]">
            Complaints with undisclosed subjects and the commissioner&rsquo;s
            own annual summaries, the quiet majority of how this system
            actually resolves.
          </p>
          <div className="bg-card border-2 border-ink rounded-md overflow-hidden">
            {rest.map((e, i) => (
              <div
                key={i}
                className={`px-[20px] py-3.5 ${i > 0 ? "border-t border-line-soft" : ""}`}
              >
                <div className="chrome text-[11px] tracking-[0.05em] text-subink mb-1">
                  {e.date} · {e.subject.toUpperCase()}
                </div>
                <p className="m-0 text-[14px] leading-[1.6]">
                  {e.matter} <SourceChip source={e.source} />
                </p>
                <div className="mt-1.5">{outcomeChip(e.outcome)}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {ic.caveats.length > 0 && (
        <section className="px-5 pt-5">
          <details className="bg-paper border-2 border-dashed border-grey-warm rounded-md">
            <summary className="list-none cursor-pointer px-[18px] py-3 chrome text-[12px] tracking-[0.06em] text-subink">
              WHAT THIS PAGE CAN AND CANNOT SHOW ▾
            </summary>
            <ul className="mt-0 mb-3.5 pl-9 pr-4 text-[13.5px] leading-[1.6] text-subink">
              {ic.caveats.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </details>
        </section>
      )}

      </main>
      <SiteFooter
        researchedDate={ic.researchedDate}
        correctionsEmail={site.correctionsEmail}
        endNote="A complaint is not a finding."
      />
    </div>
  );
}
