// London Decides — content schema.
// Every content JSON file under /content must conform to these types.
// Editorial rules are enforced by structure: every claim slot has a source slot,
// "no platform found" is a first-class state, and nothing here scores or ranks.

export type SourceRef = {
  label: string; // short human label, e.g. "council minutes", "CBC", "campaign site"
  url: string;
};

export type Jurisdiction = "city" | "province" | "shared-province" | "shared-federal";

export type SeatStatus = "open" | "incumbent" | "contested";

export type PlatformItem = {
  text: string;
  kind: "concrete" | "aspirational";
  source?: SourceRef; // required for concrete items; aspirational may lack one
  note?: string; // e.g. "theme, no mechanism given"
};

export type Specificity =
  | { kind: "counted"; concrete: number; aspirational: number }
  | { kind: "no-platform"; checkedDate: string }; // "No platform published yet — checked <date>"

export type QuestionnaireStatus =
  | { kind: "answered"; answers: { question: string; answer: string }[] }
  | { kind: "no-response"; sentDate: string }
  | { kind: "not-sent" };

export type CandidateLink = {
  label: string; // "WEBSITE" | "EMAIL" | "FACEBOOK" | "INSTAGRAM" | ...
  url: string;
};

/* A caution is either a plain research disclaimer (string) or a sourced factual
   note. Negative factual claims about a person MUST use the sourced form. */
export type Caution = string | { text: string; source?: SourceRef };

export type Candidate = {
  slug: string;
  name: string;
  initials: string; // for the uniform initials tile
  bio: string; // one neutral sentence, who they are
  recordChip?: { label: string; href: string; member?: string }; // only for current/former officeholders; member = votes.json member slug for a deep link
  specificity: Specificity;
  platform: PlatformItem[];
  questionnaire: QuestionnaireStatus;
  links: CandidateLink[];
  cautions?: Caution[];
};

export type IssueCard = {
  jurisdiction: Jurisdiction;
  title: string;
  situation: string; // 1-2 sentences, plain language
  honestNumbers?: { text: string; source?: SourceRef }; // omitted if no solid numbers found
  ask: string; // "Ask your candidates" question
};

export type CompareRow = {
  label: string; // mono uppercase row label
  values: string[]; // one per candidate, same order as ward.candidates
};

export type Ward = {
  number: number;
  title: string; // "Ward 4"
  region: string; // "Northeast London — Huron Heights · Carling · East London"
  seatStatus: SeatStatus;
  researchedDate: string; // "July 2, 2026"
  glance: string; // 3-4 sentence "at a glance" paragraph
  issues: IssueCard[];
  candidates: Candidate[]; // ALPHABETICAL BY SURNAME. Identical treatment.
  compare?: CompareRow[]; // side-by-side table rows
  race: string[]; // 2-3 factual paragraphs
  gaps?: string[]; // honest research gaps, shown on methodology-linked footnote
};

export type MayorCandidate = Candidate & {
  currentRole?: string; // "Incumbent mayor" / "Sitting Ward 4 councillor" — factual only
};

export type MayorRace = {
  researchedDate: string;
  glance: string;
  issues: IssueCard[]; // citywide framing
  candidates: MayorCandidate[];
  compare?: CompareRow[];
  race: string[];
  gaps?: string[];
};

// Voting record scorecard (from data/voting-records.md)
export type VotePosition =
  | "for"
  | "against"
  | "absent"
  | "recused"
  | "unconf" // tally confirmed, member position not
  | "na"; // not on council for this vote
export type VoteCell = {
  position: VotePosition;
  arithmetic?: boolean; // asterisk: filled by complete explicit arithmetic
  footnote?: number;
};

export type LandmarkVote = {
  id: number;
  date: string;
  summary: string; // ONE neutral sentence
  result: string; // "Passed 11-3 (1 absent)"
  source: SourceRef;
  sourceQuality: "primary" | "secondary"; // eSCRIBE minutes vs news-derived
  cells: Record<string, VoteCell>; // key = member slug
};

export type VotingRecord = {
  members: { slug: string; name: string; label: string }[]; // label = "Mayor race" / "W1" etc.
  votes: LandmarkVote[];
  footnotes: string[]; // indexed from 1
  howToRead: string[]; // paragraphs incl. strong-mayor "deemed adopted" explainer
};

