import type { SiteColors } from "@/lib/types";

export interface ThemePreset {
  id: string;
  name: string;
  colors: SiteColors;
}

/** Ready-made colour themes the desk can apply from Admin → Content & Theme. */
export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "ocean",
    name: "Ocean Blue",
    colors: { primary: "#0b74de", accent: "#06b6d4", page: "#f5f7fb", text: "#172033", footer: "#0d1b2e" },
  },
  {
    id: "emerald",
    name: "Emerald Green",
    colors: { primary: "#059669", accent: "#10b981", page: "#f4faf7", text: "#14231c", footer: "#0c2420" },
  },
  {
    id: "royal",
    name: "Royal Purple",
    colors: { primary: "#6d28d9", accent: "#a78bfa", page: "#f7f5fc", text: "#1e1b2e", footer: "#1d1440" },
  },
  {
    id: "sunset",
    name: "Sunset Orange",
    colors: { primary: "#ea580c", accent: "#f59e0b", page: "#fdf8f3", text: "#2a1a12", footer: "#2b1408" },
  },
  {
    id: "lagoon",
    name: "Teal Lagoon",
    colors: { primary: "#0d9488", accent: "#22d3ee", page: "#f3faf9", text: "#122a28", footer: "#0a2422" },
  },
  {
    id: "maroon",
    name: "Maroon Classic",
    colors: { primary: "#9f1239", accent: "#fb7185", page: "#fbf5f6", text: "#2b1420", footer: "#26060f" },
  },
];

export function themePreset(id: string): ThemePreset | undefined {
  return THEME_PRESETS.find((preset) => preset.id === id);
}
