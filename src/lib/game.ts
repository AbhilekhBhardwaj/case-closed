import { story } from "@/data/story";
import type {
  ClueId,
  ContradictionId,
  EvidenceId,
  ObjectId,
  Question,
  QuestionId,
  SuspectId,
} from "@/data/types";

export type ScreenId =
  | "intro"
  | "briefing"
  | "scene"
  | "evidence"
  | "suspects"
  | "notebook"
  | "accusation"
  | "ending";

export type NotebookTab = "evidence" | "suspects" | "statements" | "timeline" | "notes";

export interface AccusationDraft {
  suspectId: SuspectId | null;
  evidenceIds: EvidenceId[];
  motiveId: string | null;
  windowId: string | null;
  theory: string;
}

export type Outcome = "closed" | "thin" | "wrong";

export interface ScoreBreakdown {
  killer: number;
  evidence: number;
  motive: number;
  window: number;
  thoroughness: number;
  total: number;
  keyEvidenceCited: number;
  wrongEvidenceCited: number;
}

export interface AccusationResult {
  draft: AccusationDraft;
  outcome: Outcome;
  score: ScoreBreakdown;
  rank: string;
  cluesFound: number;
  contradictionsFound: number;
}

export interface GameState {
  version: 1;
  screen: ScreenId;
  /** Where "Continue investigation" returns to. */
  resume: ScreenId;
  started: boolean;
  collected: EvidenceId[];
  reviewed: EvidenceId[];
  examined: ObjectId[];
  clues: ClueId[];
  asked: QuestionId[];
  contradictions: ContradictionId[];
  notes: string;
  activeSuspect: SuspectId;
  notebookTab: NotebookTab;
  draft: AccusationDraft;
  result: AccusationResult | null;
}

export const emptyDraft: AccusationDraft = {
  suspectId: null,
  evidenceIds: [],
  motiveId: null,
  windowId: null,
  theory: "",
};

export const initialState: GameState = {
  version: 1,
  screen: "intro",
  resume: "scene",
  started: false,
  collected: [],
  reviewed: [],
  examined: [],
  clues: [],
  asked: [],
  contradictions: [],
  notes: "",
  activeSuspect: "eleanor",
  notebookTab: "evidence",
  draft: emptyDraft,
  result: null,
};

export type Action =
  | { type: "NAVIGATE"; screen: ScreenId }
  | { type: "BEGIN" }
  | { type: "EXAMINE_OBJECT"; id: ObjectId }
  | { type: "COLLECT_EVIDENCE"; id: EvidenceId }
  | { type: "REVIEW_EVIDENCE"; id: EvidenceId }
  | { type: "ASK"; id: QuestionId }
  | { type: "SET_SUSPECT"; id: SuspectId }
  | { type: "SET_TAB"; tab: NotebookTab }
  | { type: "SET_NOTES"; notes: string }
  | { type: "UPDATE_DRAFT"; patch: Partial<AccusationDraft> }
  | { type: "TOGGLE_DRAFT_EVIDENCE"; id: EvidenceId }
  | { type: "SUBMIT_ACCUSATION" }
  | { type: "REOPEN_CASE" }
  | { type: "RESET" };

const evidenceById = new Map(story.evidence.map((e) => [e.id, e]));
const objectById = new Map(story.sceneObjects.map((o) => [o.id, o]));
const questionById = new Map(story.questions.map((q) => [q.id, q]));

export const getEvidence = (id: EvidenceId) => evidenceById.get(id);
export const getSuspect = (id: SuspectId) => story.suspects.find((s) => s.id === id)!;
export const getClue = (id: ClueId) => story.clues.find((c) => c.id === id);
export const getContradiction = (id: ContradictionId) =>
  story.contradictions.find((c) => c.id === id);

const union = <T,>(list: T[], add: T[]): T[] => {
  const next = [...list];
  for (const item of add) if (!next.includes(item)) next.push(item);
  return next;
};

export function isQuestionAvailable(state: GameState, q: Question): boolean {
  const req = q.requires;
  if (!req) return true;
  if (req.evidence?.some((id) => !state.collected.includes(id))) return false;
  if (req.asked?.some((id) => !state.asked.includes(id))) return false;
  return true;
}

function collect(state: GameState, id: EvidenceId): GameState {
  const ev = evidenceById.get(id);
  if (!ev || state.collected.includes(id)) return state; // no duplicate collection
  return {
    ...state,
    collected: [...state.collected, id],
    clues: union(state.clues, ev.clues),
  };
}

export function computeResult(state: GameState): AccusationResult {
  const { solution } = story;
  const d = state.draft;
  const killerRight = d.suspectId === solution.killer;

  let evidencePts = 0;
  let keyCited = 0;
  let wrongCited = 0;
  for (const id of d.evidenceIds) {
    const ev = evidenceById.get(id);
    if (!ev) continue;
    if (ev.weight === "key") {
      evidencePts += 5;
      keyCited++;
    } else if (ev.weight === "supporting") evidencePts += 2;
    else {
      evidencePts -= 3;
      wrongCited++;
    }
  }
  evidencePts = Math.max(0, Math.min(25, evidencePts));

  const motiveRight = solution.motiveOptions.find((m) => m.id === d.motiveId)?.correct ?? false;
  const windowRight = solution.windowOptions.find((w) => w.id === d.windowId)?.correct ?? false;

  const cluesFound = state.clues.length;
  const contradictionsFound = state.contradictions.length;
  const thoroughness = Math.round(
    (cluesFound / story.clues.length) * 10 +
      (contradictionsFound / story.contradictions.length) * 10,
  );

  const score: ScoreBreakdown = {
    killer: killerRight ? 35 : 0,
    evidence: killerRight ? evidencePts : Math.min(evidencePts, 5),
    motive: killerRight && motiveRight ? 10 : 0,
    window: windowRight ? 10 : 0,
    thoroughness,
    total: 0,
    keyEvidenceCited: keyCited,
    wrongEvidenceCited: wrongCited,
  };
  score.total = Math.min(
    100,
    score.killer + score.evidence + score.motive + score.window + score.thoroughness,
  );

  let outcome: Outcome = "wrong";
  if (killerRight) {
    outcome =
      keyCited >= solution.keyEvidenceNeeded && motiveRight && wrongCited <= 1 ? "closed" : "thin";
  }

  return {
    draft: d,
    outcome,
    score,
    rank: rankFor(score.total, outcome),
    cluesFound,
    contradictionsFound,
  };
}

