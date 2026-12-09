"use client";

import { motion } from "framer-motion";
import { ChevronDown, Lightbulb, RotateCcw, Undo2 } from "lucide-react";
import { story } from "@/data/story";
import { getSuspect, type Outcome } from "@/lib/game";
import { dispatch, useGame } from "@/lib/store";
import { Portrait } from "../ui/Portrait";

function sequence(outcome: Outcome, accusedName: string): { lines: string[]; title: string; sub: string } {
  switch (outcome) {
    case "closed":
      return {
        lines: [
          "Monday morning. Ashcombe Police Station. Fog still on the estuary.",
          "Margaret Voss sits across the table, hands folded, her spectacles in her lap.",
          "You lay it out: the clean glass, Mrs Pruitt's day-book, a typewriter with a crooked 'e'.",
          "For a long time she says nothing. Then: “He would have given me to a magistrate over a column of figures.”",
          "The door was never locked against her. It never needed to be.",
        ],
        title: "CASE CLOSED",
        sub: "Margaret Voss is charged with the murder of Richard Hale.",
      };
    case "thin":
      return {
        lines: [
          "Monday morning. Ashcombe Police Station.",
          "You name Margaret Voss, and she does not even blink.",
          "Her solicitor arrives within the hour. He takes your case apart piece by piece.",
          "You were right about the woman. You were not right enough about the proof.",
        ],
        title: "RIGHT NAME, THIN CASE",
        sub: "Margaret Voss is released pending further inquiry. The magistrate is unconvinced.",
      };
    default:
      return {
        lines: [
          `Monday morning. ${accusedName} is led from Ravenswood in front of the neighbours.`,
          "By Tuesday the alibi holds, the shame is public, and the truth is quieter than any scandal.",
          "In Ashcombe, a woman packs a small case and catches the 5:45.",
          "Her spectacles are still on a shelf in the study.",
        ],
        title: "WRONG ACCUSATION",
        sub: `${accusedName} did not kill Richard Hale. The killer is walking free.`,
      };
  }
}

