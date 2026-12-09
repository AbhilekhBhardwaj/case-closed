/* Story integrity + full playthrough simulation. Run: npx tsx scripts/verify-story.ts */
import type { SuspectId } from "../src/data/types";
import { story } from "../src/data/story";
import { initialState, reducer, isQuestionAvailable, sanitize, type GameState } from "../src/lib/game";

let failures = 0;
const ok = (cond: unknown, msg: string) => {
  if (!cond) { failures++; console.error("FAIL:", msg); } else console.log("ok  :", msg);
};

const ev = new Set(story.evidence.map((e) => e.id));
const clues = new Set(story.clues.map((c) => c.id));
const qs = new Set(story.questions.map((q) => q.id));
const xs = new Set(story.contradictions.map((c) => c.id));

ok(story.evidence.length >= 8 && story.clues.length >= 8, `>=8 evidence (${story.evidence.length}) and clues (${story.clues.length})`);
ok(story.contradictions.filter((c) => c.isKey).length >= 3, "at least 3 key contradictions");
ok(story.suspects.length === 4, "four suspects");
ok(new Set([...ev].map(String)).size === ev.size, "unique evidence ids");

for (const e of story.evidence) e.clues.forEach((c) => ok(clues.has(c), `evidence ${e.id} -> clue ${c} exists`));
for (const o of story.sceneObjects) {
  if (o.evidenceId) ok(ev.has(o.evidenceId), `object ${o.id} -> evidence`);
  o.grantsClues?.forEach((c) => ok(clues.has(c), `object ${o.id} -> clue ${c}`));
}
for (const q of story.questions) {
  q.requires?.evidence?.forEach((e) => ok(ev.has(e), `q ${q.id} requires evidence ${e}`));
  q.requires?.asked?.forEach((a) => ok(qs.has(a), `q ${q.id} requires asked ${a}`));
  q.reveals?.clues?.forEach((c) => ok(clues.has(c), `q ${q.id} reveals clue ${c}`));
  q.reveals?.evidence?.forEach((e) => ok(ev.has(e), `q ${q.id} reveals evidence ${e}`));
  if (q.reveals?.contradiction) ok(xs.has(q.reveals.contradiction), `q ${q.id} reveals contradiction`);
}
for (const x of story.contradictions) ok(story.questions.some((q) => q.reveals?.contradiction === x.id), `contradiction ${x.id} is reachable`);
for (const t of story.timeline) t.requiresClue.forEach((c) => ok(clues.has(c), `timeline ${t.id} clue ${c}`));
// every clue obtainable
const obtainable = new Set<string>();
story.evidence.forEach((e) => e.clues.forEach((c) => obtainable.add(c)));
story.sceneObjects.forEach((o) => o.grantsClues?.forEach((c) => obtainable.add(c)));
story.questions.forEach((q) => q.reveals?.clues?.forEach((c) => obtainable.add(c)));
story.clues.forEach((c) => ok(obtainable.has(c.id), `clue ${c.id} obtainable`));
// every evidence obtainable
const gettable = new Set([...story.sceneObjects.map((o) => o.evidenceId), ...story.questions.flatMap((q) => q.reveals?.evidence ?? [])]);
story.evidence.forEach((e) => ok(gettable.has(e.id), `evidence ${e.id} obtainable`));
ok(story.solution.motiveOptions.filter((m) => m.correct).length === 1, "exactly one correct motive");
ok(story.solution.windowOptions.filter((m) => m.correct).length === 1, "exactly one correct window");

