import type { AccordionRow } from "@/shared/lib/accordionRow";
import type { RichText } from "@/shared/lib/richText";

export interface CareerStat {
  value: string;
  label: string;
}

export interface CareerFeature {
  title: string;
  body: RichText;
  statsTitle?: string;
  stats?: readonly CareerStat[];
  rows: readonly AccordionRow[];
}

export interface CareerEntry {
  id: string;
  organization: string;
  role: string;
  employer: string;
  period: string;
  features: readonly CareerFeature[];
}