export function EndingScreen() {
  const s = useGame();
  const r = s.result;
  if (!r) return null;
  const accused = getSuspect(r.draft.suspectId!);
  const killer = getSuspect(story.solution.killer);
  const { lines, title, sub } = sequence(r.outcome, accused.name);
  const good = r.outcome === "closed";
  const base = 0.8;
  const step = 2.4;
  const titleAt = base + lines.length * step + 0.6;

  const bars = [
    ["Correct killer", r.score.killer, 35],
    ["Supporting evidence", r.score.evidence, 25],
    ["Motive", r.score.motive, 10],
    ["Window of opportunity", r.score.window, 10],
    ["Thoroughness", r.score.thoroughness, 20],
  ] as const;

  const foundClues = story.clues.filter((c) => s.clues.includes(c.id));

  return (
    <div className="relative bg-ink">
      {/* cinematic hero */}
      <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
        <div
          className="absolute inset-0"
          style={{
            background: good
              ? "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(201,169,106,0.14), transparent 70%)"
              : "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(107,29,46,0.4), transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-[9vh] bg-black" />
        <div className="absolute inset-x-0 bottom-0 h-[9vh] bg-black" />
        <div className="vignette pointer-events-none absolute inset-0" />

        <div className="relative z-10 flex max-w-2xl flex-col items-center gap-5">
          {lines.map((l, i) => (
            <motion.p
              key={i}
              className="font-display text-lg italic leading-relaxed text-paper sm:text-xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0, 1, 1, i === lines.length - 1 ? 1 : 0.45], y: 0 }}
              transition={{ delay: base + i * step, duration: 1.6, times: [0, 0.3, 0.8, 1] }}
            >
              {l}
            </motion.p>
          ))}
          <motion.h1
            className={`font-display mt-6 text-4xl font-semibold sm:text-7xl ${good ? "gold-text" : "text-[#d98a9a]"}`}
            initial={{ opacity: 0, letterSpacing: "0.4em", filter: "blur(10px)" }}
            animate={{ opacity: 1, letterSpacing: "0.1em", filter: "blur(0px)" }}
            transition={{ delay: titleAt, duration: 1.8 }}
          >
            {title}
          </motion.h1>
          <motion.p
            className="max-w-md text-paper-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: titleAt + 1, duration: 1 }}
          >
            {sub}
          </motion.p>
          <motion.a
            href="#report"
            className="mt-8 flex flex-col items-center gap-1 text-xs uppercase tracking-[0.4em] text-gold-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: titleAt + 1.8 }}
          >
            Case report
            <ChevronDown className="size-5 animate-bounce" />
          </motion.a>
        </div>
      </section>

      {/* report */}
      <section id="report" className="relative mx-auto max-w-5xl space-y-8 px-5 pb-20 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="panel rounded-xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold-dim">Investigation score</p>
              <p className="gold-text font-display text-7xl leading-none">
                {r.score.total}
                <span className="text-2xl text-gold-dim"> / 100</span>
              </p>
              <p className="font-display mt-2 text-2xl text-gold-pale">{r.rank}</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-paper-dim">
              <div className="text-center">
                <div className="overflow-hidden rounded-md ring-1 ring-gold/30">
                  <Portrait suspect={accused} size={72} />
                </div>
                <p className="mt-1 text-[10px] uppercase tracking-widest">Accused</p>
              </div>
              <div className="text-center">
                <div className="overflow-hidden rounded-md ring-1 ring-gold/30">
                  <Portrait suspect={killer} size={72} />
                </div>
                <p className="mt-1 text-[10px] uppercase tracking-widest">The killer</p>
              </div>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {bars.map(([label, val, max]) => (
              <div key={label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-paper">{label}</span>
                  <span className="text-gold-pale">
                    {val} / {max}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-gold-dim to-gold"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(val / max) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-sm">
            <Stat n={`${r.cluesFound}/${story.clues.length}`} label="Clues found" />
            <Stat n={`${r.contradictionsFound}/${story.contradictions.length}`} label="Contradictions" />
            <Stat n={`${r.score.keyEvidenceCited}/${story.solution.keyEvidence.length}`} label="Key evidence cited" />
          </div>
          {r.outcome !== "closed" && (
            <p className="mt-6 rounded-lg border border-gold/15 bg-black/30 p-4 text-sm text-paper/90">
              {r.outcome === "wrong"
                ? "The poison was never in your suspect's reach. Look again at who could touch the glass after it was washed."
                : `A watertight case needs at least ${story.solution.keyEvidenceNeeded} key pieces of evidence, the correct motive, and no more than one misleading exhibit. You cited ${r.score.keyEvidenceCited} key and ${r.score.wrongEvidenceCited} misleading.`}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="panel rounded-xl p-6 sm:p-8"
        >
          <h2 className="font-display text-2xl text-gold-pale">What really happened</h2>
          <ol className="mt-5 space-y-4">
            {story.solution.reconstruction.map((p, i) => (
              <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-paper/90">
                <span className="font-display text-xl text-gold-dim">{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
          <h3 className="font-display mt-8 text-lg text-gold-pale">The red herrings</h3>
          <ul className="mt-3 space-y-3 text-sm text-paper/90">
            {story.solution.redHerrings.map((h) => (
              <li key={h.suspectId} className="border-l-2 border-gold/30 pl-4">
                <b className="text-gold-pale">{getSuspect(h.suspectId).name}.</b> {h.text}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="panel rounded-xl p-6 sm:p-8"
        >
          <h2 className="font-display flex items-center gap-2 text-2xl text-gold-pale">
            <Lightbulb className="size-5 text-gold" /> Clues you discovered ({foundClues.length}/{story.clues.length})
          </h2>
          <ul className="mt-4 grid gap-2 text-sm text-paper/90 md:grid-cols-2">
            {foundClues.map((c) => (
              <li key={c.id} className="rounded border-l-2 border-gold/40 bg-black/20 px-3 py-2">
                {c.text}
              </li>
            ))}
          </ul>
          {foundClues.length < story.clues.length && (
            <p className="mt-4 text-xs italic text-paper-dim">
              {story.clues.length - foundClues.length} clues remain undiscovered. Replay to find them.
            </p>
          )}
        </motion.div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => dispatch({ type: "RESET" })}
            className="btn-gold flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em]"
          >
            <RotateCcw className="size-4" /> Play again
          </button>
          <button
            onClick={() => dispatch({ type: "REOPEN_CASE" })}
            className="btn-ghost flex items-center gap-3 rounded-full px-8 py-4 text-sm uppercase tracking-[0.2em]"
          >
            <Undo2 className="size-4" /> Reopen this investigation
          </button>
        </div>
      </section>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="rounded-lg border border-gold/15 bg-black/30 p-3">
      <p className="font-display text-2xl text-gold-pale">{n}</p>
      <p className="text-[10px] uppercase tracking-widest text-paper-dim">{label}</p>
    </div>
  );
}
