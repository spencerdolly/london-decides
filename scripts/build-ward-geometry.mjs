#!/usr/bin/env node
/*
  build-ward-geometry.mjs — regenerates lib/ward-geometry.ts from the City of
  London's OFFICIAL 2026 electoral ward boundaries.

  Sources (City of London Open Data, opendata.london.ca):
    Wards:  "2026 Electoral Wards" (item b9f64459c2ae4b18895fdfd4560163ca, layer 9)
            GeoJSON: https://opendata.london.ca/api/download/v1/items/b9f64459c2ae4b18895fdfd4560163ca/geojson?layers=9
            Service: https://maps.london.ca/server/rest/services/OpenData/OpenData_Elections/MapServer/9
            (layer name "Election 2026 Wards", dataset issued 2026-03-04)
    Thames: "Waterbodies" layer, features labelled Thames River / North Thames
            River / South Thames River
            https://maps.london.ca/server/rest/services/OpenData/OpenData_Environment/MapServer/7

  Raw downloads are cached in scripts/data/. Delete them to force a re-fetch.

  How gaps are avoided: shared borders are simplified ONCE. Rings are cut into
  arcs at junction points (where the neighbouring ward changes); each unique
  arc is Douglas-Peucker-simplified a single time and reused by both wards that
  share it, so adjacent paths emit literally identical coordinates.

  Run: node scripts/build-ward-geometry.mjs
*/

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = path.join(ROOT, "scripts", "data");
const OUT_FILE = path.join(ROOT, "lib", "ward-geometry.ts");

const WARDS_URL =
  "https://opendata.london.ca/api/download/v1/items/b9f64459c2ae4b18895fdfd4560163ca/geojson?layers=9";
const THAMES_URL =
  "https://maps.london.ca/server/rest/services/OpenData/OpenData_Environment/MapServer/7/query?" +
  "where=" +
  encodeURIComponent(
    "Label IN ('Thames River','North Thames River','South Thames River')"
  ) +
  "&outFields=Label&f=geojson";

const VIEW_W = 400; // fixed width; height derived from the city's real aspect
const MARGIN = 12;
const WARD_TOLERANCE = 1.1; // px, Douglas-Peucker (targets ~30-80 pts/ward)
const THAMES_TOLERANCE = 0.9; // px (river is thin; keep a little more detail)
const MIN_THAMES_RING_AREA = 12; // px², drop slivers/pond scraps of the river

// ---------------------------------------------------------------- fetch/cache
function download(url, file) {
  const dest = path.join(DATA_DIR, file);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    console.log(`using cached ${file}`);
    return dest;
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log(`downloading ${file} ...`);
  execFileSync("curl.exe", [
    "-sL",
    "--fail",
    "-A",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    url,
    "-o",
    dest,
  ]);
  return dest;
}

const wardsPath = download(WARDS_URL, "wards-2026.geojson");
const thamesPath = download(THAMES_URL, "thames.geojson");

const wardsGj = JSON.parse(fs.readFileSync(wardsPath, "utf8"));
const thamesGj = JSON.parse(fs.readFileSync(thamesPath, "utf8"));

if (wardsGj.features.length !== 14)
  throw new Error(`expected 14 wards, got ${wardsGj.features.length}`);

// ---------------------------------------------------------------- projection
// Equirectangular, cos-corrected at London's mid-latitude, fitted to VIEW_W.
let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
for (const f of wardsGj.features) {
  for (const ring of f.geometry.type === "Polygon"
    ? f.geometry.coordinates
    : f.geometry.coordinates.flat(1)) {
    for (const [lon, lat] of ring) {
      if (lon < minLon) minLon = lon;
      if (lon > maxLon) maxLon = lon;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }
  }
}
const kx = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
const scale = (VIEW_W - 2 * MARGIN) / ((maxLon - minLon) * kx);
const VIEW_H = Math.round((maxLat - minLat) * scale + 2 * MARGIN);
const project = ([lon, lat]) => [
  MARGIN + (lon - minLon) * kx * scale,
  MARGIN + (maxLat - lat) * scale,
];

// ------------------------------------------------------------ Douglas-Peucker
function perpDist(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2;
  const cx = a[0] + t * dx, cy = a[1] + t * dy;
  return Math.hypot(p[0] - cx, p[1] - cy);
}
function simplify(pts, tol) {
  if (pts.length <= 2) return pts.slice();
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [i, j] = stack.pop();
    let maxD = -1, maxK = -1;
    for (let k = i + 1; k < j; k++) {
      const d = perpDist(pts[k], pts[i], pts[j]);
      if (d > maxD) { maxD = d; maxK = k; }
    }
    if (maxD > tol) {
      keep[maxK] = 1;
      stack.push([i, maxK], [maxK, j]);
    }
  }
  return pts.filter((_, k) => keep[k]);
}

