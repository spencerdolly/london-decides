"use client";

import { useEffect, useRef, useState } from "react";

/* Horizontal scroll with a scrollbar at the TOP and the bottom, kept in sync —
   wide tables shouldn't make you scroll to the end to discover you can scroll. */
export function DualScroll({ children }: { children: React.ReactNode }) {
  const topRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const update = () => setWidth(body.scrollWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(body);
    if (body.firstElementChild) ro.observe(body.firstElementChild);
    return () => ro.disconnect();
  }, []);

  const sync =
    (from: React.RefObject<HTMLDivElement | null>, to: React.RefObject<HTMLDivElement | null>) =>
    () => {
      if (from.current && to.current && to.current.scrollLeft !== from.current.scrollLeft) {
        to.current.scrollLeft = from.current.scrollLeft;
      }
    };

  return (
    <div>
      <div
        ref={topRef}
        onScroll={sync(topRef, bodyRef)}
        className="overflow-x-auto overflow-y-hidden h-4 border-b border-line"
        aria-hidden="true"
      >
        <div style={{ width, height: 1 }} />
      </div>
      <div
        ref={bodyRef}
        onScroll={sync(bodyRef, topRef)}
        tabIndex={0}
        role="region"
        aria-label="Scrollable table"
        className="overflow-x-auto"
      >
        {children}
      </div>
    </div>
  );
}
