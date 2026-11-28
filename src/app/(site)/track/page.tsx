import type { Metadata } from "next";
import Link from "next/link";
import { TrackForm } from "@/components/public/track-form";
import { getPublicSettings } from "@/lib/db/public";
import { getLang, ui } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Track your booking — 3M Tours & Travels",
  description: "Check your 3M Tours & Travels booking status, payments and desk updates with your booking reference and mobile number.",
};

export default async function TrackPage() {
  const lang = await getLang();
  const t = ui[lang];
  const settings = await getPublicSettings();
  const whatsapp = settings.appearance.brand.whatsapp || settings.phone;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-primary/10 via-page to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-[10.5px] text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">
              {t.home}
            </Link>
            <span>/</span>
            <span className="text-slate-600">{t.trackTitle}</span>
          </nav>
          <div className="mx-auto mt-6 max-w-xl">
            <h1 className="text-center text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">{t.trackTitle}</h1>
            <p className="mt-2 text-center text-[13px] leading-6 text-slate-500">{t.trackSubtitle}</p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <TrackForm lang={lang} whatsapp={whatsapp} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
