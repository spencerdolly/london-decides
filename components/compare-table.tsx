import type { CompareRow } from "@/lib/types";
import { DualScroll } from "./dual-scroll";

/* Same rows for every candidate. "No position published" is information too.
   Columns alternate tint so your eye can track one candidate down the table;
   scrollbars top and bottom. */
export function CompareTable({
  candidateNames,
  rows,
}: {
  candidateNames: string[]; // short display names, same order as rows' values
  rows: CompareRow[];
}) {
  const colBg = (vi: number) => (vi % 2 === 0 ? "bg-teal-tint/40" : "bg-card");
  return (
    <div id="compare" className="mt-4">
      <details
        open
        className="bg-card border-2 border-ink rounded-md overflow-hidden"
      >
        <summary className="list-none cursor-pointer px-[22px] py-4 flex justify-between items-center font-display text-[19px] font-bold">
          Compare side-by-side{" "}
          <span className="chrome text-[12px] text-grey-warm">▾</span>
        </summary>
        <div className="border-t-2 border-ink">
          <DualScroll>
            <table className="border-collapse w-full min-w-[480px] text-[14.5px]">
              <thead>
                <tr className="bg-teal-deep">
                  <th className="text-left px-[18px] py-3 w-[34%]"></th>
                  {candidateNames.map((n) => (
                    <th
                      key={n}
                      className="text-left px-3.5 py-3 chrome text-[12px] tracking-[0.05em] text-paper"
                    >
                      {n.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, ri) => {
                  /* Alignment guard: every cell must line up with candidateNames,
                     or a data-entry slip would silently attribute one candidate's
                     position to another. Normalize to candidateNames.length — pad
                     short rows with a neutral "no position" cell (rendered exactly
                     like a real one) and drop any stray extras — and surface the
                     mismatch to developers. Output is identical when data is sound. */
                  if (
                    process.env.NODE_ENV !== "production" &&
                    row.values.length !== candidateNames.length
                  ) {
                    console.warn(
                      `CompareTable: row "${row.label}" has ${row.values.length} value(s) for ${candidateNames.length} candidate(s) — cells realigned.`,
                    );
                  }
                  const cells = Array.from(
                    { length: candidateNames.length },
                    (_, vi) => row.values[vi] ?? "No position published",
                  );
                  return (
                    <tr key={ri}>
                      <th
                        scope="row"
                        className="text-left font-normal px-[18px] py-[13px] border-b border-line-soft chrome text-[11.5px] tracking-[0.05em] text-subink bg-card"
                      >
                        {row.label.toUpperCase()}
                      </th>
                      {cells.map((v, vi) => (
                        <td
                          key={vi}
                          className={`px-3.5 py-[13px] border-b border-line-soft ${colBg(vi)} ${
                            /^(no position published|no position|no response yet|no response|theme only|themes only|none found|none|no)\.?$/i.test(
                              v.trim(),
                            )
                              ? "text-subink"
                              : ""
                          }`}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </DualScroll>
        </div>
        <div className="border-t border-line px-[18px] py-[11px] text-[13px] text-subink">
          Same rows for every candidate. &ldquo;No position published&rdquo; is
          information too.
        </div>
      </details>
    </div>
  );
}
