import { WARD_RINGS } from "./ward-rings";

/* Ray-casting point-in-polygon over the official (simplified) 2026 ward rings,
   plus boundary-proximity detection: geocoders and simplification both carry
   metres of error, so a result near a ward line must surface the neighbour
   too — never silently misroute a voter. */

function inRing(x: number, y: number, ring: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
}

function distToRing(x: number, y: number, ring: [number, number][]): number {
  let min = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x1, y1] = ring[j];
    const [x2, y2] = ring[i];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy || 1e-18;
    let t = ((x - x1) * dx + (y - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    const d = Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
    if (d < min) min = d;
  }
  return min;
}

/* ~60m in degrees at London's latitude (lat deg ≈ 111km; lon shrinks by cos43° —
   using the larger bound is the safe/inclusive choice). */
const NEAR_BOUNDARY_DEG = 0.00055;

export type PipResult =
  | { kind: "outside" } // not in any ward — outside London
  | { kind: "ward"; ward: number; nearBoundaryWith: number[] };

export function lookupWard(lon: number, lat: number): PipResult {
  let containing: number | null = null;
  const near: number[] = [];
  for (const w of WARD_RINGS) {
    let inside = false;
    let minDist = Infinity;
    for (const ring of w.rings) {
      if (inRing(lon, lat, ring)) inside = !inside; // even-odd across rings
      const d = distToRing(lon, lat, ring);
      if (d < minDist) minDist = d;
    }
    if (inside) containing = w.ward;
    else if (minDist < NEAR_BOUNDARY_DEG) near.push(w.ward);
  }
  if (containing === null) return { kind: "outside" };
  return { kind: "ward", ward: containing, nearBoundaryWith: near };
}
