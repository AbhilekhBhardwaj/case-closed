"use client";

import { motion } from "framer-motion";
import { Check, Gavel } from "lucide-react";
import { useState } from "react";
import { story } from "@/data/story";
import { dispatch, useGame } from "@/lib/store";
import { EvidenceIcon } from "../ui/EvidenceIcon";
import { Modal } from "../ui/Modal";
import { Portrait } from "../ui/Portrait";

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="panel rounded-xl p-5 sm:p-7">
      <div className="mb-4 flex items-start gap-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold font-display text-gold">
          {n}
        </span>
        <div>
          <h2 className="font-display text-xl text-gold-pale sm:text-2xl">{title}</h2>
          {hint && <p className="text-sm text-paper-dim">{hint}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export function AccusationScreen() {
  const s = useGame();
  const d = s.draft;
  const [confirm, setConfirm] = useState(false);
  const collected = story.evidence.filter((e) => s.collected.includes(e.id));
  const ready = !!d.suspectId && d.evidenceIds.length > 0 && !!d.motiveId && !!d.windowId;
  const suspect = story.suspects.find((x) => x.id === d.suspectId);

  const missing = [
    !d.suspectId && "a suspect",
    d.evidenceIds.length === 0 && "supporting evidence",
    !d.windowId && "the window of opportunity",
    !d.motiveId && "a motive",
  ].filter(Boolean) as string[];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.4em] text-gold-dim">The final reckoning</p>
        <h1 className="gold-text font-display text-3xl sm:text-4xl">The Accusation</h1>
        <p className="mt-1 text-sm text-paper-dim">
          Name the killer and prove it. Be careful — citing misleading evidence weakens your case, and you can only
          accuse once the case is built.
        </p>
      </div>

      <div className="space-y-6">
        <Step n={1} title="Who killed Richard Hale?">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {story.suspects.map((sp) => {
              const sel = d.suspectId === sp.id;
              return (
                <button
                  key={sp.id}
                  onClick={() => dispatch({ type: "UPDATE_DRAFT", patch: { suspectId: sp.id } })}
                  aria-pressed={sel}
                  className={`relative overflow-hidden rounded-lg border text-center transition ${
                    sel
                      ? "border-gold shadow-[0_0_30px_-6px_rgba(201,169,106,0.6)]"
                      : "border-gold/15 opacity-80 hover:opacity-100"
                  }`}
                >
                  <Portrait suspect={sp} size={160} className="h-auto w-full" />
                  <div className="bg-black/70 px-2 py-2">
                    <p className="font-display text-sm text-gold-pale">{sp.name}</p>
                    <p className="text-[10px] uppercase tracking-widest text-paper-dim">{sp.role}</p>
                  </div>
                  {sel && (
                    <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-gold text-ink">
                      <Check className="size-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Step>

        <Step n={2} title="What proves it?" hint={`Select up to 6 items of evidence. (${d.evidenceIds.length}/6)`}>
          {collected.length === 0 ? (
            <p className="text-sm italic text-paper-dim">
              You have no evidence.{" "}
              <button className="text-gold underline" onClick={() => dispatch({ type: "NAVIGATE", screen: "scene" })}>
                Search the study first.
              </button>
            </p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {collected.map((e) => {
                const sel = d.evidenceIds.includes(e.id);
                return (
                  <button
                    key={e.id}
                    onClick={() => dispatch({ type: "TOGGLE_DRAFT_EVIDENCE", id: e.id })}
                    aria-pressed={sel}
                    className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${
                      sel ? "border-gold bg-burgundy/40" : "border-gold/15 hover:border-gold/50"
                    }`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                      <EvidenceIcon name={e.icon} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-gold-pale">{e.name}</span>
                      <span className="block truncate text-xs text-paper-dim">{e.shortDescription}</span>
                    </span>
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center rounded border ${
                        sel ? "border-gold bg-gold text-ink" : "border-gold/30"
                      }`}
                    >
                      {sel && <Check className="size-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </Step>

        <Step n={3} title="When was the poison placed?" hint="The window in which the killer reached the glass.">
          <Radio
            name="window"
            options={story.solution.windowOptions}
            value={d.windowId}
            onChange={(id) => dispatch({ type: "UPDATE_DRAFT", patch: { windowId: id } })}
          />
        </Step>

        <Step n={4} title="Why did they do it?" hint="State the motive.">
          <Radio
            name="motive"
            options={story.solution.motiveOptions}
            value={d.motiveId}
            onChange={(id) => dispatch({ type: "UPDATE_DRAFT", patch: { motiveId: id } })}
          />
          <label htmlFor="theory" className="mt-5 block text-xs uppercase tracking-[0.25em] text-gold-dim">
            In your own words (optional)
          </label>
          <textarea
            id="theory"
            rows={3}
            value={d.theory}
            onChange={(e) => dispatch({ type: "UPDATE_DRAFT", patch: { theory: e.target.value.slice(0, 600) } })}
            placeholder="Explain how it happened…"
            className="mt-2 w-full rounded-lg border border-gold/20 bg-black/40 p-3 text-sm text-paper placeholder:text-paper-dim/50 focus:border-gold/60 focus:outline-none"
          />
        </Step>

        <div className="flex flex-col items-center gap-3 pb-4">
          <button
            disabled={!ready}
            onClick={() => setConfirm(true)}
            className="btn-gold flex items-center gap-3 rounded-full px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em]"
          >
            <Gavel className="size-5" /> Submit accusation
          </button>
          {!ready && (
            <p className="text-xs text-paper-dim">Still needed: {missing.join(", ")}.</p>
          )}
        </div>
      </div>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        eyebrow="Are you certain?"
        title={suspect ? `Accuse ${suspect.name}?` : "Accuse?"}
        footer={
          <>
            <button onClick={() => setConfirm(false)} className="btn-ghost rounded-full px-5 py-2.5 text-xs uppercase tracking-widest">
              Not yet
            </button>
            <button
              onClick={() => {
                setConfirm(false);
                dispatch({ type: "SUBMIT_ACCUSATION" });
              }}
              className="btn-gold rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest"
            >
              Make the arrest
            </button>
          </>
        }
      >
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="leading-relaxed text-paper">
          Once you name {suspect?.name}, the case goes to the magistrate. You cited {d.evidenceIds.length} piece
          {d.evidenceIds.length === 1 ? "" : "s"} of evidence. You can reopen the case afterwards, but the verdict
          will be on record.
        </motion.p>
      </Modal>
    </div>
  );
}

function Radio({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { id: string; label: string }[];
  value: string | null;
  onChange: (id: string) => void;
}) {
  return (
    <div role="radiogroup" className="space-y-2">
      {options.map((o) => {
        const sel = value === o.id;
        return (
          <button
            key={o.id}
            role="radio"
            aria-checked={sel}
            name={name}
            onClick={() => onChange(o.id)}
            className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition ${
              sel ? "border-gold bg-burgundy/40 text-gold-pale" : "border-gold/15 text-paper hover:border-gold/50"
            }`}
          >
            <span
              className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border ${
                sel ? "border-gold" : "border-gold/40"
              }`}
            >
              {sel && <span className="size-2 rounded-full bg-gold" />}
            </span>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
