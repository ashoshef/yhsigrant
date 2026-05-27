import type { CocData } from "../../types/system-maps";

// Metrics: Stella P AC Parenting Youth (247 HH, FY2024)
//   70 days homeless · 66% permanent destinations · 7% returns · avg 102 days to return
// Program data: OH-507 Comprehensive Youth Homeless System Map +
//   YHSI Data for System Modeling doc + YHSI System Modeling Data Packet
// Confirmed capacity:
//   TH site-based: 6 units (4 Sojo + 2 Columbiana)
//   TH scattered: 51 units | TLP: 8 units (Sojourners Vinton ODH)
//   RRH: 167 units | PSH: 45 units (Hisle Park/PMHA · $6,562/unit)
//   FYI: 27 vouchers in 7 counties
export const oh507: CocData = {
  id: "oh-507",
  name: "Ohio Balance of State CoC",
  description: `The Balance of State CoC spans the majority of Ohio's geography and is by far the most complex system in the YHSI cohort, with programs operating across more than a dozen regions through a mix of YHDP, ODH, and CoC funding. In 2024, 586 youth were served across the BoS system per the COHHIO youth data dashboard. The parenting youth cohort (247 households in FY2024) shows the strongest outcomes of any Ohio CoC — 66% exited to permanent destinations — driven largely by a robust RRH layer of 167 units. The system's weaknesses are concentrated in crisis and rural access: there is no consistent, low-barrier emergency shelter available across regions, outreach is uneven in rural counties, and prevention resources are limited. Planning priorities reflect both the system's ambition and its scale: regional housing allocation, expanded PSH, and meaningful cross-system coordination with child welfare, juvenile justice, and healthcare.`,
  metrics: {
    daysHomeless: 70,
    exitRate: 66,
    returnRate: 7,
    avgDaysToReturn: 102,
  },
  stages: [
    {
      title: "Access",
      gap: "warn",
      programs: [
        { name: "YHDP SSO Outreach", beds: "6 CoC + 4 ODH projects" },
        { name: "Sojourners Drop-in / Resiliency Center" },
        { name: "Youth Build (Sojourners)" },
        { name: "The Hive (ISBH)" },
        { name: "McKinney-Vento Liaisons" },
        { name: "CCMEP" },
        { name: "FCFC / Ohio RISE" },
        { name: "2-1-1 / 9-8-8" },
        { name: "YNN (Youth Navigation Network)" },
      ],
      note: "Front-porch & outreach · rural coverage gaps across BoS regions",
    },
    {
      title: "Prevention",
      gap: "warn",
      programs: [
        { name: "Ohio REACH (select sites)" },
        { name: "Ohio ETV / YNN" },
        { name: "YHDP SSO (Columbiana, BCESC, FCS, GLCAP, LFCAA, Sojourners)" },
        { name: "ODH Prevention (Marion Goodwill, Urban League, A Safe Space)" },
        { name: "2-1-1 / FCFC / Ohio RISE" },
        { name: "Freedom Center" },
      ],
      note: "Diversion & prevention · 2 ODH + 1 Marion Goodwill funded projects",
    },
    {
      title: "Crisis / Emergency",
      gap: "crit",
      programs: [
        { name: "Sojourners Ross County Crisis TH", beds: "4 units (YHDP)" },
        { name: "YHDP TH — Columbiana", beds: "2 units" },
        { name: "ODH LFCAA ES Overflow", beds: "Region 9 · 14 individuals served in 2024" },
        { name: "Marion Goodwill ES", beds: "Regions 10 & 11" },
      ],
      note: "0–6 months · limited to select regions · no dedicated low-barrier youth ES",
    },
    {
      title: "Transitional",
      gap: "warn",
      programs: [
        { name: "Sojourners Vinton ODH TLP", beds: "8 units" },
        { name: "WISH Butler County TH-RRH (BCESC)", beds: "8 units · $33,816/unit" },
        { name: "F&CS Next Step TH-RRH", beds: "15 units · $16,994/unit" },
        { name: "GLCAP TH-RRH", beds: "15 units · $24,757/unit" },
        { name: "LCCH TH-RRH", beds: "5 units · $77,516/unit" },
        { name: "Wood Co Harbor TIP House" },
        { name: "Delaware Co Tree House TLP" },
        { name: "Bridges (child welfare TH)" },
      ],
      note: "6 months–2 years · 6 site-based + 51 scattered-site TH units confirmed · Stella P: 24 HH avg 144 days",
    },
    {
      title: "Permanent Housing",
      gap: "warn",
      programs: [
        { name: "YHDP RRH — Columbiana / BCESC / FCS / GLCAP / LCCH / ISBH", beds: "167 total RRH units" },
        { name: "ODH RRH — Columbiana / Fayette CAC / F&CS Next Step" },
        { name: "Hisle Park PSH (PMHA)", beds: "45 units · $6,562/unit · Stella P: 6 HH" },
        { name: "FYI Vouchers", beds: "27 vouchers / 7 counties" },
        { name: "FUP Vouchers" },
        { name: "Bridges" },
      ],
      note: "RRH, PSH, FYI/FUP · Stella P: RRH 145 HH avg 209 housed days · 75% exit rate",
    },
  ],
  priorities: [
    "Regional housing allocation for YYA (HP)",
    "YYA-dedicated eviction prevention",
    "Increase YYA PSH statewide",
    "C-TH expansion modeled from Region 17",
    "Cross-system coordination",
    "Providers for youth under 18",
    "YYA childcare service integration",
    "PHA YYA-dedicated vouchers",
  ],
};
