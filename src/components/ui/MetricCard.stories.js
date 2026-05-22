import MetricCard from "./MetricCard.astro";

// Storybook stories are development-only examples. They let you view a component
// in isolation without navigating through the whole Astro site.
export default {
  title: "UI/MetricCard",
  component: MetricCard,
};

// A complete-data story shows the component's ideal/finished state.
export const Toledo = {
  args: {
    code: "OH-501",
    name: "Toledo",
    subtitle: "Lucas County",
    accent: "border-rose-300",
    youthServed: 312,
    crisisBeds: 18,
    permHousing: "56%",
  },
};

// A missing-data story protects the placeholder dash behavior from regressions.
export const MissingData = {
  args: {
    code: "OH-504",
    name: "Youngstown",
    subtitle: "Mahoning County",
    accent: "border-green-300",
  },
};
