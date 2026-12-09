"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, FileSearch, HelpCircle, Lock, MessageCircle, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { story } from "@/data/story";
import type { Question } from "@/data/types";
import { getContradiction, getEvidence, getSuspect, isQuestionAvailable } from "@/lib/game";
import { dispatch, useGame } from "@/lib/store";
import { Portrait } from "../ui/Portrait";

export function InterrogationScreen() {
  const s = useGame();
  const suspect = getSuspect(s.activeSuspect);
  const qs = story.questions.filter((q) => q.suspectId === suspect.id);
  const available = qs.filter((q) => isQuestionAvailable(s, q));
  const lockedCount = qs.length - available.length;
  const askedOrder = s.asked.filter((id) => qs.some((q) => q.id === id));
  const orderedLog = askedOrder.map((id) => qs.find((q) => q.id === id)!).filter(Boolean);
  const unanswered = available.filter((q) => !s.asked.includes(q.id));
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [orderedLog.length, suspect.id]);

  return (
    <div>
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.4em] text-gold-dim">Ashcombe Police Station · Room 2</p>
        <h1 className="gold-text font-display text-3xl sm:text-4xl">Interrogation</h1>
      </div>

      {/* suspect selector */}
      <div className="scrollbar-thin -mx-4 mb-6 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
        {story.suspects.map((sp) => {
          const active = sp.id === suspect.id;
          const n = story.questions.filter((q) => q.suspectId === sp.id && s.asked.includes(q.id)).length;
          const x = story.contradictions.filter((c) => c.suspectId === sp.id && s.contradictions.includes(c.id)).length;
          return (
            <button
              key={sp.id}
              onClick={() => dispatch({ type: "SET_SUSPECT", id: sp.id })}
              aria-pressed={active}
              className={`panel flex min-w-[220px] items-center gap-3 rounded-lg p-3 text-left transition sm:min-w-0 ${
                active ? "!border-gold shadow-[0_0_30px_-8px_rgba(201,169,106,0.5)]" : "opacity-75 hover:opacity-100"
              }`}
            >
              <div className="shrink-0 overflow-hidden rounded-md ring-1 ring-gold/20">
                <Portrait suspect={sp} size={52} />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-gold-pale">{sp.name}</p>
                <p className="truncate text-xs text-paper-dim">{sp.role}</p>
                <p className="mt-1 text-[10px] uppercase tracking-widest text-gold-dim">
                  {n} asked{x > 0 && <span className="text-[#d98a9a]"> · {x} ⚠</span>}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* profile */}
        <aside className="panel h-fit rounded-xl p-5 lg:sticky lg:top-24">
          <div className="flex gap-4 lg:block">
            <div className="shrink-0 overflow-hidden rounded-lg ring-1 ring-gold/30 lg:mx-auto lg:w-fit">
              <Portrait suspect={suspect} size={120} className="lg:hidden" />
              <Portrait suspect={suspect} size={200} className="hidden lg:block" />
            </div>
            <div className="lg:mt-4 lg:text-center">
              <h2 className="font-display text-2xl text-gold-pale">{suspect.name}</h2>
              <p className="text-sm text-paper-dim">
                {suspect.age} · {suspect.relationship}
              </p>
              <p className="mt-1 font-display text-sm italic text-gold-dim">{suspect.tagline}</p>
            </div>
          </div>
          <dl className="mt-5 space-y-4 border-t border-gold/10 pt-4 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-gold-dim">Apparent motive</dt>
              <dd className="mt-1 text-paper/90">{suspect.motive}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-gold-dim">Public statement</dt>
              <dd className="mt-1 font-display italic text-paper">{suspect.publicStatement}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-gold-dim">Stated alibi</dt>
              <dd className="mt-1 text-paper/90">{suspect.alibi}</dd>
            </div>
          </dl>
        </aside>

        {/* dialogue */}
        <section className="flex min-w-0 flex-col gap-4">
          <div ref={logRef} className="panel scrollbar-thin max-h-[520px] min-h-[260px] space-y-5 overflow-y-auto rounded-xl p-5">
            {orderedLog.length === 0 && (
              <p className="py-10 text-center font-display italic text-paper-dim">
                {suspect.name} waits across the table, hands folded. Choose a question.
              </p>
            )}
            {orderedLog.map((q) => (
              <Exchange key={q.id} q={q} />
            ))}
          </div>

          <div className="panel rounded-xl p-5">
            <h3 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold-dim">
              <MessageCircle className="size-3.5" /> Your questions
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {available.map((q) => {
                const asked = s.asked.includes(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => dispatch({ type: "ASK", id: q.id })}
                    className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${
                      q.kind === "present"
                        ? "border-burgundy bg-burgundy-deep/40 hover:bg-burgundy/40"
                        : "border-gold/20 hover:border-gold/60 hover:bg-white/[0.03]"
                    } ${asked ? "opacity-55" : ""}`}
                  >
                    {q.kind === "present" ? (
                      <FileSearch className="mt-0.5 size-4 shrink-0 text-[#d98a9a]" />
                    ) : (
                      <HelpCircle className="mt-0.5 size-4 shrink-0 text-gold" />
                    )}
                    <span className="text-paper">{q.prompt}</span>
                  </button>
                );
              })}
            </div>
            {lockedCount > 0 && (
              <p className="mt-4 flex items-center gap-2 text-xs italic text-paper-dim">
                <Lock className="size-3.5" /> {lockedCount} more line{lockedCount > 1 ? "s" : ""} of questioning
                {lockedCount > 1 ? " need" : " needs"} evidence you have not yet found or an earlier answer.
              </p>
            )}
            {unanswered.length === 0 && lockedCount === 0 && (
              <p className="mt-4 text-xs italic text-paper-dim">You have nothing left to ask {suspect.name}.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function Exchange({ q }: { q: Question }) {
  const suspect = getSuspect(q.suspectId);
  const contradiction = q.reveals?.contradiction ? getContradiction(q.reveals.contradiction) : undefined;
  const handed = q.reveals?.evidence?.map((id) => getEvidence(id)).filter(Boolean);
  return (
    <AnimatePresence initial={false}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <div className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-burgundy/50 px-4 py-3 text-sm text-gold-pale">
          <p className="mb-1 text-[10px] uppercase tracking-widest text-gold-dim">
            {q.kind === "present" ? "You present" : "You ask"}
          </p>
          {q.prompt}
        </div>
        <div className="flex gap-3">
          <div className="hidden size-fit shrink-0 self-start overflow-hidden rounded-md ring-1 ring-gold/20 sm:block">
            <Portrait suspect={suspect} size={40} />
          </div>
          <div className="max-w-[90%] rounded-lg rounded-tl-sm border border-gold/15 bg-black/30 px-4 py-3">
            <p className="mb-1 flex items-center gap-2 text-[10px] uppercase tracking-widest text-gold-dim">
              {suspect.name}
              {q.important && <Star className="size-3 fill-gold text-gold" aria-label="Important statement" />}
            </p>
            <p className="font-display leading-relaxed text-paper">{q.answer}</p>
          </div>
        </div>
        {contradiction && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="rounded-lg border border-[#b5485f] bg-burgundy-deep/60 p-4"
          >
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#e08ca0]">
              <AlertTriangle className="size-4" /> Contradiction logged
            </p>
            <p className="font-display mt-2 text-lg text-gold-pale">{contradiction.title}</p>
            <p className="mt-2 text-sm text-paper/90">
              <span className="text-gold-dim">They said: </span>
              {contradiction.claim}
            </p>
            <p className="mt-1 text-sm text-paper/90">
              <span className="text-gold-dim">But: </span>
              {contradiction.counter}
            </p>
          </motion.div>
        )}
        {handed && handed.length > 0 && (
          <p className="text-center text-xs uppercase tracking-widest text-gold">
            ✦ Evidence received: {handed.map((e) => e!.name).join(", ")}
          </p>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
