"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  Clock,
  HelpCircle,
  Lightbulb,
  NotebookPen,
  Package,
  PenLine,
  Star,
  Users,
} from "lucide-react";
import { story } from "@/data/story";
import type { Evidence } from "@/data/types";
import type { NotebookTab } from "@/lib/game";
import { dispatch, useGame } from "@/lib/store";
import { EvidenceIcon } from "../ui/EvidenceIcon";
import { Portrait } from "../ui/Portrait";

const TABS: { id: NotebookTab; label: string; icon: typeof Package }[] = [
  { id: "evidence", label: "Evidence", icon: Package },
  { id: "suspects", label: "Suspects", icon: Users },
  { id: "statements", label: "Statements", icon: Star },
  { id: "timeline", label: "Timeline", icon: Clock },
  { id: "notes", label: "My notes", icon: PenLine },
];

export function NotebookScreen() {
  const s = useGame();
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-dim">Your private record</p>
          <h1 className="gold-text font-display flex items-center gap-3 text-3xl sm:text-4xl">
            <NotebookPen className="size-7 text-gold" /> Investigation Notebook
          </h1>
        </div>
        <div className="panel rounded-full px-4 py-2 text-sm text-paper">
          <b className="text-gold-pale">{s.clues.length}</b> / {story.clues.length} clues ·{" "}
          <b className="text-gold-pale">{s.contradictions.length}</b> / {story.contradictions.length} contradictions
        </div>
      </div>

      <div className="scrollbar-thin -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={s.notebookTab === t.id}
            onClick={() => dispatch({ type: "SET_TAB", tab: t.id })}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              s.notebookTab === t.id
                ? "border-gold bg-burgundy/60 text-gold-pale"
                : "border-gold/20 text-paper-dim hover:text-gold-pale"
            }`}
          >
            <t.icon className="size-4" />
            {t.label}
          </button>
        ))}
      </div>

      <motion.div key={s.notebookTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {s.notebookTab === "evidence" && <EvidenceTab />}
        {s.notebookTab === "suspects" && <SuspectsTab />}
        {s.notebookTab === "statements" && <StatementsTab />}
        {s.notebookTab === "timeline" && <TimelineTab />}
        {s.notebookTab === "notes" && <NotesTab />}
      </motion.div>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div className="panel rounded-xl p-8 text-center font-display italic text-paper-dim">{children}</div>
  );
}

function EvidenceTab() {
  const s = useGame();
  const items = story.evidence.filter((e) => s.collected.includes(e.id));
  const clues = story.clues.filter((c) => s.clues.includes(c.id));
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section>
        <h2 className="font-display mb-3 text-xl text-gold-pale">Collected evidence ({items.length})</h2>
        {items.length === 0 ? (
          <Empty>No evidence collected yet.</Empty>
        ) : (
          <ul className="space-y-3">
            {items.map((e: Evidence) => (
              <li key={e.id} className="panel flex gap-3 rounded-lg p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                  <EvidenceIcon name={e.icon} className="size-5" />
                </span>
                <div>
                  <p className="font-display text-gold-pale">{e.name}</p>
                  <p className="text-sm text-paper-dim">{e.shortDescription}</p>
                  <p className="mt-1 text-xs text-gold-dim">
                    {s.reviewed.includes(e.id) ? "Reviewed" : "Not yet reviewed"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <h2 className="font-display mb-3 flex items-center gap-2 text-xl text-gold-pale">
          <Lightbulb className="size-5 text-gold" /> Clues discovered ({clues.length})
        </h2>
        {clues.length === 0 ? (
          <Empty>Collect evidence and question suspects to uncover clues.</Empty>
        ) : (
          <ul className="space-y-2">
            {clues.map((c) => (
              <li key={c.id} className="panel rounded-lg border-l-2 !border-l-gold px-4 py-3 text-sm text-paper">
                {c.text}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function SuspectsTab() {
  const s = useGame();
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {story.suspects.map((sp) => {
        const xs = story.contradictions.filter((c) => c.suspectId === sp.id && s.contradictions.includes(c.id));
        const asked = story.questions.filter((q) => q.suspectId === sp.id && s.asked.includes(q.id)).length;
        return (
          <article key={sp.id} className="panel flex gap-4 rounded-xl p-5">
            <div className="h-fit shrink-0 overflow-hidden rounded-md ring-1 ring-gold/25">
              <Portrait suspect={sp} size={84} />
            </div>
            <div className="min-w-0 text-sm">
              <h3 className="font-display text-xl text-gold-pale">{sp.name}</h3>
              <p className="text-paper-dim">{sp.relationship}</p>
              <p className="mt-3 text-paper/90">
                <span className="text-gold-dim">Motive: </span>
                {sp.motive}
              </p>
              <p className="mt-2 text-paper/90">
                <span className="text-gold-dim">Alibi: </span>
                {sp.alibi}
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gold-dim">
                {asked} questions asked
              </p>
              {xs.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {xs.map((c) => (
                    <li key={c.id} className="flex gap-2 text-[#e8a0b0]">
                      <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                      <span>{c.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function StatementsTab() {
  const s = useGame();
  const contradictions = story.contradictions.filter((c) => s.contradictions.includes(c.id));
  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display mb-3 flex items-center gap-2 text-xl text-gold-pale">
          <AlertTriangle className="size-5 text-[#e08ca0]" /> Contradictions ({contradictions.length})
        </h2>
        {contradictions.length === 0 ? (
          <Empty>
            No contradictions yet. Present evidence to a suspect when their story does not fit the facts.
          </Empty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {contradictions.map((c) => (
              <article key={c.id} className="panel rounded-xl border-l-2 !border-l-[#b5485f] p-5 text-sm">
                <p className="text-[11px] uppercase tracking-widest text-gold-dim">
                  {story.suspects.find((x) => x.id === c.suspectId)!.name}
                </p>
                <h3 className="font-display mt-1 text-lg text-gold-pale">{c.title}</h3>
                <p className="mt-3 text-paper/90">
                  <span className="text-gold-dim">Claim: </span>
                  {c.claim}
                </p>
                <p className="mt-2 text-paper/90">
                  <span className="text-gold-dim">Evidence: </span>
                  {c.counter}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display mb-3 text-xl text-gold-pale">Statements</h2>
        {s.asked.length === 0 ? (
          <Empty>You have not questioned anyone yet.</Empty>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {story.suspects.map((sp) => {
              const qs = story.questions.filter((q) => q.suspectId === sp.id && s.asked.includes(q.id));
              if (!qs.length) return null;
              return (
                <div key={sp.id} className="panel rounded-xl p-5">
                  <h3 className="font-display text-lg text-gold-pale">{sp.name}</h3>
                  <ul className="mt-3 space-y-4">
                    {qs.map((q) => (
                      <li key={q.id} className="text-sm">
                        <p className="flex items-start gap-2 text-gold-dim">
                          {q.important ? (
                            <Star className="mt-0.5 size-3.5 shrink-0 fill-gold text-gold" />
                          ) : (
                            <HelpCircle className="mt-0.5 size-3.5 shrink-0" />
                          )}
                          {q.prompt}
                        </p>
                        <p className="mt-1 border-l border-gold/20 pl-3 font-display italic text-paper/90">
                          {q.answer}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function TimelineTab() {
  const s = useGame();
  const known = story.timeline.filter(
    (t) => t.requiresClue.length === 0 || t.requiresClue.some((c) => s.clues.includes(c)),
  );
  return (
    <div className="mx-auto max-w-3xl">
      <p className="mb-5 text-sm text-paper-dim">
        Friday 14 – Saturday 15 November 1947. {known.length} of {story.timeline.length} moments established. Gaps
        are where the case is still open.
      </p>
      <ol className="relative space-y-4 border-l border-gold/25 pl-6">
        {story.timeline.map((t) => {
          const revealed = known.includes(t);
          return (
            <li key={t.id} className="relative">
              <span
                className={`absolute -left-[31px] top-3 size-3 rounded-full border ${
                  revealed ? "border-gold bg-gold" : "border-gold/30 bg-ink"
                }`}
              />
              {revealed ? (
                <div className="panel rounded-lg p-4">
                  <p className="text-xs uppercase tracking-widest text-gold">{t.time}</p>
                  <h3 className="font-display text-lg text-gold-pale">{t.title}</h3>
                  <p className="mt-1 text-sm text-paper/90">{t.detail}</p>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-gold/15 p-4 text-sm italic text-paper-dim/70">
                  ??? — an unknown moment. Something here is still hidden.
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function NotesTab() {
  const s = useGame();
  return (
    <div className="mx-auto max-w-3xl">
      <label htmlFor="notes" className="mb-2 block text-sm text-paper-dim">
        Jot down theories, hunches and questions. Saved automatically.
      </label>
      <textarea
        id="notes"
        value={s.notes}
        onChange={(e) => dispatch({ type: "SET_NOTES", notes: e.target.value })}
        placeholder="Who could reach the glass? When? …"
        rows={14}
        className="panel w-full resize-y rounded-xl p-5 font-display text-lg leading-relaxed text-paper placeholder:text-paper-dim/50 focus:border-gold/60 focus:outline-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 31px, rgba(201,169,106,0.08) 32px)",
          lineHeight: "32px",
        }}
      />
      <p className="mt-2 text-right text-xs text-paper-dim">{s.notes.length} / 5000</p>
    </div>
  );
}
