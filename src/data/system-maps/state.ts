import type { CocData } from "../../types/system-maps";

// ─────────────────────────────────────────────────────────────────────────────
// METRICS NOTE
// A state-level youth-specific Stella P aggregate is not available in current
// project files. The 3,573 HH / 197-day figure from the original system map
// image is an all-households (not youth-only) view — likely Toledo — and
// should NOT be used here. Populate these metrics from COHHIO data team once
// a cross-CoC youth Stella P rollup is produced.
//
// Youth bed counts below are sourced from HUD CoC Dashboard FY2023 HIC data
// and YHSI system modeling data packets (confirmed per CoC).
// ─────────────────────────────────────────────────────────────────────────────

export const stateOfOhio: CocData = {
  id: "state",
  name: "State of Ohio — All CoCs",
  description: `Ohio's six Continuums of Care collectively serve youth and young adults (ages 14–24) experiencing homelessness across a geography that spans dense urban centers, mid-sized cities, and large rural regions. The systems vary considerably in scale, provider capacity, and available data — from Daybreak's well-documented continuum in Dayton to the Balance of State's network of over a dozen regional partners spread across dozens of counties. Across all CoCs, youth-dedicated emergency shelter remains the most critical gap: fewer than 50 confirmed youth-specific ES beds exist statewide. A state-level performance rollup from Stella P is not yet available; the maps that follow reflect each community's current programs and priorities as documented through the 2025–2026 YHSI planning process.`,
  metrics: {
    daysHomeless: 0,   // TODO: replace with youth-specific cross-CoC rollup
    exitRate: 0,       // TODO: replace with youth-specific cross-CoC rollup
    returnRate: 0,     // TODO: replace with youth-specific cross-CoC rollup
    avgDaysToReturn: 0,
  },
  stages: [
    {
      title: "Access",
      gap: "warn",
      programs: [
        { name: "211 / Helpline Ohio", beds: "statewide" },
        { name: "988 / Crisis Text Line", beds: "statewide" },
        { name: "CCMEP", beds: "statewide" },
        { name: "McKinney-Vento Liaisons", beds: "statewide via K-12" },
        { name: "Youth Move Ohio", beds: "statewide peer advocacy" },
        { name: "Ohio Adult Allies", beds: "statewide" },
        { name: "FCFC / Ohio RISE", beds: "multi-CoC" },
        { name: "YHDP SSO Outreach", beds: "OH-507 regions" },
        { name: "Sojourners Resiliency Center / Drop-in", beds: "OH-507" },
        { name: "Youth Navigator positions", beds: "OH-501, OH-506" },
        { name: "Shelter Care SOS Drop-in", beds: "OH-506" },
        { name: "Daybreak Drop-in", beds: "OH-505" },
      ],
      note: "Front-porch & outreach · rural coverage uneven across BoS",
    },
    {
      title: "Prevention",
      gap: "warn",
      programs: [
        { name: "Ohio REACH Emergency Fund", beds: "statewide via higher ed" },
        { name: "Ohio ETV / Youth Navigation Network", beds: "statewide foster care" },
        { name: "OhioMHAS Youth Resiliency Program", beds: "statewide" },
        { name: "ODH Youth Prevention Projects", beds: "select regions" },
        { name: "FCFC / Ohio RISE", beds: "multi-CoC" },
        { name: "Homefull", beds: "OH-505" },
        { name: "Homeless Hotline / Chasing Hope", beds: "OH-508" },
      ],
      note: "Diversion & prevention · limited funding in rural areas",
    },
    {
      title: "Crisis / Short-term",
      gap: "crit",
      programs: [
        { name: "Zepf Safety Net ES", beds: "18 beds · OH-501" },
        { name: "Daybreak Youth ES", beds: "16 beds · OH-505" },
        { name: "Shelter Care / Safe Landing RHY ES", beds: "10 beds · OH-506" },
        { name: "Harmony House ES", beds: "3 beds · OH-506" },
        { name: "ODH LFCAA ES Overflow", beds: "14 served in 2024 · OH-507" },
        { name: "Marion Goodwill ES", beds: "OH-507" },
        { name: "Hannah's House", beds: "only option · OH-508" },
        { name: "ES / SH general", beds: "5 HH capacity · OH-504 · 0 youth-dedicated" },
      ],
      note: "0–6 months · ~47 confirmed youth-dedicated ES beds statewide · OH-507 and OH-508 critical",
    },
    {
      title: "Medium → Long-term",
      gap: "warn",
      programs: [
        { name: "Daybreak TH + Scattered Site", beds: "45 beds · OH-505" },
        { name: "YHDP TH partners (Akron)", beds: "18 units · OH-506" },
        { name: "YHDP TH (BoS — Sojo/Columbiana)", beds: "6 site-based + 51 scattered · OH-507" },
        { name: "Daybreak RRH / YHDP RRH", beds: "36 units · OH-505" },
        { name: "YHDP RRH (Akron partners)", beds: "36 units · OH-506" },
        { name: "YHDP RRH (BoS regions)", beds: "167 units · OH-507" },
        { name: "LHF / Beach House RRH", beds: "4 beds · OH-501" },
        { name: "Spicer Terrace PSH (AMHA)", beds: "12 units · OH-506" },
        { name: "Hisle Park PSH (PMHA)", beds: "45 units · OH-507 · $6,562/unit" },
        { name: "Coleman Health Services TH/LT", beds: "8 beds · OH-508" },
        { name: "FYI Vouchers", beds: "27 vouchers / 7 counties · OH-507" },
        { name: "FUP / Bridges", beds: "multiple CoCs" },
      ],
      note: "Permanent housing · PSH absent in OH-501, OH-504, OH-508 · 141 youth RRH + 64 TH beds confirmed in OH-507 HIC",
    },
  ],
  priorities: [
    "Youth-dedicated ES in every CoC",
    "Expand PSH to OH-501, OH-504, OH-508",
    "Rural access infrastructure (OH-507)",
    "Cross-CoC youth data rollup (Stella P)",
    "LGBTQ+ youth dedicated options statewide",
    "YYA-focused landlord partnerships",
    "Prevention funding expansion",
    "Youth Action Board capacity statewide",
  ],
};
