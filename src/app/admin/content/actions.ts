"use server";

import { revalidatePath } from "next/cache";
import { requireModuleAccess } from "@/lib/auth";
import { getRepository } from "@/lib/db";
import { EDITABLE_TITLES } from "@/lib/editable-titles";
import { SITE_PAGES } from "@/lib/site-pages";
import { themePreset } from "@/lib/theme-presets";
import type { SitePages, TitleOverrides } from "@/lib/types";
import { toText } from "@/lib/utils";

export interface ContentState {
  error?: string;
  message?: string;
}

/**
 * One save for the whole Content & Theme screen: every page's title,
 * the homepage section titles and menu labels (Bangla + English),
 * and an optional colour theme preset.
 */
export async function updateContentAction(_prev: ContentState, formData: FormData): Promise<ContentState> {
  await requireModuleAccess("settings", "write");

  try {
    const repository = getRepository();
    const settings = await repository.getSettings();

    // 1) Page titles — keep each page's banner, eyebrow and accent as they are.
    const pages = { ...settings.pages } as SitePages;
    for (const definition of SITE_PAGES) {
      const saved = pages[definition.key];
      const heading = toText(formData.get(`page_heading_${definition.key}`)).slice(0, 120);
      const subtitle = toText(formData.get(`page_subtitle_${definition.key}`)).slice(0, 300);
      if (heading.length < 3) return { error: `${definition.label}: add a heading of at least 3 characters.` };
      if (subtitle.length < 10) return { error: `${definition.label}: add a short introduction (10+ characters).` };
      pages[definition.key] = { ...saved, heading, subtitle };
    }

    // 2) Section titles and menu labels — blank means "use the built-in text".
    const titles: TitleOverrides = {};
    for (const def of EDITABLE_TITLES) {
      const bn = toText(formData.get(`title_bn_${def.key}`)).slice(0, 160);
      const en = toText(formData.get(`title_en_${def.key}`)).slice(0, 160);
      if (bn || en) titles[def.key] = { ...(bn ? { bn } : {}), ...(en ? { en } : {}) };
    }

    // 3) Colour theme preset — "current" leaves the colours untouched.
    const presetId = toText(formData.get("themePreset"));
    const preset = presetId && presetId !== "current" ? themePreset(presetId) : undefined;
    if (presetId && presetId !== "current" && !preset) return { error: "That colour theme is not available." };

    const appearance = {
      ...settings.appearance,
      titles,
      colors: preset ? preset.colors : settings.appearance.colors,
    };

    await repository.updateSettings({ pages, appearance });

    revalidatePath("/", "layout");
    for (const definition of SITE_PAGES) revalidatePath(definition.path);
    revalidatePath("/admin/content");
    revalidatePath("/admin/pages");

    return { message: "Saved. The public site now shows the new titles and theme." };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not save. Please try again." };
  }
}
