import type { ReactNode } from "react";

/* Turn bare URLs and obvious domains (london.ca, RegisterToVoteON.ca) inside
   content paragraphs into real links — the voting guide's action URLs must be
   tappable. Conservative pattern: full URLs, www.*, or word.tld for ca/com/org
   optionally followed by a path. */
const URL_RE =
  /(https?:\/\/[^\s)]+|www\.[^\s)]+|\b[A-Za-z0-9][A-Za-z0-9-]*\.(?:ca|com|org)(?:\/[^\s)]*)?)/g;

export function linkify(text: string): ReactNode[] {
  const parts = text.split(URL_RE);
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const trimmed = part.replace(/[.,;:]$/, "");
    const trailing = part.slice(trimmed.length);
    const href = /^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
    return (
      <span key={i}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-deep font-bold underline decoration-2 underline-offset-[3px]"
        >
          {trimmed}
        </a>
        {trailing}
      </span>
    );
  });
}
