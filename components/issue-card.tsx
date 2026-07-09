import type { IssueCard as IssueCardData } from "@/lib/types";
import { JurisdictionChip, SourceChip } from "./ui";

/* Situation → honest numbers → questions to ask. */
export function IssueCard({
  issue,
  defaultOpen = false,
}: {
  issue: IssueCardData;
  defaultOpen?: boolean;
}) {
  return (
    <article className="bg-card border-2 border-ink rounded-md overflow-hidden">
      <div className="px-[22px] pt-5">
        <JurisdictionChip j={issue.jurisdiction} />
        <h3 className="mt-3 mb-0 font-display text-[23px] font-bold leading-[1.05]">
          {issue.title}
        </h3>
        <p className="mt-[9px] mb-4 text-[16px] leading-relaxed">
          {issue.situation}
        </p>
      </div>
      {issue.honestNumbers && (
        <details open={defaultOpen} className="border-t border-line">
          <summary className="list-none cursor-pointer px-[22px] py-[13px] text-[15px] font-bold flex justify-between items-center">
            The honest numbers{" "}
            <span className="chrome text-[12px] text-grey-warm">▾</span>
          </summary>
          <div className="px-[22px] pb-4">
            <p className="m-0 text-[15.5px] leading-[1.65]">
              {issue.honestNumbers.text}{" "}
              <SourceChip source={issue.honestNumbers.source} />
            </p>
          </div>
        </details>
      )}
      <div className="bg-marigold-tint border-t-2 border-ink px-[22px] pt-3.5 pb-4">
        <div className="font-display text-[12.5px] font-bold tracking-[0.05em] uppercase text-marigold-dark mb-1.5">
          Ask your candidates
        </div>
        <p className="m-0 text-[15.5px] leading-relaxed text-ink">
          {issue.ask}
        </p>
      </div>
    </article>
  );
}
