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
    { area:"Access", title: "More youth-dedicated ES", goal: "Do the thing", details: "this is how" },
    { area:"Crisis / Emergency",title: "Youth PSH expansion", goal: "Do the thing", details: "this is how"},
    { area:"Permanent Housing",title: "Youth navigators", goal: "Do the thing", details: "this is how"},
    { area:"Crisis / Emergency",title: "Central database", goal: "Do the thing", details: "this is how"},
    { area:"Access",title: "More youth-dedicated ES", goal: "Do the thing", details: "this is how"},
    { area:"Transitional",title: "Transportation assistance", goal: "Do the thing", details: "this is how"},
    { area:"Access",title: "Lucas County YAB", goal: "Do the thing", details: "this is how"},
  ],

  // ── Sankey data ─────────────────────────────────────────────────────────────
  // Node indices:
  //   0 entry · 1 ES/SH · 2 TH · 3 RRH · 4 PSH · 5 permanent · 6 returns · 7 other
  sankey: {
    totalHH: 247,
    links: [
      // Entry splits (confirmed Stella P AC Parenting Youth FY2024)
      { source: 0, target: 1, value: 126 }, // 51% → ES/SH
      { source: 0, target: 2, value: 24  }, // 10% → TH
      { source: 0, target: 3, value: 91  }, // 37% direct → RRH
      { source: 0, target: 4, value: 6   }, // 2%  direct → PSH

      // ES/SH transitions (63% of ES → RRH, confirmed)
      { source: 1, target: 3, value: 37  },
      { source: 1, target: 7, value: 89  }, // exits from ES without housing

      // TH transitions (71% of TH → RRH, confirmed)
      { source: 2, target: 3, value: 17  },
      { source: 2, target: 7, value: 7   },

      // RRH outcomes (confirmed: 145 HH, 75% perm exit, 7% returns)
      { source: 3, target: 5, value: 109 },
      { source: 3, target: 6, value: 10  },
      { source: 3, target: 7, value: 26  },

      // PSH outcomes (confirmed: 5 of 6 HH with move-in dates)
      { source: 4, target: 5, value: 5   },
      { source: 4, target: 7, value: 1   },
    ],
    annotations: {
      1: {
        avgDays:   "avg 52 days · Stella P: 126 HH",
        providers: "Sojourners Crisis TH · Columbiana YHDP",
        capacity:  "6 confirmed units · ODH LFCAA ES overflow",
      },
      2: {
        avgDays:   "avg 144 days · Stella P: 24 HH",
        providers: "7 providers across BoS regions",
        capacity:  "57 units (6 site-based + 51 scattered + TLP)",
      },
      3: {
        avgDays:   "avg 52 days pre + 209 housed · Stella P: 145 HH",
        providers: "9 YHDP + ODH providers",
        capacity:  "167 total RRH units",
      },
      4: {
        avgDays:   "avg 19 days pre-move-in · Stella P: 6 HH",
        providers: "Hisle Park / PMHA",
        capacity:  "45 PSH units · $6,562/unit",
      },
    },
  },

};


