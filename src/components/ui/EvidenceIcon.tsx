import {
  BookOpen,
  DoorClosed,
  Flame,
  Gem,
  Glasses,
  KeyRound,
  Keyboard,
  Armchair,
  PenLine,
  Pill,
  Receipt,
  ScrollText,
  FileSignature,
  FileSpreadsheet,
  Wine,
  PanelTop,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/types";

const MAP: Record<IconName, LucideIcon> = {
  wine: Wine,
  pill: Pill,
  key: KeyRound,
  book: BookOpen,
  scroll: ScrollText,
  keyboard: Keyboard,
  ledger: FileSpreadsheet,
  pen: PenLine,
  will: FileSignature,
  flame: Flame,
  gem: Gem,
  glasses: Glasses,
  chit: Receipt,
  window: PanelTop,
  body: Armchair,
  door: DoorClosed,
  chair: Armchair,
};

export function EvidenceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = MAP[name];
  return <Icon className={className} aria-hidden />;
}