// ----------------------------------------------------- topology: shared arcs
// Rings are cut at junctions (points where the set of bordering wards changes)
// into arcs. Each unique arc is simplified once and shared, so borders match.
const rings = []; // { ward, keys:[ptKey], pts:[[x,y]] }  (open rings, no dup end)
for (const f of wardsGj.features) {
  const ward = Number(f.properties.Ward);
  const polys =
    f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    // outer ring only for topology; holes would be handled the same way, but
    // this dataset has none (asserted below).
    if (poly.length > 1) throw new Error(`ward ${ward}: unexpected hole ring`);
    let coords = poly[0].slice();
    if (
      coords[0][0] === coords[coords.length - 1][0] &&
      coords[0][1] === coords[coords.length - 1][1]
    )
      coords = coords.slice(0, -1);
    rings.push({
      ward,
      keys: coords.map((c) => c.join(",")),
      pts: coords.map(project),
    });
  }
}

// edge -> rings using it
const edgeOwners = new Map();
const edgeKey = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
for (let r = 0; r < rings.length; r++) {
  const { keys } = rings[r];
  for (let i = 0; i < keys.length; i++) {
    const k = edgeKey(keys[i], keys[(i + 1) % keys.length]);
    let owners = edgeOwners.get(k);
    if (!owners) edgeOwners.set(k, (owners = []));
    owners.push(r);
  }
}

const uniqueArcs = new Map(); // arcId -> [[x,y],...] (simplified)
let ptsBefore = 0, ptsAfter = 0;

function ringToArcs(r) {
  const { keys, pts } = rings[r];
  const n = keys.length;
  ptsBefore += n;
  const neighborOf = (i) => {
    const owners = edgeOwners.get(edgeKey(keys[i], keys[(i + 1) % n]));
    if (owners.length > 2)
      throw new Error("edge shared by >2 rings — topology unclean");
    return owners.length === 2 ? owners.find((o) => o !== r) : -1;
  };
  const cuts = [];
  for (let i = 0; i < n; i++)
    if (neighborOf((i - 1 + n) % n) !== neighborOf(i)) cuts.push(i);

  const arcRefs = []; // { id, reversed }
  const segments = [];
  if (cuts.length === 0) {
    segments.push([...Array(n + 1).keys()].map((i) => i % n)); // closed loop
  } else {
    for (let c = 0; c < cuts.length; c++) {
      const start = cuts[c];
      const end = cuts[(c + 1) % cuts.length];
      const seg = [];
      for (let i = start; ; i = (i + 1) % n) {
        seg.push(i);
        if (i === end && seg.length > 1) break;
      }
      segments.push(seg);
    }
  }
  for (const seg of segments) {
    const segKeys = seg.map((i) => keys[i]);
    const fwd = segKeys.join(";");
    const rev = segKeys.slice().reverse().join(";");
    const reversed = rev < fwd;
    const id = reversed ? rev : fwd;
    if (!uniqueArcs.has(id)) {
      let arcPts = seg.map((i) => pts[i]);
      if (reversed) arcPts = arcPts.reverse();
      uniqueArcs.set(id, simplify(arcPts, WARD_TOLERANCE));
    }
    arcRefs.push({ id, reversed });
  }
  return arcRefs;
}

const wardArcs = rings.map((_, r) => ringToArcs(r));

// ------------------------------------------------- reassemble simplified rings
const fmt = (v) => {
  const s = v.toFixed(1);
  return s === "-0.0" ? "0.0" : s;
};
function assemble(arcRefs) {
  const out = [];
  for (const { id, reversed } of arcRefs) {
    let arc = uniqueArcs.get(id);
    if (reversed) arc = arc.slice().reverse();
    for (const p of arc) {
      const q = [fmt(p[0]), fmt(p[1])];
      const last = out[out.length - 1];
      if (!last || last[0] !== q[0] || last[1] !== q[1]) out.push(q);
    }
  }
  // drop closing dup if the loop wrapped
  const first = out[0], last = out[out.length - 1];
  if (out.length > 1 && first[0] === last[0] && first[1] === last[1]) out.pop();
  return out; // array of [xStr, yStr]
}

