import type { CocData } from "../../types/system-maps";

// Metrics: Stella P data for youth-specific cut not confirmed in project files.
// Program data: YHSI System Map Handout (OH-506 Akron) + CE Workflow doc
// HIC FY2023 youth beds: ES 13, TH site-based 10, TH scattered 8, RRH 36, PSH 12
export const oh506: CocData = {
  id: "oh-506",
  name: "Akron / Summit County CoC",
  description: `Akron's youth system is one of the most developed in the YHSI cohort in terms of provider diversity, with a dedicated Youth Navigator position, a youth-specific CE hotline option, and a network of YHDP-funded partners spanning emergency, transitional, and rapid rehousing. The 2023 Point-in-Time Count identified 103 unsheltered and sheltered unaccompanied youth and 41 parenting youth — among the highest counts in Ohio. Despite that capacity, the ES waitlist consistently exceeds available beds, and there is no all-gender or LGBTQ-specific transitional housing option. The permanent housing layer is the system's strongest, anchored by 12 dedicated PSH units at Spicer Terrace and 36 RRH units across YHDP partners — but community priorities make clear that the crisis and transitional stages need significant expansion to match the demonstrated level of need.`,
  metrics: {
    daysHomeless: 0,   // TODO: confirm from youth-specific Stella P cut
    exitRate: 0,       // TODO: confirm from youth-specific Stella P cut
    returnRate: 0,     // TODO: confirm from youth-specific Stella P cut
    avgDaysToReturn: 0,
  },
  stages: [
    {
      title: "Access",
      gap: "ok",
      programs: [
        { name: "Summit CoC Youth Navigator", beds: "1 FTE" },
        { name: "Shelter Care SOS Street Drop-in" },
        { name: "CE Hotline (18–24 option)" },
        { name: "Bridges" },
        { name: "211" },
      ],
      note: "Front-porch & outreach",
    },
    {
      title: "Prevention",
      gap: "warn",
      programs: [
        { name: "ODH Prevention for Youth" },
      ],
      note: "Diversion & prevention",
    },
    {
      title: "Crisis / Emergency",
      gap: "warn",
      programs: [
        { name: "Shelter Care / Safe Landing RHY ES", beds: "5 units / 10 beds" },
        { name: "Harmony House ES", beds: "1 unit / 3 beds · 13 total youth ES beds" },
      ],
      note: "0–6 months",
    },
    {
      title: "Transitional",
      gap: "warn",
      programs: [
        { name: "HM Life TH-RRH (YHDP)", beds: "1 unit / 5 beds" },
        { name: "Harmony House TH-RRH (YHDP)", beds: "1 unit / 5 beds" },
        { name: "Harmony House Transition to Ind.", beds: "4 units / 8 beds" },
        { name: "Harmony House Opportunity Home DV-TH" },
      ],
      note: "6 months–2 years · 10 site-based + 8 scattered TH beds in HIC",
    },
    {
      title: "Permanent Housing",
      gap: "warn",
      programs: [
        { name: "AAC YHDP RRH (CoC)", beds: "7 units / 7 beds" },
        { name: "UWSM YHDP RRH (CoC)", beds: "7 units / 7 beds" },
        { name: "HM Life YHDP RRH (CoC)", beds: "6 units / 6 beds" },
        { name: "Harmony House YHDP RRH (CoC)", beds: "6 units / 6 beds" },
        { name: "Shelter Care RRH (CoC)", beds: "7 units / 7 beds" },
        { name: "Harmony House Opportunity Home DV-RRH" },
        { name: "Canapi Lavender Landing RRH (CoC)", beds: "2 units / 2 beds · ends 9/30" },
        { name: "Spicer Terrace PSH (AMHA)", beds: "12 units / 12 beds" },
        { name: "FYI / FUP / Bridges" },
      ],
      note: "RRH, PSH, FYI/FUP · 36 youth RRH + 12 PSH beds in HIC",
    },
  ],
  priorities: [
    "Increased youth-dedicated ES (waitlist)",
    "Non-gendered youth shelter",
    "LGBTQ-specific TH & RRH",
    "Youth-dedicated PSH expansion",
    "Youth drop-in with assessors (24hr)",
    "Peer navigators",
    "School-based navigators",
  ],
};
