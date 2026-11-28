import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { InquiryForm } from "@/components/public/inquiry-form";
import { PageBanner, bannerCardClass } from "@/components/public/page-banner";
import { getPublicDatabase } from "@/lib/db/public";
import { getLang, ui } from "@/lib/i18n";
import { pageAccentStyle, pageContent } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell BGD26 Tours & Travels about your next journey. A specialist replies with availability, options and a clear quote.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string; ref?: string }>;
}) {
  const [params, db, lang] = await Promise.all([searchParams, getPublicDatabase(), getLang()]);
  const t = ui[lang];
  const FAQS = t.faqs;
  const settings = db.settings;
  const pageSettings = settings.pages.contact;
  const hero = pageContent("contact", pageSettings);

  return (
    <div style={pageAccentStyle(pageSettings)}>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-primary/10 via-page to-white">
        <PageBanner page={pageSettings} />
        <div className={bannerCardClass(pageSettings, "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8")}>
          <nav className="flex items-center gap-1.5 text-[10.5px] text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">{t.home}</Link>
            <span>/</span>
            <span className="text-slate-600">{t.navContact}</span>
          </nav>
          <div className="mt-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
              <Sparkles className="h-3 w-3" /> {hero.eyebrow}
            </span>
            <h1 className="mt-2 text-[30px] font-bold tracking-tight text-ink sm:text-[36px]">{hero.heading}</h1>
            <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
              {hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-[17px] font-bold tracking-tight text-ink">{t.travelEnquiry}</h2>
                <p className="mt-0.5 text-[11.5px] text-slate-500">{t.requiredNote}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                <ShieldCheck className="h-3 w-3" /> {t.privateSecure}
              </span>
            </div>
            <InquiryForm defaultInterest={params.interest ?? ""} defaultReference={params.ref ?? ""} />
          </div>

          <aside className="space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-[14px] font-semibold text-ink">{t.talkDirect}</h2>
              <div className="mt-3 space-y-2.5 text-[11.5px]">
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="flex items-start gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 transition hover:border-primary/30 hover:bg-slate-50">
                  <Phone className="mt-0.5 h-4 w-4 text-primary" />
                  <span>
                    <span className="block font-semibold text-ink">{settings.phone}</span>
                    <span className="text-[10px] text-slate-500">{settings.officeHours}</span>
                  </span>
                </a>
                <a href={`mailto:${settings.email}`} className="flex items-start gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 transition hover:border-primary/30 hover:bg-slate-50">
                  <Mail className="mt-0.5 h-4 w-4 text-primary" />
                  <span>
                    <span className="block font-semibold text-ink">{settings.email}</span>
                    <span className="text-[10px] text-slate-500">{t.repliesWithin}</span>
                  </span>
                </a>
                <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <span>
                    <span className="block font-semibold text-ink">{settings.address}</span>
                    <span className="text-[10px] text-slate-500">{t.visitsByAppointment}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <h2 className="flex items-center gap-1.5 text-[13px] font-semibold text-ink"><Clock3 className="h-4 w-4 text-primary" /> {t.whatHappensNext}</h2>
              <ol className="mt-3 space-y-2.5">
                {t.nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[9.5px] font-bold text-primary shadow-sm">{index + 1}</span>
                    <span className="text-[11.5px] leading-5 text-slate-600">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-strong p-5 text-white">
              <MessageCircle className="h-5 w-5 text-white/70" />
              <p className="mt-2 text-[13px] font-semibold">{t.alreadyBooking}</p>
              <p className="mt-1 text-[11px] leading-5 text-white/80">{t.alreadyBookingText}</p>
              <Link href="/portal" className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-semibold text-white underline-offset-2 hover:underline">
                {t.visitPortal}
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-10">
          <h2 className="text-[20px] font-bold tracking-tight text-ink">{t.faqHeading}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {FAQS.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-[12px] font-semibold text-ink">{faq.q}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
