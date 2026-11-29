import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentForm, type ContentPageField, type ContentTitleField } from "@/components/forms/content-form";
import { PageHeader } from "@/components/ui/page-header";
import { requireModuleAccess } from "@/lib/auth";
import { getRepository } from "@/lib/db";
import { EDITABLE_TITLES } from "@/lib/editable-titles";
import { ui } from "@/lib/i18n";
import { SITE_PAGES, pageContent } from "@/lib/site-pages";

export const metadata: Metadata = { title: "Content & Theme" };

export default async function ContentThemePage() {
  await requireModuleAccess("settings", "view");
  const settings = await getRepository().getSettings();
  const overrides = settings.appearance.titles ?? {};

  const pages: ContentPageField[] = SITE_PAGES.map((definition) => {
    const content = pageContent(definition.key, settings.pages[definition.key]);
    return {
      key: definition.key,
      label: definition.label,
      path: definition.path,
      heading: content.heading,
      subtitle: content.subtitle,
    };
  });

  const titleFields: ContentTitleField[] = EDITABLE_TITLES.map((def) => ({
    key: def.key,
    label: def.label,
    group: def.group,
    bnValue: overrides[def.key]?.bn ?? "",
    enValue: overrides[def.key]?.en ?? "",
    bnDefault: String(ui.bn[def.key as keyof typeof ui.bn] ?? ""),
    enDefault: String(ui.en[def.key as keyof typeof ui.en] ?? ""),
  }));

  return (
    <div className="space-y-4">
      <PageHeader
        title="Content & Theme"
        description="Every public title in one place — page headings, homepage section titles, menu labels — plus ready-made colour themes. The public site updates as soon as you save."
        breadcrumb={[{ label: "Workspace", href: "/admin" }, { label: "Content & Theme" }]}
        actions={
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-control border border-line bg-white px-3 py-2 text-[12px] font-medium text-slate-600 hover:bg-slate-50"
          >
            <ArrowUpRight className="h-3.5 w-3.5" /> View public site
          </Link>
        }
      />
      <ContentForm pages={pages} titleFields={titleFields} colors={settings.appearance.colors} />
    </div>
  );
}
