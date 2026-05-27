export type CapacityStatus = "ok" | "warn" | "crit";

export type Program = {
  name: string;
  beds?: string;
  url?: string;
  note?: string;
};

export type Area = "Access" | "Prevention / Diversion" | "Crisis / Emergency" | "Transitional" | "Permanent Housing";

export type Stage = {
  title: string;
  gap: CapacityStatus;
  programs: Program[];
  note: string;
};

export type CocData = {
  id: string;
  name: string;
  description: string;
  metrics: {
    daysHomeless: number;
    exitRate: number;
    returnRate: number;
    avgDaysToReturn: number;
  };
  stages: Stage[];
  priorities: {
    area: Area;
    title?: string;
    goal?: string;
    details?: string;
  };
  sankey?: SankeyData; // optional — renders fallback if absent
};

// --- Sankey-specific types ---

export type SankeyLink = {
  source: number; // node index 0–7 (see sankey-layout.ts NODE_NAMES)
  target: number;
  value: number;  // household flow volume
};

export type SankeyAnnotation = {
  avgDays?:  string; // e.g. "avg 52 days" — shown above program bars
  providers?: string; // e.g. "7 providers" — shown below program bars
  capacity?:  string; // e.g. "57 total units" — shown below providers
};

export type SankeyData = {
  // Total HH in system for this CoC/cohort — used to compute outcome percentages.
  totalHH: number;
  links: SankeyLink[];
  // Keyed by node index (0–7). Only program nodes (1–4) are annotated.
  annotations?: Partial<Record<number, SankeyAnnotation>>;
};