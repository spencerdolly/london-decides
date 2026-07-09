import type { Candidate, MayorCandidate } from "@/lib/types";
import { SourceChip, SpecificityMeter } from "./ui";

/* Identical geometry for every candidate. Identity + specificity stay
   visible; platform, record, notes and contacts fold behind one bar so a
   six-candidate ward scans in one screen. SAY lives on white; DID on teal. */
export function CandidateCard({
  candidate,
  postElection,
}: {
  candidate: Candidate | MayorCandidate;
  postElection: boolean;
}) {
  const c = candidate;
  const currentRole = "currentRole" in c ? c.currentRole : undefined;
  /* a source URL links only the FIRST time it appears in this platform */
  const seen = new Set<string>();
  const firstUse = (url?: string) => {
    if (!url) return false;
    if (seen.has(url)) return false;
    seen.add(url);
    return true;
  };
  return (
    <article
      id={c.slug}
      className="bg-card border-2 border-ink rounded-md overflow-hidden scroll-mt-16"
    >
      <div className="px-[22px] pt-[22px] flex gap-4 items-start">
        <div
          className="w-[58px] h-[58px] flex-none bg-tile border-[1.5px] border-ink rounded flex items-center justify-center font-display text-[22px] font-bold text-subink"
          aria-hidden="true"
        >
          {c.initials}
        </div>
        <div>
          <h3 className="m-0 font-display text-[23px] font-bold leading-[1.05]">
            {c.name}
          </h3>
          {currentRole && (
            <div className="chrome text-[11.5px] tracking-[0.05em] text-teal-deep mt-1.5">
              {currentRole}
            </div>
          )}
          <p className="mt-1.5 mb-0 text-[15px] leading-normal text-subink">
            {c.bio}
          </p>
        </div>
      </div>

      {(c.recordChip || postElection) && (
        <div className="px-[22px] pt-3.5 flex flex-wrap gap-2">
          {c.recordChip && (
            <a
              href={c.recordChip.member ? `/votes/#m-${c.recordChip.member}` : c.recordChip.href}
              className="chrome inline-flex items-center gap-2 bg-teal-tint text-teal-deep rounded px-3 py-1.5 text-[12px] tracking-[0.05em] no-underline"
            >
              {c.recordChip.label} →
            </a>
          )}
          {postElection && (
            <span className="chrome inline-flex items-center gap-2 bg-ink text-marigold rounded px-3 py-1.5 text-[12px] tracking-[0.05em]">
              RESULT & PROMISE TRACKER
            </span>
          )}
        </div>
      )}

      <div className="pb-4">
        <SpecificityMeter spec={c.specificity} />
      </div>

      <details className="border-t-2 border-ink group">
        <summary className="list-none cursor-pointer px-[22px] py-3.5 flex justify-between items-center bg-teal-tint hover:bg-marigold-tint">
          <span className="chrome text-[12px] tracking-[0.05em] text-teal-deep">
            PLATFORM, RECORD & CONTACT
          </span>
          <span className="chrome text-[12px] text-teal-deep group-open:rotate-180 transition-transform">
            ▾
          </span>
        </summary>

        {c.platform.length > 0 && (
          <div className="px-[22px] pt-4 pb-1 border-t border-line">
            <div className="font-display text-[12.5px] font-bold tracking-[0.05em] uppercase mb-2.5">
              Platform:{" "}
              <span className="chrome text-[11px] text-subink tracking-[0.05em]">
                WHAT THEY SAY
              </span>
            </div>
            <ul className="m-0 p-0 list-none flex flex-col gap-[9px]">
              {c.platform.map((p, i) => {
                const showChip = p.source && firstUse(p.source.url);
                return (
                  <li
                    key={i}
                    className="text-[15.5px] leading-[1.55] pl-4 relative"
                  >
                    {p.kind === "concrete" ? (
                      <span
                        className="absolute left-0 top-[7px] w-2 h-2 bg-teal-deep rounded-[2px]"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="absolute left-0 top-[7px] w-2 h-2 bg-teal-soft rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {p.text}
                      {p.note ? ` (${p.note})` : ""}{" "}
                      {showChip && <SourceChip source={p.source} />}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {c.recordChip && (
          <div className="mt-4 bg-teal-tint border-t-2 border-ink px-[22px] py-4">
            <div className="font-display text-[12.5px] font-bold tracking-[0.05em] uppercase text-teal-deep mb-2">
              Record:{" "}
              <span className="chrome text-[11px] tracking-[0.05em]">
                WHAT THEY DID
              </span>
            </div>
            <a
              href={c.recordChip.member ? `/votes/#m-${c.recordChip.member}` : c.recordChip.href}
              className="text-[15px] text-teal-deep font-bold underline decoration-2 underline-offset-[3px]"
            >
              How they voted: the landmark-vote scorecard →
            </a>
          </div>
        )}

        {c.cautions && c.cautions.length > 0 && (
          <div className="border-t border-line px-[22px] py-3.5">
            <div className="chrome text-[11.5px] tracking-[0.06em] text-subink mb-1.5">
              NOTES
            </div>
            {c.cautions.map((n, i) => (
              <p
                key={i}
                className="m-0 mb-1.5 last:mb-0 text-[14px] leading-relaxed text-subink"
              >
                {typeof n === "string" ? (
                  n
                ) : (
                  <>
                    {n.text} <SourceChip source={n.source} />
                  </>
                )}
              </p>
            ))}
          </div>
        )}

        <details className="border-t border-line">
          <summary className="list-none cursor-pointer px-[22px] py-[15px] flex justify-between items-center text-[15px] font-bold">
            Our questionnaire <QuestionnaireChip q={c.questionnaire} />
          </summary>
          <div className="px-[22px] pb-[18px]">
            {c.questionnaire.kind === "answered" ? (
              c.questionnaire.answers.map((qa, i) => (
                <div key={i} className={i > 0 ? "mt-4" : ""}>
                  <p className="chrome text-[11.5px] tracking-[0.06em] text-subink m-0 mb-1.5">
                    Q{i + 1} · {qa.question}
                  </p>
                  <blockquote className="m-0 px-4 py-3 bg-paper border-l-[3px] border-ink text-[15px] leading-[1.55] italic">
                    &ldquo;{qa.answer}&rdquo;
                  </blockquote>
                </div>
              ))
            ) : c.questionnaire.kind === "no-response" ? (
              <p className="m-0 text-[15px] leading-[1.55] text-subink">
                Sent {c.questionnaire.sentDate}. No response received yet.
                We&rsquo;ll publish answers verbatim if they arrive.
              </p>
            ) : (
              <p className="m-0 text-[15px] leading-[1.55] text-subink">
                Identical questions go to every declared candidate. Answers
                are published verbatim; &ldquo;no response&rdquo; is reported
                plainly.
              </p>
            )}
          </div>
        </details>

        {c.links.length > 0 && (
          <div className="border-t border-line px-[22px] py-2 flex flex-wrap gap-x-4 gap-y-1 chrome text-[12px] tracking-[0.05em]">
            {c.links.map((l, i) => (
              <a
                key={i}
                href={l.url}
                target={
                  l.url.startsWith("mailto:") || l.url.startsWith("tel:")
                    ? undefined
                    : "_blank"
                }
                rel="noopener noreferrer"
                className="text-teal no-underline py-2.5"
              >
                {l.label.toUpperCase()}
                {l.url.startsWith("mailto:") || l.url.startsWith("tel:")
                  ? ""
                  : " ↗"}
              </a>
            ))}
          </div>
        )}
      </details>
    </article>
  );
}

function QuestionnaireChip({ q }: { q: Candidate["questionnaire"] }) {
  if (q.kind === "answered") {
    return (
      <span className="chrome text-[11.5px] tracking-[0.05em] text-teal-deep bg-teal-tint rounded px-2 py-1">
        ANSWERED · {q.answers.length}{" "}
        {q.answers.length === 1 ? "QUESTION" : "QUESTIONS"}
      </span>
    );
  }
  if (q.kind === "no-response") {
    return (
      <span className="chrome text-[11.5px] tracking-[0.05em] text-grey-dark bg-grey-bg rounded px-2 py-1">
        NO RESPONSE YET
      </span>
    );
  }
  return (
    <span className="chrome text-[11.5px] tracking-[0.05em] text-grey-dark bg-grey-bg rounded px-2 py-1">
      QUESTIONS GOING OUT
    </span>
  );
}
