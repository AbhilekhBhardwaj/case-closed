"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            aria-label="Close"
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="panel relative flex max-h-[92dvh] w-full max-w-2xl flex-col rounded-t-2xl sm:rounded-xl"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-gold/15 px-5 py-4 sm:px-7">
              <div>
                {eyebrow && (
                  <p className="text-[11px] uppercase tracking-[0.3em] text-gold-dim">{eyebrow}</p>
                )}
                <h2 className="font-display text-2xl text-gold-pale">{title}</h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-paper-dim transition hover:bg-white/5 hover:text-gold-pale"
                aria-label="Close dialog"
              >
                <X className="size-5" />
              </button>
            </header>
            <div className="scrollbar-thin overflow-y-auto px-5 py-5 sm:px-7">{children}</div>
            {footer && (
              <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-gold/15 px-5 py-4 sm:px-7">
                {footer}
              </footer>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
