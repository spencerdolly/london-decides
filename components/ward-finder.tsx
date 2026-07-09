"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { lookupWard } from "@/lib/pip";

/* Ward finder, two tiers:
   1. Instant local matching — ward number, neighbourhood, "mayor", or postal
      PREFIX (FSA) against an approximate table that always lists every
      plausible ward.
   2. Exact lookup — full address or full postal code → Esri geocoder →
      point-in-polygon against the official 2026 ward boundaries (bundled,
      simplified from City of London Open Data). Near-boundary results
      surface the neighbouring ward too. A wrong lookup must never silently
      misroute a voter. */

const GEOCODER =
  "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates";

type ExactState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "outside" }
  | { kind: "found"; ward: number; near: number[]; matched: string };

export function WardFinder({
  wards,
  fsa,
  officialMapUrl,
}: {
  wards: { number: number; region: string }[];
  fsa: Record<string, number[]>;
  officialMapUrl: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [exact, setExact] = useState<ExactState>({ kind: "idle" });
  // Monotonic request id: only the newest findExact() may commit its result,
  // so a slow response for an old address can never overwrite a newer one.
  const reqId = useRef(0);

  const compactPostal = q.trim().toUpperCase().replace(/\s+/g, "");
  const isFullPostal = /^[A-Z]\d[A-Z]\d[A-Z]\d$/.test(compactPostal);
  const looksLikeAddress = /\d/.test(q) && /[a-zA-Z]{3,}/.test(q) && q.trim().length > 6;
  const exactEligible = isFullPostal || looksLikeAddress;

  const local = useMemo(() => {
    const query = q.trim();
    if (!query) return null;

    if (/^[A-Z]\d[A-Z]/.test(compactPostal) && !looksLikeAddress) {
      const code = compactPostal.slice(0, 3);
      const hits = fsa[code];
      return {
        kind: "postal" as const,
        code,
        wards: hits ? wards.filter((w) => hits.includes(w.number)) : [],
      };
    }
    if (/mayor/i.test(query)) return { kind: "mayor" as const };
    const num = /^(?:ward\s*)?(\d{1,2})$/i.exec(query);
    if (num) {
      const n = parseInt(num[1], 10);
      return { kind: "text" as const, wards: wards.filter((w) => w.number === n) };
    }
    const needle = query.toLowerCase();
    return {
      kind: "text" as const,
      wards: wards.filter((w) => w.region.toLowerCase().includes(needle)).slice(0, 6),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, wards, fsa]);

  // Whether pressing FIND / submitting will actually route somewhere.
  const actionable =
    exactEligible ||
    local?.kind === "mayor" ||
    (local != null && "wards" in local && local.wards.length === 1);

  async function findExact() {
    const id = ++reqId.current;
    setExact({ kind: "loading" });
    // Abort the lookup if the geocoder is slow, so the voter isn't left on a
    // hung "checking…" state. Timeout resolves to the same error branch.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const single = isFullPostal
        ? `${compactPostal.slice(0, 3)} ${compactPostal.slice(3)}, London, Ontario`
        : `${q.trim()}, London, Ontario, CAN`;
      const url = `${GEOCODER}?f=json&maxLocations=1&countryCode=CAN&SingleLine=${encodeURIComponent(single)}`;
      const res = await fetch(url, { signal: controller.signal });
      const data = await res.json();
      // A newer lookup has started — discard this stale response.
      if (id !== reqId.current) return;
      const cand = data?.candidates?.[0];
      if (!cand?.location) {
        setExact({ kind: "error" });
        return;
      }
      const hit = lookupWard(cand.location.x, cand.location.y);
      if (hit.kind === "outside") setExact({ kind: "outside" });
      else
        setExact({
          kind: "found",
          ward: hit.ward,
          near: hit.nearBoundaryWith,
          matched: cand.address ?? single,
        });
    } catch {
      if (id !== reqId.current) return;
      setExact({ kind: "error" });
    } finally {
      clearTimeout(timeout);
    }
  }

  const wardButton = (n: number, label?: string) => {
    const w = wards.find((x) => x.number === n);
    return (
      <button
        key={n}
        onClick={() => router.push(`/ward/${n}/`)}
        className="block w-full text-left bg-card border-2 border-ink rounded px-3.5 py-3 cursor-pointer hover:bg-marigold-tint"
      >
        <span className="font-display text-[17px] font-bold">
          {label ?? `Ward ${n}`} →
        </span>
        {w && (
          <span className="block text-[13.5px] text-subink leading-snug">
            {w.region}
          </span>
        )}
      </button>
    );
  };

  return (
    <div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (exactEligible) {
            findExact();
          } else if (local?.kind === "mayor") {
            router.push("/mayor/");
          } else if (local && "wards" in local && local.wards.length === 1) {
            router.push(`/ward/${local.wards[0].number}/`);
          }
        }}
      >
        <input
          type="text"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setExact({ kind: "idle" });
          }}
          placeholder="Address, postal code, neighbourhood, or ward…"
          aria-label="Find your ward by address, postal code, neighbourhood, or ward number"
          className="flex-1 min-w-0 font-body text-[16px] p-3.5 border-2 border-paper rounded bg-paper text-ink"
        />
        <button
          type="submit"
          disabled={!actionable || exact.kind === "loading"}
          className={`flex-none flex items-center font-display font-extrabold text-[16px] px-[18px] rounded border-0 ${
            actionable && exact.kind !== "loading"
              ? "bg-marigold text-ink cursor-pointer"
              : "bg-marigold-hover text-marigold-dark cursor-default"
          }`}
        >
          {exact.kind === "loading" ? "CHECKING…" : "FIND"}
        </button>
      </form>

      {(local || exact.kind !== "idle") && q.trim() && (
        <div
          aria-live="polite"
          className="mt-2.5 bg-paper text-ink rounded border-2 border-paper p-3.5"
        >
          {/* exact lookup states take priority once triggered */}
          {exact.kind === "loading" ? (
            <p className="m-0 text-[14.5px]">Checking the official 2026 boundaries…</p>
          ) : exact.kind === "found" ? (
            <>
              <p className="m-0 mb-2.5 text-[14.5px] leading-snug">
                <strong>{exact.matched}</strong> is in{" "}
                <strong>Ward {exact.ward}</strong> on the official 2026
                boundaries.
                {exact.near.length > 0 && (
                  <>
                    {" "}
                    It sits close to the Ward{" "}
                    {exact.near.join(" / Ward ")} line. If it matters, confirm
                    on the official map.
                  </>
                )}
              </p>
              <div className="flex flex-col gap-2">
                {wardButton(exact.ward)}
                {exact.near.map((n) => wardButton(n))}
              </div>
              <a
                href={officialMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chrome inline-block mt-2.5 text-[12px] tracking-[0.06em] font-semibold text-teal-deep py-1"
              >
                CONFIRM ON THE CITY&rsquo;S OFFICIAL MAP ↗
              </a>
              <div className="chrome text-[11px] tracking-[0.06em] text-subink mt-2">
                ADDRESS SEARCH: ESRI GEOCODER · BOUNDARIES: CITY OF LONDON OPEN
                DATA
              </div>
            </>
          ) : exact.kind === "outside" ? (
            <p className="m-0 text-[14.5px] leading-snug">
              That address doesn&rsquo;t appear to be inside the City of
              London&rsquo;s boundaries. Double-check it, or{" "}
              <a
                href={officialMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-teal-deep underline decoration-2 underline-offset-[3px]"
              >
                check the official map ↗
              </a>
              .
            </p>
          ) : exact.kind === "error" ? (
            <p className="m-0 text-[14.5px] leading-snug">
              Couldn&rsquo;t reach the address search just now. Tap your ward
              on the map below, or{" "}
              <a
                href={officialMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-teal-deep underline decoration-2 underline-offset-[3px]"
              >
                use the official map ↗
              </a>
              .
            </p>
          ) : exactEligible ? (
            <p className="m-0 text-[14.5px] leading-snug">
              Press <strong>FIND</strong> to check{" "}
              <strong>{q.trim()}</strong> against the official 2026 boundaries.
            </p>
          ) : local?.kind === "mayor" ? (
            <button
              onClick={() => router.push("/mayor/")}
              className="block w-full text-left bg-card border-2 border-ink rounded px-3.5 py-3 font-display text-[17px] font-bold cursor-pointer hover:bg-marigold-tint"
            >
              The Mayor&rsquo;s Race →
            </button>
          ) : local && "wards" in local && local.wards.length > 0 ? (
            <>
              {local.kind === "postal" && (
                <p className="m-0 mb-2.5 text-[14.5px] leading-snug">
                  Postal codes starting <strong>{local.code}</strong> are
                  usually in{" "}
                  <strong>
                    {local.wards.length === 1
                      ? `Ward ${local.wards[0].number}`
                      : "one of these wards"}
                  </strong>. Type your full postal code or address for an exact answer:
                </p>
              )}
              <div className="flex flex-col gap-2">
                {local.wards.map((w) => wardButton(w.number))}
              </div>
              <a
                href={officialMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chrome inline-block mt-2.5 text-[12px] tracking-[0.06em] font-semibold text-teal-deep py-1"
              >
                CONFIRM ON THE CITY&rsquo;S OFFICIAL MAP ↗
              </a>
            </>
          ) : (
            <p className="m-0 text-[14.5px] leading-snug">
              No match found. Try your full address or postal code, tap your
              ward on the map below, or{" "}
              <a
                href={officialMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-teal-deep underline decoration-2 underline-offset-[3px]"
              >
                check the city&rsquo;s official map ↗
              </a>
              .
            </p>
          )}
        </div>
      )}
    </div>
  );
}
