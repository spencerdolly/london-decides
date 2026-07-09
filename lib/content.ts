import fs from "fs";
import path from "path";
import type {
  CitywideContent,
  ExpensesData,
  IntegrityData,
  PayData,
  GlossaryContent,
  HardFile,
  HowToVoteContent,
  MayorRace,
  MethodologyContent,
  Money2022,
  SchoolBoardsContent,
  SiteConfig,
  VotingRecord,
  Ward,
  WhyVoteContent,
} from "./types";

const CONTENT = path.join(process.cwd(), "content");

function load<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, rel), "utf8")) as T;
}

export function getSite(): SiteConfig {
  return load<SiteConfig>("site.json");
}

export function getWardNumbers(): number[] {
  const dir = path.join(CONTENT, "wards");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .map((f) => /^ward-(\d{2})\.json$/.exec(f)?.[1])
    .filter((m): m is string => Boolean(m))
    .map((m) => parseInt(m, 10))
    .sort((a, b) => a - b);
}

export function getWard(n: number): Ward {
  return load<Ward>(`wards/ward-${String(n).padStart(2, "0")}.json`);
}

export function getMayor(): MayorRace {
  return load<MayorRace>("mayor.json");
}

export function getVotes(): VotingRecord {
  return load<VotingRecord>("votes.json");
}

export function getCitywide(): CitywideContent {
  return load<CitywideContent>("citywide.json");
}

export function getHowToVote(): HowToVoteContent {
  return load<HowToVoteContent>("how-to-vote.json");
}

export function getGlossary(): GlossaryContent {
  return load<GlossaryContent>("glossary.json");
}

export function getSchoolBoards(): SchoolBoardsContent {
  return load<SchoolBoardsContent>("school-boards.json");
}

export function getWhyVote(): WhyVoteContent {
  return load<WhyVoteContent>("why-vote.json");
}

export function getMethodology(): MethodologyContent {
  return load<MethodologyContent>("methodology.json");
}

export function getHardFileSlugs(): string[] {
  const dir = path.join(CONTENT, "files");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getHardFile(slug: string): HardFile {
  return load<HardFile>(`files/${slug}.json`);
}

export function getMoney2022(): Money2022 {
  return load<Money2022>("money-2022.json");
}

export function getExpenses(): ExpensesData {
  return load<ExpensesData>("expenses.json");
}

export function getIntegrity(): IntegrityData {
  return load<IntegrityData>("integrity.json");
}

export function getPay(): PayData {
  return load<PayData>("pay.json");
}
