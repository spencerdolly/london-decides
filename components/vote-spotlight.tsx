"use client";

import { useEffect, useState } from "react";

type Member = { slug: string; name: string };

/* When a voter arrives from a candidate card (…/votes/#m-<slug>), spotlight
   that member's position in every vote so they don't have to hunt one name
   through the whole grid. JS-free pages still work; this only enhances. */
export function VoteSpotlight({ members }: { members: Member[] }) {
  const [active, setActive] = useState<Member | null>(null);

  // read the hash on mount and whenever it changes
  useEffect(() => {
    const bySlug = new Map(members.map((m) => [m.slug, m]));
    const read = () => {
      const h = window.location.hash;
      setActive(h.startsWith("#m-") ? bySlug.get(h.slice(3)) ?? null : null);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [members]);

  // outline the active member's cells across every vote card; scroll to the first
  useEffect(() => {
    const cells = document.querySelectorAll<HTMLElement>("[data-member]");
    cells.forEach((el) => {
      const on = !!active && el.getAttribute("data-member") === active.slug;
      el.style.outline = on ? "2px solid var(--color-marigold)" : "";
      el.style.outlineOffset = on ? "3px" : "";
      el.style.borderRadius = on ? "4px" : "";
    });
    if (active) {
      const first = document.querySelector<HTMLElement>(
        `[data-member="${active.slug}"]`,
      );
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      first?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  }, [active]);

  if (!active) return null;

  const clear = () => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setActive(null);
  };

  return (
    <div className="sticky top-0 z-40 bg-ink text-paper px-5 py-2.5 flex items-center justify-between gap-3 border-b-2 border-marigold">
      <span className="text-[13.5px] leading-tight">
        Highlighting <strong className="font-bold">{active.name}</strong> in
        every vote below.
      </span>
      <button
        type="button"
        onClick={clear}
        className="chrome flex-none text-[11.5px] tracking-[0.05em] text-marigold font-semibold underline decoration-2 underline-offset-2 whitespace-nowrap"
      >
        SHOW ALL ↺
      </button>
    </div>
  );
}
