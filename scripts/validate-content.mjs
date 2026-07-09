// Content gate: schema + editorial-rule checks for all content JSON.
// Run: node scripts/validate-content.mjs
import fs from "fs";
import path from "path";

const CONTENT = path.join(process.cwd(), "content");
let errors = 0;
let warnings = 0;
const err = (f, m) => {
  console.log(`  ERROR   ${f}: ${m}`);
  errors++;
};
const warn = (f, m) => {
  console.log(`  warn    ${f}: ${m}`);
  warnings++;
};

const JURIS = ["city", "province", "shared-province", "shared-federal"];
const SEATS = ["open", "incumbent", "contested"];
const POSITIONS = ["for", "against", "absent", "recused", "unconf", "na"];

function load(rel) {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, rel), "utf8"));
}

function checkSource(f, where, s, allowEmptyUrl = false) {
  if (!s) return;
  if (typeof s.label !== "string" || !s.label) err(f, `${where}: source.label missing`);
  if (typeof s.url !== "string") err(f, `${where}: source.url missing`);
  else if (!s.url && !allowEmptyUrl) err(f, `${where}: empty source.url`);
  else if (s.url && !/^(https?:|mailto:|tel:)/.test(s.url))
    err(f, `${where}: suspicious url "${s.url.slice(0, 40)}"`);
}

function checkIssue(f, i, issue) {
  const w = `issues[${i}]`;
  if (!JURIS.includes(issue.jurisdiction)) err(f, `${w}: bad jurisdiction "${issue.jurisdiction}"`);
  for (const k of ["title", "situation", "ask"])
    if (typeof issue[k] !== "string" || !issue[k]) err(f, `${w}: missing ${k}`);
  if (issue.honestNumbers) {
    if (!issue.honestNumbers.text) err(f, `${w}: honestNumbers without text`);
    checkSource(f, w + ".honestNumbers", issue.honestNumbers.source);
  }
}