// --------------------------------------------------- centroid + point-in-poly
function centroid(ring) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i].map(Number);
    const [x2, y2] = ring[(i + 1) % ring.length].map(Number);
    const cross = x1 * y2 - x2 * y1;
    a += cross;
    cx += (x1 + x2) * cross;
    cy += (y1 + y2) * cross;
  }
  a /= 2;
  return [cx / (6 * a), cy / (6 * a)];
}
function inside([x, y], ring) {
  let ins = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = +ring[i][0], yi = +ring[i][1];
    const xj = +ring[j][0], yj = +ring[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      ins = true;
  }
  return ins;
}
function labelPoint(ring) {
  const c = centroid(ring);
  if (inside(c, ring)) return c;
  // fallback: widest inside x-interval on the centroid's scanline (and nearby)
  const ys = ring.map((p) => +p[1]);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  let best = null;
  for (let f = 0.2; f <= 0.8; f += 0.05) {
    const y = lo + (hi - lo) * f;
    const xs = [];
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const yi = +ring[i][1], yj = +ring[j][1];
      if (yi > y !== yj > y) {
        const xi = +ring[i][0], xj = +ring[j][0];
        xs.push(xi + ((xj - xi) * (y - yi)) / (yj - yi));
      }
    }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const w = xs[k + 1] - xs[k];
      if (!best || w > best.w) best = { w, x: (xs[k] + xs[k + 1]) / 2, y };
    }
  }
  return [best.x, best.y];
}

// ------------------------------------------------------------------ build TS
const byWard = new Map();
rings.forEach((r, i) => {
  const ring = assemble(wardArcs[i]);
  ptsAfter += ring.length;
  const entry = byWard.get(r.ward) || { rings: [] };
  entry.rings.push(ring);
  byWard.set(r.ward, entry);
});

const wardsOut = [...byWard.entries()]
  .sort((a, b) => a[0] - b[0])
  .map(([ward, { rings: rs }]) => {
    const main = rs.reduce((a, b) => (b.length > a.length ? b : a));
    const [lx, ly] = labelPoint(main);
    const d = rs
      .map(
        (ring) =>
          "M" + ring.map((p) => `${p[0]} ${p[1]}`).join("L") + "Z"
      )
      .join("");
    return { ward, d, labelX: +lx.toFixed(0), labelY: +ly.toFixed(0), pts: rs.reduce((s, r2) => s + r2.length, 0) };
  });

console.log(`viewBox 0 0 ${VIEW_W} ${VIEW_H}`);
console.log(`ward points: ${ptsBefore} -> ${ptsAfter}`);
for (const w of wardsOut) console.log(`  ward ${w.ward}: ${w.pts} pts, label (${w.labelX},${w.labelY})`);

// Thames: filled polygons (real waterbody outlines), simplified per-ring.
let thamesD = "";
let thamesPts = 0, thamesPtsRaw = 0;
for (const f of thamesGj.features) {
  const polys =
    f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    for (const ringCoords of poly) {
      thamesPtsRaw += ringCoords.length;
      const simp = simplify(ringCoords.map(project), THAMES_TOLERANCE);
      // signed area to drop tiny slivers
      let a = 0;
      for (let i = 0; i < simp.length; i++) {
        const [x1, y1] = simp[i];
        const [x2, y2] = simp[(i + 1) % simp.length];
        a += x1 * y2 - x2 * y1;
      }
      if (Math.abs(a / 2) < MIN_THAMES_RING_AREA) continue;
      thamesPts += simp.length;
      thamesD +=
        "M" + simp.map((p) => `${fmt(p[0])} ${fmt(p[1])}`).join("L") + "Z";
    }
  }
}
console.log(`thames points: ${thamesPtsRaw} -> ${thamesPts}`);

const today = new Date().toISOString().slice(0, 10);
const ts = `/*
  AUTO-GENERATED by scripts/build-ward-geometry.mjs — do not edit by hand.

  Source: City of London Open Data, "2026 Electoral Wards"
  (layer "Election 2026 Wards", the official ward boundaries for the
  October 26, 2026 municipal election, approved December 17, 2024).
  https://opendata.london.ca/datasets/b9f64459c2ae4b18895fdfd4560163ca_9
  https://maps.london.ca/server/rest/services/OpenData/OpenData_Elections/MapServer/9
  Thames: City of London "Waterbodies" layer, features labelled
  Thames River / North Thames River / South Thames River (rendered as
  filled outlines, not a centreline).
  https://maps.london.ca/server/rest/services/OpenData/OpenData_Environment/MapServer/7
  Retrieved ${today}. Equirectangular projection, Douglas-Peucker
  simplified with shared borders simplified once (edge-tight, no gaps).
*/

export const WARD_VIEWBOX = "0 0 ${VIEW_W} ${VIEW_H}";

export const WARDS: { ward: number; d: string; labelX: number; labelY: number }[] = [
${wardsOut
  .map(
    (w) =>
      `  { ward: ${w.ward}, d: "${w.d}", labelX: ${w.labelX}, labelY: ${w.labelY} },`
  )
  .join("\n")}
];

/* Thames River / North Branch / South Branch waterbody outlines (fill, not stroke). */
export const THAMES_D = "${thamesD}";
`;

fs.writeFileSync(OUT_FILE, ts);
console.log(`wrote ${path.relative(ROOT, OUT_FILE)}`);
