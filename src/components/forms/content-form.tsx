"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Palette, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { updateContentAction, type ContentState } from "@/app/admin/content/actions";
import { THEME_PRESETS } from "@/lib/theme-presets";
import type { SiteColors } from "@/lib/types";
import { cn } from "@/lib/utils";

const initialState: ContentState = {};

export interface ContentPageField {
  key: string;
  label: string;
  path: string;
  heading: string;
  subtitle: string;
}

export interface ContentTitleField {
  key: string;
  label: string;
  group: "sections" | "menu";
  bnValue: string;
  enValue: string;
  bnDefault: string;
  enDefault: string;
}

function Swatches({ colors }: { colors: SiteColors }) {
  return (
    <span className="flex items-center gap-1">
      {[colors.primary, colors.accent, colors.page, colors.text, colors.footer].map((color, index) => (
        <span
          key={index}
          className="h-4 w-4 rounded-full border border-black/10"
          style={{ backgroundColor: color }}
          title={color}
        />
      ))}
    </span>
  );
}

export function ContentForm({
  pages,
  titleFields,
  colors,
}: {
  pages: ContentPageField[];
  titleFields: ContentTitleField[];
  colors: SiteColors;
}) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(updateContentAction, initialState);

  useEffect(() => {
    if (state.message) router.refresh();
  }, [state.message, router]);

  const sectionTitles = titleFields.filter((field) => field.group === "sections");
  const menuTitles = titleFields.filter((field) => field.group === "menu");

  return (
    <form action={formAction} className="space-y-8">
      {state.error ? (
        <p className="rounded-control border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">{state.error}</p>
      ) : null}
      {state.message ? (
        <p className="flex items-center gap-2 rounded-control border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[12.5px] font-medium text-emerald-700">
          <CheckCircle2 className="h-4 w-4" /> {state.message}
        </p>
      ) : null}

      <section className="space-y-4">
        <div>
          <h3 className="text-[14px] font-bold text-ink">Page titles</h3>
          <p className="text-[12px] text-muted">The big heading and introduction shown at the top of every public page.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {pages.map((page) => (
            <div key={page.key} className="space-y-3 rounded-card border border-line bg-white p-4">
              <p className="text-[12.5px] font-semibold text-ink">
                {page.label} <span className="font-normal text-muted">· {page.path}</span>
              </p>
              <Field label="Heading" required>
                <Input name={`page_heading_${page.key}`} defaultValue={page.heading} required />
              </Field>
              <Field label="Introduction" required>
                <Textarea name={`page_subtitle_${page.key}`} defaultValue={page.subtitle} rows={2} required />
              </Field>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-[14px] font-bold text-ink">Homepage section titles</h3>
          <p className="text-[12px] text-muted">
            Leave a box empty to use the built-in text (shown as the placeholder). Fill Bangla, English, or both.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {sectionTitles.map((field) => (
            <div key={field.key} className="space-y-3 rounded-card border border-line bg-white p-4">
              <p className="text-[12.5px] font-semibold text-ink">{field.label}</p>
              <Field label="Bangla">
                <Input name={`title_bn_${field.key}`} defaultValue={field.bnValue} placeholder={field.bnDefault} />
              </Field>
              <Field label="English">
                <Input name={`title_en_${field.key}`} defaultValue={field.enValue} placeholder={field.enDefault} />
              </Field>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-[14px] font-bold text-ink">Menu labels</h3>
          <p className="text-[12px] text-muted">The labels in the top menu, the mobile menu, and the booking status button.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {menuTitles.map((field) => (
            <div key={field.key} className="space-y-3 rounded-card border border-line bg-white p-4">
              <p className="text-[12.5px] font-semibold text-ink">{field.label}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Bangla">
                  <Input name={`title_bn_${field.key}`} defaultValue={field.bnValue} placeholder={field.bnDefault} />
                </Field>
                <Field label="English">
                  <Input name={`title_en_${field.key}`} defaultValue={field.enValue} placeholder={field.enDefault} />
                </Field>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="flex items-center gap-2 text-[14px] font-bold text-ink">
            <Palette className="h-4 w-4" /> Colour theme
          </h3>
          <p className="text-[12px] text-muted">Pick a ready-made theme, or keep the current colours. Saving applies it to the whole public site.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-card border border-line bg-white p-4 has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary/30">
            <span className="flex items-center gap-2.5">
              <input type="radio" name="themePreset" value="current" defaultChecked className="accent-primary" />
              <span className="text-[12.5px] font-semibold text-ink">Keep current</span>
            </span>
            <Swatches colors={colors} />
          </label>
          {THEME_PRESETS.map((preset) => (
            <label
              key={preset.id}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-card border border-line bg-white p-4 has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary/30"
            >
              <span className="flex items-center gap-2.5">
                <input type="radio" name="themePreset" value={preset.id} className="accent-primary" />
                <span className="text-[12.5px] font-semibold text-ink">{preset.name}</span>
              </span>
              <Swatches colors={preset.colors} />
            </label>
          ))}
        </div>
      </section>

      <div className="sticky bottom-4 flex justify-end">
        <Button type="submit" disabled={pending} className={cn("shadow-lg")}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {pending ? "Saving…" : "Save all"}
        </Button>
      </div>
    </form>
  );
}
