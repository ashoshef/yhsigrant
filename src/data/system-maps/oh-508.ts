import type { CocData } from "../../types/system-maps";

// Metrics: Stella P Child Only shows 0 HH served; no usable youth-specific metrics.
// Using HUD CoC Dashboard FY2023 all-HH aggregate as rough proxy only.
// Program data: YHSI System Map Handout (OH-508 Canton)
// HIC FY2023: no youth-dedicated beds reported in any category
export const oh508: CocData = {
  id: "oh-508",
  name: "Canton / Stark County CoC",
  description: `Stark County has one of the most well-developed access layers in the YHSI cohort — a broad network of outreach points, drop-in services, hotlines, and school-based connections — but the programs that follow that front door are severely limited. In FY2024, 106 youth households were served in shelter and housing programs, including 40 parenting youth households and 72 unaccompanied youth households. Critically, 74% of adult youth assessed reported a disability, and nearly half scored for permanent supportive housing need at CE assessment — but no youth-dedicated PSH exists in the county. Hannah's House is the only confirmed youth crisis option, Coleman Health Services carries both the transitional and long-term load with just 8 beds, and no youth-dedicated RRH is available. The gap between the system's strong front door and its thin housing infrastructure is the defining planning challenge for Canton.`,
  metrics: {
    daysHomeless: 0,   // TODO: no youth-specific Stella P data available
    exitRate: 0,       // TODO: no youth-specific Stella P data available
    returnRate: 0,     // TODO: no youth-specific Stella P data available
    avgDaysToReturn: 0,
  },
  stages: [
    {
      title: "Access",
      gap: "ok",
      programs: [
        { name: "Stark County ESC" },
        { name: "CCMEP" },
        { name: "Hannah's House" },
        { name: "Chasing Hope House" },
        { name: "Make-A-Way Drop-in" },
        { name: "Project Rebuild" },
        { name: "Stark County Housing Authority" },
        { name: "Bridges" },
        { name: "Stark State / KSU Outreach & Engagement" },
        { name: "Queer in Canton" },
        { name: "Altman Hospital / Shipley Office" },
        { name: "Stark Help Central / Homeless Hotline" },
        { name: "NAMI" },
      ],
      note: "Front-porch & outreach · strongest layer in system",
    },
    {
      title: "Prevention",
      gap: "warn",
      programs: [
        { name: "Homeless Hotline" },
        { name: "Ohio REACH Emergency Fund for Students" },
        { name: "Bridges" },
        { name: "Chasing Hope House" },
      ],
      note: "Diversion & prevention",
    },
    {
      title: "Crisis / Emergency",
      gap: "crit",
      programs: [
        { name: "Hannah's House", beds: "only confirmed youth crisis option · 0 youth ES beds in HIC" },
      ],
      note: "0–6 months · no youth-dedicated emergency shelter",
    },
    {
      title: "Transitional",
      gap: "crit",
      programs: [
        { name: "Coleman Health Services", beds: "8 beds · serves both TH and long-term · 0 dedicated TH beds in HIC" },
      ],
      note: "6 months–2 years · Coleman is the sole medium-term resource",
    },
    {
      title: "Permanent Housing",
      gap: "crit",
      programs: [
        { name: "Family Unification Program (FUP)" },
        { name: "Bridges" },
        { name: "Coleman Health Services", beds: "shared with TH · 0 PSH · 0 dedicated RRH in HIC" },
      ],
      note: "No PSH · no youth-dedicated RRH · FUP only permanent pathway",
    },
  ],
  priorities: [
    "Youth-dedicated emergency shelter (critical)",
    "Youth-specific PSH",
    "Youth-dedicated RRH",
    "Youth-focused LGBTQ+ provider",
    "Youth-dedicated drop-in center",
    "Flexible financial assistance",
    "Programs for pregnant/parenting youth",
    "Youth-focused immigrant supports",
  ],
};
