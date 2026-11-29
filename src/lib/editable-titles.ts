import type { Lang, UiDict } from "@/lib/i18n";
import type { TitleOverrides } from "@/lib/types";

export interface EditableTitleDef {
  key: string;
  label: string;
  group: "sections" | "menu";
}

/**
 * Dictionary keys the desk can override from Admin → Content & Theme.
 * Anything not listed here stays fixed in the language dictionary.
 */
export const EDITABLE_TITLES: EditableTitleDef[] = [
  { key: "servicesHeading", label: "Services section heading", group: "sections" },
  { key: "holidaysHeading", label: "Holidays heading — {count} becomes the number of packages", group: "sections" },
  { key: "hajjHeading", label: "Hajj & Umrah section heading", group: "sections" },
  { key: "milestonesHeading", label: "Hajj payment steps heading", group: "sections" },
  { key: "visaHeading", label: "Visa section heading — {count} becomes the number of countries", group: "sections" },
  { key: "stepsHeading", label: "How it works heading", group: "sections" },
  { key: "stepsSubtext", label: "How it works subtext", group: "sections" },
  { key: "policiesHeading", label: "Policies section heading", group: "sections" },
  { key: "ctaHeading", label: "Closing call-to-action heading", group: "sections" },
  { key: "ctaSubtext", label: "Closing call-to-action subtext", group: "sections" },
  { key: "serviceFlightsTitle", label: "Menu — Flight", group: "menu" },
  { key: "navHolidays", label: "Menu — Holidays", group: "menu" },
  { key: "navHolidayPackages", label: "Mobile menu — Holiday packages", group: "menu" },
  { key: "navHajj", label: "Menu — Hajj & Umrah", group: "menu" },
  { key: "navVisa", label: "Menu — Visa", group: "menu" },
  { key: "navVisaServices", label: "Mobile menu — Visa services", group: "menu" },
  { key: "navPolicies", label: "Menu — Policies", group: "menu" },
  { key: "navContact", label: "Menu — Contact", group: "menu" },
  { key: "navTrack", label: "Booking status button", group: "menu" },
];

/** Merge the desk's saved title overrides over the built-in dictionary. */
export function applyTitleOverrides(dict: UiDict, overrides: TitleOverrides | undefined, lang: Lang): UiDict {
  if (!overrides || typeof overrides !== "object") return dict;
  let out: UiDict | null = null;
  for (const def of EDITABLE_TITLES) {
    const value = overrides[def.key]?.[lang];
    if (typeof value === "string" && value.trim()) {
      out = out ?? { ...dict };
      (out as unknown as Record<string, string>)[def.key] = value.trim();
    }
  }
  return out ?? dict;
}
