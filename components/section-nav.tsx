/* Sticky in-page section nav for ward/mayor pages. No fake active state —
   uniform chips; anchor offsets handled by scroll-margin in globals.css. */
export function SectionNav({
  items,
}: {
  items: readonly (readonly [string, string])[];
}) {
  return (
    <nav className="sticky top-0 z-20 bg-paper border-y-2 border-ink overflow-x-auto">
      <div className="flex gap-1.5 px-3.5 py-2.5 whitespace-nowrap">
        {items.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="chrome text-[12px] tracking-[0.06em] no-underline font-semibold px-3 py-3 rounded text-teal-deep bg-teal-tint hover:bg-marigold-tint hover:text-ink"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
