// Sanity tests for the ward lookup: parses lib/ward-rings.ts data and mirrors
// lib/pip.ts logic (kept in sync by hand — update both together).
import fs from "fs";
const src = fs.readFileSync(new URL("../lib/ward-rings.ts", import.meta.url), "utf8");
const WARD_RINGS = JSON.parse(src.match(/WARD_RINGS: WardRings\[\] = (\[.*\]);/s)[1]);

function inRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
}
function distToRing(x, y, ring) {
  let min = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x1, y1] = ring[j];
    const [x2, y2] = ring[i];
    const dx = x2 - x1, dy = y2 - y1;
    const lenSq = dx * dx + dy * dy || 1e-18;
    let t = ((x - x1) * dx + (y - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    const d = Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
    if (d < min) min = d;
  }
  return min;
}
const NEAR = 0.00055;
function lookupWard(lon, lat) {
  let containing = null;
  const near = [];
  for (const w of WARD_RINGS) {
    let inside = false;
    let minDist = Infinity;
    for (const ring of w.rings) {
      if (inRing(lon, lat, ring)) inside = !inside;
      const d = distToRing(lon, lat, ring);
      if (d < minDist) minDist = d;
    }
    if (inside) containing = w.ward;
    else if (minDist < NEAR) near.push(w.ward);
  }
  return containing === null ? { kind: "outside" } : { kind: "ward", ward: containing, near };
}

const tests = [
  ["OEV (795 Dundas)", -81.228, 42.993, 1],
  ["Huron Heights (N5Y geocode)", -81.2206, 43.0179, 4],
  ["City Hall (300 Dufferin)", -81.24611, 42.98807, 13],
  ["agent PIP test point", -81.245, 43.005, 6],
  ["Toronto (outside)", -79.38, 43.65, null],
];
let fails = 0;
for (const [name, lon, lat, expect] of tests) {
  const r = lookupWard(lon, lat);
  const got = r.kind === "ward" ? r.ward : null;
  const ok = got === expect;
  if (!ok) fails++;
  console.log(ok ? "PASS" : "FAIL", name, "->", JSON.stringify(r));
}
process.exit(fails ? 1 : 0);