function rankFor(total: number, outcome: Outcome): string {
  if (outcome === "wrong") return total >= 25 ? "Led Astray" : "Out of Your Depth";
  if (outcome === "thin") return "Right Name, Thin Case";
  if (total >= 92) return "Legendary Detective";
  if (total >= 80) return "Master Detective";
  return "Capable Inspector";
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "NAVIGATE":
      if (!state.started && action.screen !== "intro" && action.screen !== "briefing") return state;
      return {
        ...state,
        screen: action.screen,
        resume:
          action.screen === "intro" && state.screen !== "intro" && state.screen !== "briefing"
            ? state.screen
            : state.resume,
      };

    case "BEGIN":
      return { ...state, started: true, screen: "scene" };

    case "EXAMINE_OBJECT": {
      const obj = objectById.get(action.id);
      if (!obj) return state;
      return {
        ...state,
        examined: union(state.examined, [obj.id]),
        clues: union(state.clues, obj.grantsClues ?? []),
      };
    }

    case "COLLECT_EVIDENCE":
      return collect(state, action.id);

    case "REVIEW_EVIDENCE":
      if (!state.collected.includes(action.id) || state.reviewed.includes(action.id)) return state;
      return { ...state, reviewed: [...state.reviewed, action.id] };

    case "ASK": {
      const q = questionById.get(action.id);
      if (!q || !isQuestionAvailable(state, q)) return state;
      let next: GameState = { ...state, asked: union(state.asked, [q.id]) };
      if (q.reveals?.evidence) for (const id of q.reveals.evidence) next = collect(next, id);
      if (q.reveals?.clues) next = { ...next, clues: union(next.clues, q.reveals.clues) };
      if (q.reveals?.contradiction)
        next = {
          ...next,
          contradictions: union(next.contradictions, [q.reveals.contradiction]),
        };
      return next;
    }

    case "SET_SUSPECT":
      return { ...state, activeSuspect: action.id };
    case "SET_TAB":
      return { ...state, notebookTab: action.tab };
    case "SET_NOTES":
      return { ...state, notes: action.notes.slice(0, 5000) };

    case "UPDATE_DRAFT":
      return { ...state, draft: { ...state.draft, ...action.patch } };

    case "TOGGLE_DRAFT_EVIDENCE": {
      if (!state.collected.includes(action.id)) return state;
      const has = state.draft.evidenceIds.includes(action.id);
      if (!has && state.draft.evidenceIds.length >= 6) return state;
      return {
        ...state,
        draft: {
          ...state.draft,
          evidenceIds: has
            ? state.draft.evidenceIds.filter((e) => e !== action.id)
            : [...state.draft.evidenceIds, action.id],
        },
      };
    }

    case "SUBMIT_ACCUSATION": {
      const d = state.draft;
      if (!d.suspectId || !d.motiveId || !d.windowId || d.evidenceIds.length === 0) return state;
      return { ...state, result: computeResult(state), screen: "ending" };
    }

    case "REOPEN_CASE":
      return { ...state, result: null, screen: "accusation" };

    case "RESET":
      return { ...initialState, started: true, screen: "briefing" };

    default:
      return state;
  }
}

/** Defensive parse of whatever was in localStorage. */
export function sanitize(raw: unknown): GameState | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Partial<GameState>;
  if (r.version !== 1) return null;
  const strs = (v: unknown): string[] =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  const screens: ScreenId[] = [
    "intro", "briefing", "scene", "evidence", "suspects", "notebook", "accusation", "ending",
  ];
  const draft = { ...emptyDraft, ...(r.draft ?? {}) };
  draft.evidenceIds = strs(draft.evidenceIds);
  const state: GameState = {
    ...initialState,
    screen: screens.includes(r.screen as ScreenId) ? (r.screen as ScreenId) : "intro",
    resume: screens.includes(r.resume as ScreenId) && r.resume !== "intro" && r.resume !== "briefing" ? (r.resume as ScreenId) : "scene",
    started: Boolean(r.started),
    collected: strs(r.collected).filter((id) => evidenceById.has(id)),
    reviewed: strs(r.reviewed),
    examined: strs(r.examined),
    clues: strs(r.clues),
    asked: strs(r.asked),
    contradictions: strs(r.contradictions),
    notes: typeof r.notes === "string" ? r.notes : "",
    activeSuspect: story.suspects.some((s) => s.id === r.activeSuspect)
      ? (r.activeSuspect as SuspectId)
      : "eleanor",
    notebookTab: (["evidence", "suspects", "statements", "timeline", "notes"] as const).includes(
      r.notebookTab as NotebookTab,
    )
      ? (r.notebookTab as NotebookTab)
      : "evidence",
    draft,
    result: r.result && typeof r.result === "object" ? (r.result as AccusationResult) : null,
  };
  if (state.screen === "ending" && !state.result) state.screen = "accusation";
  return state;
}
