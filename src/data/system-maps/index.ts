import { stateOfOhio } from "./state";
import { oh501 } from "./oh-501";
import { oh504 } from "./oh-504";
import { oh505 } from "./oh-505";
import { oh506 } from "./oh-506"
import { oh507 } from "./oh-507";
import { oh508 } from "./oh-508";
import type { CocData } from "../../types/system-maps";

export const COC_DATA: Record<string, CocData> = {
  "state": stateOfOhio,
  "oh-501": oh501,
  "oh-504": oh504,
  "oh-505": oh505,
  "oh-506": oh506,
  "oh-507": oh507,
  "oh-508": oh508,
};

export const COC_TABS = Object.entries(COC_DATA).map(([id, d]) => ({
  label: id === "state-of-ohio"
    ? "State of Ohio"
    : id.toUpperCase().replace("-", "\u2011"), // non-breaking hyphen
  href: `/system-maps/${id}`,
}));