// Citywide explainer pages (content/citywide.json)
export type CitywideContent = {
  researchedDate: string;
  issues: IssueCard[];
  taxDollar: {
    intro: string;
    breakdown: { label: string; share: string; note?: string }[];
    source?: SourceRef;
  };
  whyVote: { stat: string; text: string; source?: SourceRef };
};

// content/school-boards.json — the school-board trustee explainer hub.
// School boards are a provincial jurisdiction; this page is honest that
// Thames Valley is under provincial supervision, so it carries no candidate
// scorecard (a supervised board has no current record to hold trustees to).
export type SchoolBoardsContent = {
  researchedDate: string;
  kicker: string; // "THE PART OF THE BALLOT ALMOST NOBODY MARKS"
  title: string;
  glance: string;
  ballot: {
    heading: string;
    intro: string;
    boards: {
      name: string;
      system: string; // "English public" | "Catholic" | "French public" | "French Catholic"
      marks: string; // "You mark two." | "You mark one."
      note?: string; // "the biggest — six London trustees in three two-seat zones"
      isDefault?: boolean; // the box Ontario assigns unless you choose otherwise
    }[];
    findYours: SourcedText;
  };
  whoDecides: {
    heading: string;
    board: string; // what the board controls
    province: string; // what the province controls
    takeaway: string; // "a candidate promising new curriculum is promising what isn't theirs"
    source?: SourceRef;
  };
  supervision: {
    heading: string;
    body: string[]; // the deficit / supervision story, paragraph per entry
    sources: SourceRef[];
    othersNote: SourcedText; // only Thames Valley is supervised; the others run normally
  };
  beHeard: {
    heading: string;
    intro: string;
    items: SourcedText[];
    outro: string;
  };
  whosRunning: { heading: string; body: string }; // roster-pending disclaimer
  askCandidates: { heading: string; questions: string[] };
  checkIt: { heading: string; body: string };
};

// content/why-vote.json — the collective-power / "why showing up matters" page.
export type WhyVoteContent = {
  researchedDate: string;
  kicker: string;
  title: string;
  intro: string[];
  sections: {
    eyebrow: string;
    heading: string;
    lead?: string;
    items: SourcedText[];
    note?: string;
  }[];
};

// content/how-to-vote.json
export type HowToVoteContent = {
  researchedDate: string;
  sections: { title: string; body: string[]; checklist?: string[] }[];
  dates?: { label: string; date: string }[]; // optional override; site.json advanceDates is the default
};

// content/glossary.json
export type GlossaryContent = {
  researchedDate?: string;
  terms: { term: string; definition: string }[];
};

// content/methodology.json
export type MethodologyContent = {
  researchedDate: string;
  sections: { title: string; body: string[] }[];
  correctionsEmail?: string;
};

// The Hard Files — flagship options briefs (content/files/*.json).
// Structure enforces the editorial stance: every option carries evidence FOR
// and AGAINST, costs are derived openly or marked not-derivable, jurisdiction
// is explicit, and the site never recommends.
export type SourcedText = {
  text: string;
  source?: SourceRef;
  subhead?: string; // optional group label rendered above this item (splits long cards)
};

/* A neutral two-up "both true at once" callout: the file's paired-truth move
   shown as two equal tiles instead of one long sentence. Deliberately NOT the
   teal/ochre for/against grammar — a matched pair carries no good/bad verdict. */
export type BothTrue = {
  afterSection?: string; // ties it under the baseline card whose title matches
  label?: string; // defaults to "BOTH TRUE AT ONCE"
  left: { fig: string; text: string };
  right: { fig: string; text: string };
  source?: SourceRef;
};

export type OptionEntry = {
  name: string;
  whatItIs: string;
  evidenceFor: SourcedText[];
  evidenceAgainst: SourcedText[];
  costElsewhere: SourcedText[];
  londonScale: { text: string; derivable: boolean; source?: SourceRef };
  whoDecides: { jurisdiction: Jurisdiction; note: string };
};

/* promised-vs-delivered comparison bars. afterSection ties it inside the
   baseline card whose title matches — visuals live WITH their numbers. The
   label fields carry the meaning, so the same primitive renders
   authorized-vs-actual, gross-vs-net, committed-vs-claimed, etc. */
