import type { CocData } from "../../types/system-maps";

// Metrics: Stella P AC Parenting Youth (18 HH, FY2024)
// Program data: YHSI System Map Handout (OH-501 Toledo)
export const oh501: CocData = {
  id: "oh-501",
  name: "Toledo / Lucas County CoC",
  description: `Toledo's youth homeless system serves approximately 145 young adult households (ages 18–24) annually through HMIS-participating programs, plus a small number of unaccompanied youth ages 14–17 — though the community acknowledges this is an undercount, as only one dedicated youth-serving project currently enters data. The system's front-porch layer is its strongest asset, with multiple outreach, drop-in, and navigation touchpoints. The critical gap is on the back end: just 18 crisis shelter beds serve youth ages 12–17, and there is no youth-dedicated permanent supportive housing. Community priorities center on expanding both ends of the continuum — more crisis beds and a PSH pathway — with youth exiting child welfare and juvenile justice named as key focus populations.`,
  metrics: {
    daysHomeless: 55,
    exitRate: 56,
    returnRate: 0,
    avgDaysToReturn: 0,
  },
  stages: [
    {
      title: "Access",
      gap: "ok",
      programs: [
        { name: "Zepf Center", note:"does thing", url:"https://sepf.com" },
        { name: "Safety Net Outreach" },
        { name: "CCMEP" },
        { name: "211" },
        { name: "Our Voices Matter" },
      ],
      note: "Front-porch & outreach",
    },
    {
      title: "Prevention",
      gap: "warn",
      programs: [
        { name: "FCFC" },
        { name: "Ohio REACH Emergency Fund" },
        { name: "$ + Support" },
      ],
      note: "Diversion & prevention",
    },
    {
      title: "Crisis / Emergency",
      gap: "warn",
      programs: [
        { name: "Zepf Safety Net", beds: "18 beds · ages 12–17" },
      ],
      note: "0–6 months",
    },
    {
      title: "Transitional",
      gap: "crit",
      programs: [
        { name: "Parks Apartments", beds: "18–24 · new" },
      ],
      note: "6 months–2 years",
    },
    {
      title: "Permanent Housing",
      gap: "crit",
      programs: [
        { name: "Beach House / LHF RRH", beds: "4 beds" },
        { name: "Housing Now for Families" },
        { name: "FYI / FUP / Bridges" },
      ],
      note: "RRH, PSH, FYI/FUP · no youth-dedicated PSH",
    },
  ],
  priorities: [
    "More youth-dedicated ES",
    "Youth PSH expansion",
    "Youth navigators",
    "Central database",
    "Transportation assistance",
    "Lucas County YAB",
  ],
};
