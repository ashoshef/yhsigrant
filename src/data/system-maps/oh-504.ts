import type { CocData } from "../../types/system-maps";

// Metrics: Stella P AC Parenting Youth (15 HH, FY2024)
// No named youth-dedicated programs documented in YHSI handouts for OH-504.
// Capacity counts from HUD CoC Dashboard HIC FY2023:
//   ES: 0 youth-dedicated beds, RRH: 5 youth beds, TH: 0 youth-dedicated beds
export const oh504: CocData = {
  id: "oh-504",
  name: "Youngstown / Mahoning County CoC",
  description: `Mahoning County operates one of the smaller youth-serving systems in the YHSI cohort. The community's HMIS data significantly underrepresents actual need — no dedicated youth facilities or services for unaccompanied youth under 18 are currently captured in the system, and youth exiting child welfare or juvenile justice cannot be reliably tracked at this time. What data does exist, from the Stella P parenting youth cohort, shows a small but high-performing slice of the system: 77% of parenting youth households exited to permanent destinations with zero system returns. The most urgent planning need is building out the infrastructure that doesn't yet exist — youth-dedicated access points, a prevention program, and transitional housing — before the data can tell a fuller story.`,
  metrics: {
    daysHomeless: 81,
    exitRate: 77,
    returnRate: 0,
    avgDaysToReturn: 0,
  },
  stages: [
    {
      title: "Access",
      gap: "crit",
      programs: [
        { name: "211 / Centralized Intake" },
        { name: "CE Hotline" },
        { name: "Veteran / DV intake (shared)" },
      ],
      note: "No youth-dedicated front porch documented",
    },
    {
      title: "Prevention",
      gap: "crit",
      programs: [
        { name: "Diversion screening (at intake)" },
      ],
      note: "No dedicated prevention program identified",
    },
    {
      title: "Crisis / Emergency",
      gap: "warn",
      programs: [
        { name: "ES / SH (general pool)", beds: "5 youth HH capacity · 0 dedicated youth beds in HIC" },
      ],
      note: "0–6 months",
    },
    {
      title: "Transitional",
      gap: "crit",
      programs: [
        { name: "TH (general pool)", beds: "1 HH served · avg 303 days · 0 youth-dedicated TH beds in HIC" },
      ],
      note: "6 months–2 years · no youth-dedicated TH confirmed",
    },
    {
      title: "Permanent Housing",
      gap: "warn",
      programs: [
        { name: "RRH:H (general pool)", beds: "11 HH served · 5 youth RRH beds in HIC" },
        { name: "PSH (general pool)", beds: "1 HH served" },
      ],
      note: "RRH, PSH · no youth-dedicated permanent housing confirmed",
    },
  ],
  priorities: [
    "Youth-specific access points",
    "Dedicated prevention & diversion",
    "Youth-dedicated ES",
    "Youth-dedicated TH",
    "More RRH capacity",
    "HMIS data improvement",
  ],
};
