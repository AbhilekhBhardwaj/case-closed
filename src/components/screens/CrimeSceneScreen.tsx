"use client";

import { motion } from "framer-motion";
import { Check, Eye, NotebookPen, Package } from "lucide-react";
import { useState } from "react";
import { story } from "@/data/story";
import type { SceneObject } from "@/data/types";
import { getEvidence } from "@/lib/game";
import { dispatch, useGame } from "@/lib/store";
import { StudyIllustration } from "../scene/StudyIllustration";
import { EvidenceIcon } from "../ui/EvidenceIcon";
import { Modal } from "../ui/Modal";

export function CrimeSceneScreen() {
  const s = useGame();
  const [openId, setOpenId] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const open = story.sceneObjects.find((o) => o.id === openId) ?? null;

  const sceneEvidence = story.sceneObjects.filter((o) => o.evidenceId);
  const found = sceneEvidence.filter((o) => s.collected.includes(o.evidenceId!)).length;

  const inspect = (o: SceneObject) => {
    dispatch({ type: "EXAMINE_OBJECT", id: o.id });
    setOpenId(o.id);
  };

  const statusOf = (o: SceneObject) => {
    if (o.evidenceId) return s.collected.includes(o.evidenceId) ? "collected" : s.examined.includes(o.id) ? "seen" : "new";
    return s.examined.includes(o.id) ? "collected" : "new";
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-dim">Hale House · Saturday 15 November</p>
          <h1 className="gold-text font-display text-3xl sm:text-4xl">The Study</h1>
          <p className="mt-1 max-w-xl text-sm text-paper-dim">
            Nothing has been moved. Tap the glowing marks to inspect the room — collect what matters.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="panel flex items-center gap-3 rounded-full px-4 py-2 text-sm">
            <Package className="size-4 text-gold" />
            <span className="text-paper">
              <b className="text-gold-pale">{s.collected.length}</b> / {story.evidence.length} evidence
            </span>
          </div>
          <button
            onClick={() => dispatch({ type: "NAVIGATE", screen: "notebook" })}
            className="btn-ghost flex items-center gap-2 rounded-full px-4 py-2 text-sm"
          >
            <NotebookPen className="size-4" /> Notebook
          </button>
        </div>
      </div>

      {/* the scene */}
      <div className="scrollbar-thin overflow-x-auto rounded-xl border border-gold/20 bg-black shadow-2xl shadow-black">
        <div className="relative aspect-[5/3] min-w-[760px] overflow-hidden">
          <StudyIllustration />
          <div className="vignette pointer-events-none absolute inset-0" />
          {story.sceneObjects.map((o) => {
            const st = statusOf(o);
            return (
              <button
                key={o.id}
                onClick={() => inspect(o)}
                onMouseEnter={() => setHover(o.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(o.id)}
                onBlur={() => setHover(null)}
                aria-label={`Inspect ${o.name}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${o.x}%`, top: `${o.y}%` }}
              >
                <span className="relative flex size-9 items-center justify-center">
                  {st !== "collected" && (
                    <span className="pulse-ring absolute inset-0 rounded-full border border-gold" />
                  )}
                  <span
                    className={`relative flex size-7 items-center justify-center rounded-full border backdrop-blur-sm transition group-hover:scale-125 ${
                      st === "collected"
                        ? "border-gold-dim/60 bg-black/60 text-gold-dim"
                        : "border-gold bg-burgundy-deep/80 text-gold-pale shadow-[0_0_18px_rgba(201,169,106,0.6)]"
                    }`}
                  >
                    {st === "collected" ? <Check className="size-3.5" /> : <Eye className="size-3.5" />}
                  </span>
                </span>
                {hover === o.id && (
                  <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2.5 py-1 text-xs text-gold-pale ring-1 ring-gold/30">
                    {o.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-paper-dim sm:hidden">Swipe the scene sideways, or use the list below.</p>

      {/* list of points of interest — also the mobile-friendly way in */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl text-gold-pale">Points of interest</h2>
          <span className="text-xs text-paper-dim">
            {found} of {sceneEvidence.length} evidence items recovered from the room
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {story.sceneObjects.map((o, i) => {
            const st = statusOf(o);
            return (
              <motion.button
                key={o.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => inspect(o)}
                className="panel flex items-center gap-3 rounded-lg p-3 text-left transition hover:border-gold/50"
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border ${
                    st === "collected" ? "border-gold-dim/40 text-gold-dim" : "border-gold text-gold"
                  }`}
                >
                  <EvidenceIcon name={o.icon} className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-gold-pale">{o.name}</span>
                  <span className="block truncate text-xs text-paper-dim">{o.teaser}</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-gold-dim">
                  {st === "collected" ? (o.evidenceId ? "Collected" : "Seen") : st === "seen" ? "Examined" : "New"}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      <InspectionModal object={open} onClose={() => setOpenId(null)} />
    </div>
  );
}

function InspectionModal({ object, onClose }: { object: SceneObject | null; onClose: () => void }) {
  const s = useGame();
  const ev = object?.evidenceId ? getEvidence(object.evidenceId) : undefined;
  const collected = ev ? s.collected.includes(ev.id) : false;

  return (
    <Modal
      open={!!object}
      onClose={onClose}
      eyebrow={ev ? "Inspection · Possible evidence" : "Inspection"}
      title={object?.name ?? ""}
      footer={
        <>
          {ev && collected && (
            <>
              <span className="mr-auto flex items-center gap-2 text-sm text-gold">
                <Check className="size-4" /> Collected as evidence
              </span>
              <button
                onClick={() => {
                  onClose();
                  dispatch({ type: "NAVIGATE", screen: "evidence" });
                }}
                className="btn-ghost rounded-full px-5 py-2.5 text-xs uppercase tracking-widest"
              >
                Evidence room
              </button>
            </>
          )}
          {ev && !collected && (
            <button
              onClick={() => dispatch({ type: "COLLECT_EVIDENCE", id: ev.id })}
              className="btn-gold flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest"
            >
              <Package className="size-4" /> Collect evidence
            </button>
          )}
          <button
            onClick={onClose}
            className="btn-ghost rounded-full px-5 py-2.5 text-xs uppercase tracking-widest"
          >
            Back to scene
          </button>
        </>
      }
    >
      {object && (
        <div key={object.id}>
          <div className="mb-5 h-px overflow-hidden bg-gold/10">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-gold to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />
          </div>
          <div className="space-y-4 leading-relaxed text-paper/95">
            {object.inspection.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.35 }}
              >
                {p}
              </motion.p>
            ))}
          </div>
          {ev && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-6 rounded-lg border border-gold/20 bg-black/30 p-4"
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">Detail noted</p>
              <p className="mt-2 text-sm leading-relaxed text-paper">{ev.description}</p>
            </motion.div>
          )}
        </div>
      )}
    </Modal>
  );
}