function surname(name) {
  // ignore quoted nicknames like: Harinder Kumar "Harry"
  const tokens = name
    .trim()
    .split(/\s+/)
    .filter((t) => !/^["'“”(].*["'“”)]$/.test(t));
  return (tokens.slice(-1)[0] ?? name).toLowerCase();
}

function checkCandidate(f, c, scorecardSlugsOk) {
  const w = `candidate ${c.slug ?? c.name ?? "?"}`;
  for (const k of ["slug", "name", "initials", "bio"])
    if (typeof c[k] !== "string" || !c[k]) err(f, `${w}: missing ${k}`);
  const spec = c.specificity;
  if (!spec) err(f, `${w}: missing specificity`);
  else if (spec.kind === "counted") {
    if (typeof spec.concrete !== "number" || typeof spec.aspirational !== "number")
      err(f, `${w}: counted specificity needs numbers`);
  } else if (spec.kind === "no-platform") {
    if (!spec.checkedDate) err(f, `${w}: no-platform needs checkedDate`);
  } else err(f, `${w}: bad specificity.kind`);
  if (!Array.isArray(c.platform)) err(f, `${w}: platform must be array`);
  else
    c.platform.forEach((p, i) => {
      if (!["concrete", "aspirational"].includes(p.kind))
        err(f, `${w}: platform[${i}] bad kind`);
      if (!p.text) err(f, `${w}: platform[${i}] missing text`);
      checkSource(f, `${w}.platform[${i}]`, p.source);
    });
  const q = c.questionnaire;
  if (!q || !["answered", "no-response", "not-sent"].includes(q.kind))
    err(f, `${w}: bad questionnaire`);
  if (!Array.isArray(c.links)) err(f, `${w}: links must be array`);
  else c.links.forEach((l, i) => checkSource(f, `${w}.links[${i}]`, l));
  if (Array.isArray(c.cautions))
    c.cautions.forEach((n, i) => {
      if (typeof n === "string") return;
      if (!n.text) err(f, `${w}: cautions[${i}] object without text`);
      checkSource(f, `${w}.cautions[${i}]`, n.source);
    });
  if (spec.kind === "counted") {
    const concreteCount = c.platform.filter((p) => p.kind === "concrete").length;
    const aspCount = c.platform.filter((p) => p.kind === "aspirational").length;
    if (c.platform.length > 0 && (concreteCount !== spec.concrete || aspCount !== spec.aspirational))
      warn(
        f,
        `${w}: meter says ${spec.concrete}c/${spec.aspirational}a but platform lists ${concreteCount}c/${aspCount}a`,
      );
  }
  if (c.recordChip && !scorecardSlugsOk)
    warn(f, `${w}: has recordChip — confirm they are in the /votes scorecard`);
}

function checkWardFile(rel) {
  const f = rel;
  let w;
  try {
    w = load(rel);
  } catch (e) {
    err(f, `unparseable: ${e.message}`);
    return;
  }
  if (typeof w.number !== "number") err(f, "missing number");
  if (!SEATS.includes(w.seatStatus)) err(f, `bad seatStatus "${w.seatStatus}"`);
  for (const k of ["title", "region", "researchedDate", "glance"])
    if (typeof w[k] !== "string" || !w[k]) err(f, `missing ${k}`);
  if (!Array.isArray(w.issues) || w.issues.length === 0) err(f, "no issues");
  else w.issues.forEach((i, idx) => checkIssue(f, idx, i));
  if (!Array.isArray(w.candidates) || w.candidates.length === 0)
    warn(f, "no candidates (allowed only if roster is empty for this ward)");
  else {
    w.candidates.forEach((c) => checkCandidate(f, c, false));
    const names = w.candidates.map((c) => surname(c.name));
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    if (JSON.stringify(names) !== JSON.stringify(sorted))
      err(f, `candidates not alphabetical by surname: ${names.join(", ")}`);
  }
  if (!Array.isArray(w.race) || w.race.length === 0) err(f, "no race paragraphs");
  if (w.compare)
    w.compare.forEach((r, i) => {
      if (r.values.length !== w.candidates.length)
        err(f, `compare[${i}] has ${r.values.length} values for ${w.candidates.length} candidates`);
    });
}

console.log("Validating content/ ...");

// wards
const wardFiles = fs
  .readdirSync(path.join(CONTENT, "wards"))
  .filter((f) => /^ward-\d{2}\.json$/.test(f))
  .sort();
console.log(`\nWards found: ${wardFiles.length}`);
wardFiles.forEach((f) => checkWardFile(`wards/${f}`));
for (let n = 1; n <= 14; n++) {
  const f = `ward-${String(n).padStart(2, "0")}.json`;
  if (!wardFiles.includes(f)) err("wards/", `missing ${f}`);
}

// mayor
try {
  const m = load("mayor.json");
  m.issues.forEach((i, idx) => checkIssue("mayor.json", idx, i));
  m.candidates.forEach((c) => checkCandidate("mayor.json", c, false));
  const names = m.candidates.map((c) => surname(c.name));
  const sorted = [...names].sort((a, b) => a.localeCompare(b));
  if (JSON.stringify(names) !== JSON.stringify(sorted))
    err("mayor.json", `candidates not alphabetical by surname: ${names.join(", ")}`);
} catch (e) {
  err("mayor.json", e.message);
}

// votes
try {
  const v = load("votes.json");
  if (v.members.length !== 12) err("votes.json", `expected 12 members, got ${v.members.length}`);
  const slugs = new Set(v.members.map((m) => m.slug));
  v.votes.forEach((vote) => {
    checkSource("votes.json", `vote #${vote.id}`, vote.source, true);
    if (!["primary", "secondary"].includes(vote.sourceQuality))
      err("votes.json", `vote #${vote.id}: bad sourceQuality`);
    for (const [slug, cell] of Object.entries(vote.cells)) {
      if (!slugs.has(slug)) err("votes.json", `vote #${vote.id}: unknown slug ${slug}`);
      if (!POSITIONS.includes(cell.position))
        err("votes.json", `vote #${vote.id}/${slug}: bad position ${cell.position}`);
    }
    for (const s of slugs)
      if (!vote.cells[s]) err("votes.json", `vote #${vote.id}: missing cell for ${s}`);
  });
  if (!Array.isArray(v.footnotes) || v.footnotes.length === 0)
    err("votes.json", "footnotes missing");
} catch (e) {
  err("votes.json", e.message);
}

// static content
for (const rel of ["citywide.json", "how-to-vote.json", "glossary.json", "methodology.json", "site.json"]) {
  try {
    load(rel);
  } catch (e) {
    err(rel, e.message);
  }
}
try {
  const c = load("citywide.json");
  c.issues.forEach((i, idx) => checkIssue("citywide.json", idx, i));
  if (!c.taxDollar?.breakdown?.length) err("citywide.json", "taxDollar.breakdown empty");
  if (!c.whyVote?.stat) err("citywide.json", "whyVote.stat missing");
} catch {}

console.log(`\nDone: ${errors} error(s), ${warnings} warning(s).`);
process.exit(errors > 0 ? 1 : 0);
