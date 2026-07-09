import fs from "fs";
import path from "path";

export const OFFICIAL_MAP_URL =
  "https://experience.arcgis.com/experience/81a926b75cb04f5e81892267a5fe79c8";

export function getFsaMap(): Record<string, number[]> {
  try {
    const raw = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "content", "fsa-wards.json"), "utf8"),
    );
    return raw.fsa ?? {};
  } catch {
    return {};
  }
}

/* Short, tile-sized neighbourhood label from a full region string
   ("Northeast London — Huron Heights · Carling · East London" → "Huron
   Heights · Carling"). */
export function shortRegion(region: string): string {
  const after = region.includes("—")
    ? region.split("—").slice(1).join("—")
    : region;
  const parts = after
    .trim()
    .split(/\s*·\s*/)
    .map((x) => x.trim());
  if (parts.length === 1) {
    const first = parts[0].split(/\s*[,(]/)[0].trim();
    return first.length > 40
      ? first.slice(0, 38).replace(/\s+\S*$/, "").trim() + "…"
      : first;
  }
  const two = parts.slice(0, 2).join(" · ");
  return two.length > 40 ? parts[0] : two;
}
