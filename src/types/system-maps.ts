export type CapacityStatus = "ok" | "warn" | "crit";

export type Program = {
  name: string;
  beds?: string;
  url?: string;
  note?: string;
};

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
  priorities: string[];
};