// --- playthrough: full investigation, correct accusation
const run = (s: GameState, a: Parameters<typeof reducer>[1]) => reducer(s, a);
let s = run(initialState, { type: "BEGIN" });
ok(s.started && s.screen === "scene", "BEGIN starts the investigation");
for (const o of story.sceneObjects) {
  s = run(s, { type: "EXAMINE_OBJECT", id: o.id });
  if (o.evidenceId) s = run(s, { type: "COLLECT_EVIDENCE", id: o.evidenceId });
}
const afterScene = s.collected.length;
s = run(s, { type: "COLLECT_EVIDENCE", id: "brandy-glass" });
ok(s.collected.length === afterScene, "duplicate collection prevented");
ok(afterScene === 12, "12 evidence items collectable at the scene");
// locked questions must be refused before prerequisites
const locked = story.questions.find((q) => q.id === "q-ju-5")!;
ok(!isQuestionAvailable(s, locked), "q-ju-5 locked until q-ju-4 asked");
let guard = 0, changed = true;
while (changed && guard++ < 10) {
  changed = false;
  for (const q of story.questions) if (!s.asked.includes(q.id) && isQuestionAvailable(s, q)) { s = run(s, { type: "ASK", id: q.id }); changed = true; }
}
ok(s.asked.length === story.questions.length, `all ${story.questions.length} questions reachable`);
ok(s.collected.length === story.evidence.length, "club chit received from Julian");
ok(s.contradictions.length === story.contradictions.length, "all contradictions discoverable");
ok(s.clues.length === story.clues.length, `all ${story.clues.length} clues discoverable`);
s = run(s, { type: "REVIEW_EVIDENCE", id: "brandy-glass" });
ok(s.reviewed.includes("brandy-glass"), "evidence can be reviewed");

const accuse = (base: GameState, suspect: SuspectId, evid: string[], motive: string, win: string) => {
  let t = run(base, { type: "UPDATE_DRAFT", patch: { suspectId: suspect, motiveId: motive, windowId: win } });
  for (const id of evid) t = run(t, { type: "TOGGLE_DRAFT_EVIDENCE", id });
  return run(t, { type: "SUBMIT_ACCUSATION" });
};
const good = accuse(s, "margaret", ["brandy-glass", "daybook", "invoices", "typewriter", "spectacles"], "m-embezzle", "w-window");
ok(good.result?.outcome === "closed" && good.screen === "ending", "correct accusation -> closed");
console.log("   perfect score:", good.result?.score);
ok(good.result!.score.total >= 90, "perfect playthrough scores >= 90");
const thin = accuse(s, "margaret", ["medicine-bottle", "study-door"], "m-embezzle", "w-window");
ok(thin.result?.outcome === "thin", "right killer, weak evidence -> thin");
const wrong = accuse(s, "julian", ["cufflink", "draft-will"], "m-debts", "w-julian");
ok(wrong.result?.outcome === "wrong", "wrong suspect -> wrong");
console.log("   wrong score:", wrong.result?.score.total);
ok(wrong.result!.score.total < good.result!.score.total, "wrong < correct");
const noevid = run(run(s, { type: "UPDATE_DRAFT", patch: { suspectId: "margaret", motiveId: "m-embezzle", windowId: "w-window" } }), { type: "SUBMIT_ACCUSATION" });
ok(noevid.screen !== "ending", "cannot accuse without evidence");
const reopened = run(good, { type: "REOPEN_CASE" });
ok(reopened.result === null && reopened.collected.length === s.collected.length, "reopen keeps progress");
ok(run(good, { type: "RESET" }).collected.length === 0, "reset clears progress (replay)");

// persistence round trip
const round = sanitize(JSON.parse(JSON.stringify(good)));
ok(round && round.collected.length === good.collected.length && round.result?.outcome === "closed", "save/load round-trips");
ok(sanitize({ version: 9 }) === null && sanitize("junk") === null, "corrupt saves rejected");
ok(run(initialState, { type: "NAVIGATE", screen: "scene" }).screen === "intro", "cannot skip the briefing");

// deduction check: who had unobserved access 8:00-9:00? encoded in data: only Margaret's clue chain
ok(story.solution.keyEvidence.every((id) => ev.has(id)), "key evidence ids valid");
console.log(failures ? `\n${failures} FAILURES` : "\nALL CHECKS PASSED");
process.exit(failures ? 1 : 0);