export type PairedChart = {
  title: string;
  note?: string;
  afterSection?: string;
  rows: {
    label: string;
    promised: number;
    delivered: number;
    promisedLabel: string;
    deliveredLabel: string;
  }[];
  source?: SourceRef;
};

export type HardFile = {
  slug: string;
  title: string; // "The Homelessness File"
  kicker: string; // one-line mono framing under the title
  researchedDate: string;
  intro: string[]; // what this is / is not (options brief, not a plan)
  ruler?: string; // the interpretive key, pinned in a callout right after the hero
  baseline: { title: string; body: SourcedText[] }[]; // "the honest numbers"
  chart?: PairedChart; // single promised-vs-delivered chart (legacy slot)
  charts?: PairedChart[]; // additional paired charts (a file may carry several)
  bothTrue?: BothTrue[]; // neutral two-up paired-truth callouts, tied by afterSection
  bars?: {
    // single-series bars (arcs, splits, comparisons); one entry per visual,
    // each tied into its baseline card via afterSection.
    title: string;
    note?: string;
    afterSection?: string;
    rows: { label: string; value: number; display: string }[];
    source?: SourceRef;
  }[];
  options: OptionEntry[];
  interfaceNote?: { title: string; body: SourcedText[] }; // cross-file section
  askYourCandidates: string[]; // "what a costed answer looks like"
  notSourced?: string[]; // claims we wanted but could not verify — excluded
};

// The Money: 2022 — campaign-finance transparency page (content/money-2022.json).
// Public-record Form 4 facts, stated with the rules context so legal donations
// are never misread as scandal. No scoring, no characterization.
export type MoneyCandidate = {
  name: string;
  race2022: string; // "Mayor", "Ward 9", "TVDSB trustee", "Ward 1 (withdrew — nil report)"
  race2026: string; // "Mayor", "Ward 4", ...
  raised: string; // display strings, exactly as extracted ("$198,860")
  spent: string;
  limit?: string;
  selfFunded?: string; // share or amount, as the filing supports
  donorsOver100?: string;
  surplus?: string;
  notes?: SourcedText[]; // returned donations, reconstruction caveats, etc.
  source: SourceRef; // the Form 4 PDF on london.ca
};

export type Money2022 = {
  researchedDate: string;
  intro: string[];
  rules: { title: string; body: string[] }; // how to read Form 4 (cap, individuals-only, limits, surplus-in-trust)
  aggregate: SourcedText[]; // headline cross-candidate facts
  candidates: MoneyCandidate[]; // alphabetical by surname
  noFiling?: { name: string; note: string }[]; // 2026 candidates with no 2022 filing — stated plainly
  methodology: string[]; // extraction honesty (handwritten scans, flagged digits)
};

// Councillor office expenses, 2022-2026 term (content/expenses.json)
export type ExpensesData = {
  researchedDate: string;
  note: string;
  years: string[];
  councillors: {
    name: string;
    ward: number;
    runningIn2026: string | null;
    byYear: Record<string, number | null>;
    total: number;
  }[];
  sources: SourceRef[];
  caveats: string[];
};

// Integrity Commissioner archive (content/integrity.json)
export type IntegrityData = {
  researchedDate: string;
  note: string;
  entries: {
    date: string;
    subject: string;
    matter: string;
    outcome: string;
    sanction?: string;
    response?: string;
    source: SourceRef;
  }[];
  aggregate: string[];
  caveats: string[];
};

// Council pay statements (content/pay.json)
export type PayYear = {
  base: number;
  roleStipend: number | null;
  roleTitle: string | null;
  boards: number | null;
  benefits: number | null;
  expenses: number | null;
  total: number;
  totalComputed?: boolean;
};

export type PayData = {
  researchedDate: string;
  note: string;
  years: string[];
  members: {
    name: string;
    role: string;
    runningIn2026: string | null;
    byYear: Record<string, PayYear>;
  }[];
  sources: SourceRef[];
  caveats: string[];
};

// Site-wide config
export type SiteConfig = {
  postElection: boolean; // flips seat badges + promise-tracker chip slots after Oct 26
  researchedDate: string;
  correctionsEmail: string;
  electionDate: string; // "Monday, October 26, 2026"
  advanceDates: { label: string; date: string }[];
};
