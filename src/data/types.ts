/** Typed interfaces for the CASE CLOSED story model. Story data never imports UI. */

export type SuspectId = "eleanor" | "whitlock" | "julian" | "margaret";
export type EvidenceId = string;
export type ClueId = string;
export type QuestionId = string;
export type ContradictionId = string;
export type ObjectId = string;

export type IconName =
  | "wine"
  | "pill"
  | "key"
  | "book"
  | "scroll"
  | "keyboard"
  | "ledger"
  | "pen"
  | "will"
  | "flame"
  | "gem"
  | "glasses"
  | "chit"
  | "window"
  | "body"
  | "door"
  | "chair";

export interface CaseFile {
  title: string;
  victim: {
    name: string;
    age: number;
    occupation: string;
    profile: string;
  };
  date: string;
  location: string;
  discovered: string;
  weather: string;
  summary: string[];
  knownFacts: string[];
}

export interface Suspect {
  id: SuspectId;
  name: string;
  age: number;
  role: string;
  relationship: string;
  /** Publicly known motive — what the police know before interviewing. */
  motive: string;
  publicStatement: string;
  alibi: string;
  /** Hidden truth, shown in the final reveal. */
  truth: string;
  initials: string;
  accent: string;
  look: "bun" | "short" | "bald" | "waves";
  tagline: string;
}

export type EvidenceWeight = "key" | "supporting" | "herring";

export interface Evidence {
  id: EvidenceId;
  name: string;
  icon: IconName;
  category: "Physical" | "Document" | "Testimony";
  shortDescription: string;
  description: string;
  relevance: string;
  /** Unlocked when the player marks the evidence as reviewed. */
  analysis: string;
  source: string;
  weight: EvidenceWeight;
  clues: ClueId[];
}

export interface Clue {
  id: ClueId;
  text: string;
}

export interface SceneObject {
  id: ObjectId;
  name: string;
  icon: IconName;
  /** Position of the hotspot on the scene, in percent. */
  x: number;
  y: number;
  teaser: string;
  inspection: string[];
  evidenceId?: EvidenceId;
  grantsClues?: ClueId[];
}

export interface Question {
  id: QuestionId;
  suspectId: SuspectId;
  prompt: string;
  answer: string;
  /** "ask" = open question, "present" = confront with evidence. */
  kind: "ask" | "present";
  requires?: { evidence?: EvidenceId[]; asked?: QuestionId[] };
  reveals?: {
    clues?: ClueId[];
    evidence?: EvidenceId[];
    contradiction?: ContradictionId;
  };
  /** Marked as an important statement in the notebook. */
  important?: boolean;
}

export interface Contradiction {
  id: ContradictionId;
  suspectId: SuspectId;
  title: string;
  claim: string;
  counter: string;
  explanation: string;
  /** Key contradictions point at the killer; others are red herrings. */
  isKey: boolean;
}

export interface TimelineEntry {
  id: string;
  time: string;
  title: string;
  detail: string;
  /** Entry is revealed once ANY of these clues is known. */
  requiresClue: ClueId[];
}

export interface ChoiceOption {
  id: string;
  label: string;
  correct: boolean;
}

export interface Solution {
  killer: SuspectId;
  keyEvidence: EvidenceId[];
  motiveOptions: ChoiceOption[];
  windowOptions: ChoiceOption[];
  /** Minimum number of key evidence items for a watertight case. */
  keyEvidenceNeeded: number;
  reconstruction: string[];
  redHerrings: { suspectId: SuspectId; text: string }[];
}

export interface Story {
  caseFile: CaseFile;
  suspects: Suspect[];
  evidence: Evidence[];
  clues: Clue[];
  sceneObjects: SceneObject[];
  questions: Question[];
  contradictions: Contradiction[];
  timeline: TimelineEntry[];
  solution: Solution;
}
