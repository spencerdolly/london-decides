import Link from "next/link";

/* The wordmark: LONDON DECIDES ending in the marigold full stop.
   The period is the decision — the site's whole voice in one glyph. */
export function Wordmark({ size = 15 }: { size?: number }) {
  return (
    <span
      className="font-display font-bold tracking-[0.01em]"
      style={{ fontSize: size }}
    >
      LONDON DECIDES<span className="text-marigold">.</span>
    </span>
  );
}

/* Sitewide menu so a visitor who lands deep (a shared social link) can reach
   every section without going home first. JS-free: a native <details> so it
   works before hydration and on a static export. */
const MENU_GROUPS: { title: string; links: [string, string][] }[] = [
  {
    title: "On your ballot",
    links: [
      ["Mayor", "/mayor/"],
      ["Ward councillors", "/wards/"],
      ["School boards", "/school-boards/"],
    ],
  },
  {
    title: "The record",
    links: [
      ["How they voted", "/votes/"],
      ["Office spending", "/spending/"],
      ["Where 2022 money went", "/money-2022/"],
      ["Councillor pay", "/pay/"],
      ["Integrity & conduct", "/integrity/"],
    ],
  },
  {
    title: "The issues",
    links: [
      ["Housing", "/files/housing/"],
      ["Homelessness", "/files/homelessness/"],
      ["Downtown", "/files/downtown/"],
      ["Safety & policing", "/files/safety/"],
      ["Transit", "/files/transit/"],
      ["Property taxes", "/files/taxes/"],
    ],
  },
  {
    title: "Get ready",
    links: [
      ["Why your vote matters", "/why-vote/"],
      ["How to vote", "/how-to-vote/"],
      ["How we researched this", "/methodology/"],
      ["Glossary", "/glossary/"],
    ],
  },
];

export function SiteMenu() {
  return (
    <details className="relative flex-none group/menu">
      <summary className="list-none cursor-pointer select-none chrome flex items-center gap-1.5 text-[12px] max-[400px]:text-[11.5px] tracking-[0.07em] text-marigold font-semibold py-3 px-2 -my-2">
        MENU
        <span
          className="text-[10px] group-open/menu:rotate-180 transition-transform"
          aria-hidden="true"
        >
          ▾
        </span>
      </summary>
      <nav
        aria-label="All sections"
        className="absolute right-0 top-full mt-2 z-50 w-[264px] max-h-[76vh] overflow-y-auto bg-paper border-2 border-ink rounded-md shadow-[0_8px_24px_rgba(35,32,28,0.28)] py-1.5"
      >
        {MENU_GROUPS.map((g) => (
          <div key={g.title} className="px-1.5 pb-1">
            <div className="chrome text-[10.5px] tracking-[0.08em] text-teal-deep px-3 pt-2.5 pb-1">
              {g.title}
            </div>
            {g.links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="block px-3 py-2.5 text-[14.5px] text-ink no-underline rounded hover:bg-marigold-tint"
              >
                {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </details>
  );
}

/* Compact dark header used on every page except the landing hero.
   Back control lives top-LEFT; the right slot holds the sitewide menu. */
export function PageHeader({
  backHref = "/",
  backLabel = "Back to all wards",
}: {
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <>
      <a
        href="#main"
        className="chrome sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-2 focus:left-2 focus:bg-ink focus:text-paper focus:px-3 focus:py-2 focus:rounded focus:text-[12px] no-underline"
      >
        Skip to content
      </a>
      <header className="flex items-center justify-between px-4 py-2.5 bg-ink border-b-4 border-teal">
        <div className="flex items-center gap-2.5">
          <Link
            href={backHref}
            aria-label={backLabel}
            className="flex items-center justify-center min-w-11 min-h-11 -my-1 rounded border-[1.5px] border-grey-warm text-paper no-underline text-[17px] font-bold hover:bg-marigold hover:text-ink hover:border-marigold"
          >
            ←
          </Link>
          <Link
            href="/"
            className="flex items-center no-underline text-paper py-2"
          >
            <Wordmark />
          </Link>
        </div>
        <SiteMenu />
      </header>
    </>
  );
}

/* Trust footer — every page. The teal rule on top is the river running
   under the page. */
export function SiteFooter({
  researchedDate,
  correctionsEmail,
  endNote,
}: {
  researchedDate: string;
  correctionsEmail: string;
  endNote?: string;
}) {
  return (
    <footer className="mt-8 bg-ink text-cream-dim px-5 pt-6 pb-9 border-t-4 border-teal">
      <div className="mb-3 text-paper">
        <Wordmark />
      </div>
      <p className="text-[13.5px] leading-relaxed m-0">
        Nonpartisan and volunteer-run. No endorsements, no candidate funding,
        no ads. Candidates are listed alphabetically and treated identically.
        Every claim links to its source. Spot an error?{" "}
        <a
          href={`mailto:${correctionsEmail}`}
          className="text-marigold font-bold underline decoration-2 underline-offset-[3px]"
        >
          {correctionsEmail}
        </a>
      </p>
      <nav className="flex flex-wrap gap-x-4 gap-y-1 mt-3.5 chrome text-[11.5px] tracking-[0.06em]">
        {[
          ["HOW WE RESEARCHED THIS", "/methodology/"],
          ["HOW TO VOTE", "/how-to-vote/"],
          ["GLOSSARY", "/glossary/"],
        ].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="text-paper no-underline font-semibold py-3 -my-2 hover:text-marigold"
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4 mt-4">
        <span className="chrome text-[11px] tracking-[0.08em] text-cream-dim">
          FOLLOW
        </span>
        <a
          href="https://www.facebook.com/profile.php?id=61591504210095"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="London Decides on Facebook"
          className="text-cream-dim hover:text-marigold p-2 -m-2"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
          </svg>
        </a>
        <a
          href="https://www.instagram.com/londondecides"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="London Decides on Instagram"
          className="text-cream-dim hover:text-marigold p-2 -m-2"
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a
          href="https://www.tiktok.com/@londondecides"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="London Decides on TikTok"
          className="text-cream-dim hover:text-marigold p-2 -m-2"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.5 3c.32 2.12 1.5 3.4 3.5 3.6v2.42c-1.16.06-2.28-.22-3.5-.9v5.6c0 3.3-2.4 5.3-5.2 5.3-2.7 0-4.8-2.02-4.8-4.72 0-2.86 2.4-4.8 5.2-4.5v2.5c-.4-.1-.9-.16-1.3-.08-1.06.2-1.86 1-1.78 2.16.08 1.1 1 1.94 2.1 1.94 1.28 0 2.18-1 2.18-2.4V3h3.6z" />
          </svg>
        </a>
      </div>
      <div className="chrome text-[12px] tracking-[0.06em] text-cream-dim mt-3.5">
        Researched {researchedDate}
        {endNote ? ` · ${endNote}` : ""}
      </div>
    </footer>
  );
}
