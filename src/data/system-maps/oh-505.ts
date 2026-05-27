import type { CocData } from "../../types/system-maps";

// Metrics: Stella P Child Only cohort (95 HH, FY2024)
// Program data: YHSI System Map Handout (OH-505 Dayton)
// HIC FY2023 youth beds: ES 24, RRH 27, TH 62, PSH 0
export const oh505: CocData = {
  id: "oh-505",
  name: "Dayton / Montgomery County CoC",
  description: `Dayton's youth homeless system is built largely around a single lead provider, Daybreak, which operates the full continuum from drop-in and emergency shelter through transitional housing and rapid rehousing. In FY2024–25, 106 unduplicated youth were served across outreach, shelter, and housing programs — including 24 parenting youth households with 37 minor children. The system has meaningful capacity at the transitional stage (45 dedicated TH beds between site-based and scattered-site programs) but no youth-dedicated permanent supportive housing, and the 26% system return rate signals instability in permanent housing exits. Community priorities focus on expanding the overall volume of YYA beds, securing more flexible funding, and building out data systems to track supportive services and aftercare outcomes.`,
  metrics: {
    daysHomeless: 8,
    exitRate: 62,
    returnRate: 26,
    avgDaysToReturn: 105,
  },
  stages: [
    {
      title: "Access",
      gap: "ok",
      programs: [
        { name: "Daybreak Drop-in" },
        { name: "CCMEP" },
        { name: "Bridges" },
        { name: "Lighthouse" },
        { name: "Crisis Hotline" },
        { name: "Dayton Children's Hospital" },
      ],
      note: "Front-porch & outreach",
    },
    {
      title: "Prevention",
      gap: "warn",
      programs: [
        { name: "Homefull" },
      ],
      note: "Diversion & prevention",
    },
    {
      title: "Crisis / Emergency",
      gap: "warn",
      programs: [
        { name: "Daybreak Youth Emergency Shelter", beds: "16 beds · 24 youth ES beds in HIC" },
      ],
      note: "0–6 months",
    },
    {
      title: "Transitional",
      gap: "warn",
      programs: [
        { name: "Daybreak Transitional Housing", beds: "12 units / 24 beds · site-based" },
        { name: "Daybreak Scattered Site TH", beds: "21 beds · 62 total youth TH beds in HIC" },
      ],
      note: "6 months–2 years · TH, host homes, scattered site",
    },
    {
      title: "Permanent Housing",
      gap: "warn",
      programs: [
        { name: "Daybreak RRH for Youth", beds: "27 youth RRH beds in HIC" },
        { name: "Daybreak YHDP RRH for Youth" },
        { name: "FYI / FUP / Bridges" },
      ],
      note: "RRH, FYI/FUP · no youth-dedicated PSH in HIC",
    },
  ],
  priorities: [
    "More YYA beds across the board",
    "More flexible funding (ODH)",
    "Increased outreach capacity",
    "Hotline coordination",
    "Data solutions & communication",
    "Follow-up & aftercare data",
  ],
};
