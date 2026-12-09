"use client";

import { motion } from "framer-motion";
import { Check, Lock, Package } from "lucide-react";
import { useState } from "react";
import { story } from "@/data/story";
import type { Evidence } from "@/data/types";
import { dispatch, useGame } from "@/lib/store";
import { EvidenceIcon } from "../ui/EvidenceIcon";
import { Modal } from "../ui/Modal";

export function EvidenceRoomScreen() {
  const s = useGame();
  const [openId, setOpenId] = useState<string | null>(null);
  const collected = story.evidence.filter((e) => s.collected.includes(e.id));
  const open = collected.find((e) => e.id === openId) ?? null;
  const reviewedCount = collected.filter((e) => s.reviewed.includes(e.id)).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-dim">Ashcombe Police Station</p>
          <h1 className="gold-text font-display text-3xl sm:text-4xl">The Evidence Room</h1>
          <p className="mt-1 max-w-xl text-sm text-paper-dim">
            Inspect each item, then mark it as reviewed to unlock the analysis.
          </p>
        </div>
        <div className="panel rounded-full px-4 py-2 text-sm text-paper">
          <b className="text-gold-pale">{reviewedCount}</b> reviewed · <b className="text-gold-pale">{collected.length}</b>{" "}
          collected · {story.evidence.length - collected.length} unrecovered
        </div>
      </div>

      {collected.length === 0 ? (
        <div className="panel mx-auto mt-10 flex max-w-lg flex-col items-center rounded-xl p-10 text-center">
          <Package className="size-10 text-gold-dim" />
          <h2 className="font-display mt-4 text-2xl text-gold-pale">The shelves are empty</h2>
          <p className="mt-2 text-sm text-paper-dim">
            Nothing has been collected yet. Search the study and bring back what matters.
          </p>
          <button
            onClick={() => dispatch({ type: "NAVIGATE", screen: "scene" })}
            className="btn-gold mt-6 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest"
          >
            Return to the study
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collected.map((e, i) => {
            const reviewed = s.reviewed.includes(e.id);
            return (
              <motion.button
                key={e.id}
                layout
                initial={{ opacity: 0, y: 18, rotate: -0.6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setOpenId(e.id)}
                className="panel group relative flex flex-col rounded-lg p-5 text-left transition hover:border-gold/60"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-full border border-gold/40 bg-burgundy-deep/60 text-gold">
                    <EvidenceIcon name={e.icon} className="size-6" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-widest ${
                      reviewed ? "bg-gold/10 text-gold" : "bg-burgundy/70 text-gold-pale"
                    }`}
                  >
                    {reviewed ? "Reviewed" : "New"}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl text-gold-pale">{e.name}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-gold-dim">
                  {e.category} · {e.source}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-paper/90">{e.shortDescription}</p>
                <div className="mt-4 border-t border-gold/10 pt-3 text-xs text-paper-dim">
                  <span className="text-gold-dim">Relevance — </span>
                  {e.relevance}
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      <EvidenceModal evidence={open} onClose={() => setOpenId(null)} />
    </div>
  );
}

function EvidenceModal({ evidence, onClose }: { evidence: Evidence | null; onClose: () => void }) {
  const s = useGame();
  const reviewed = evidence ? s.reviewed.includes(evidence.id) : false;
  return (
    <Modal
      open={!!evidence}
      onClose={onClose}
      eyebrow={evidence ? `${evidence.category} · ${evidence.source}` : ""}
      title={evidence?.name ?? ""}
      footer={
        evidence && (
          <>
            {reviewed ? (
              <span className="mr-auto flex items-center gap-2 text-sm text-gold">
                <Check className="size-4" /> Marked as reviewed
              </span>
            ) : (
              <button
                onClick={() => dispatch({ type: "REVIEW_EVIDENCE", id: evidence.id })}
                className="btn-gold mr-auto flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest"
              >
                <Check className="size-4" /> Mark as reviewed
              </button>
            )}
            <button onClick={onClose} className="btn-ghost rounded-full px-5 py-2.5 text-xs uppercase tracking-widest">
              Close
            </button>
          </>
        )
      }
    >
      {evidence && (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-full border border-gold/40 bg-burgundy-deep/60 text-gold">
              <EvidenceIcon name={evidence.icon} className="size-7" />
            </span>
            <p className="font-display italic text-paper-dim">{evidence.shortDescription}</p>
          </div>
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">Description</h3>
            <p className="mt-2 leading-relaxed text-paper">{evidence.description}</p>
          </section>
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">Relevance</h3>
            <p className="mt-2 text-paper">{evidence.relevance}</p>
          </section>
          <section className="rounded-lg border border-gold/20 bg-black/30 p-4">
            <h3 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold-dim">
              {!reviewed && <Lock className="size-3" />} Analysis
            </h3>
            {reviewed ? (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 leading-relaxed text-paper">
                {evidence.analysis}
              </motion.p>
            ) : (
              <p className="mt-2 text-sm italic text-paper-dim">Mark this item as reviewed to unlock the analysis.</p>
            )}
          </section>
        </div>
      )}
    </Modal>
  );
}
