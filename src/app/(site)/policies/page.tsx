import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Banknote, CalendarX2, FileText, Landmark, MessageCircle, Wallet } from "lucide-react";
import { getPublicDatabase } from "@/lib/db/public";
import { getLang, tpl, ui } from "@/lib/i18n";
import { waLink } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Booking, payment & cancellation policies",
  description:
    "How booking works at BGD26 Tours & Travels: enquiry-based booking, bKash, Nagad and bank transfer payments with written receipts, free holiday cancellation up to 7 days before departure, and visa refunds that follow embassy policy.",
};

export default async function PoliciesPage() {
  const [db, lang] = await Promise.all([getPublicDatabase(), getLang()]);
  const t = ui[lang];
  const phone = db.settings.phone;
  const officeHours = db.settings.officeHours;

  const BOOKING_POINTS = t.bookingPointsFull;
  const PAYMENT_POINTS = [
    { label: "bKash", text: t.payBkashText },
    { label: "Nagad", text: t.payNagadText },
    { label: t.payBankLabel, text: t.payBankText },
  ];
  const STEPS = t.stepTitles.map((title, index) => ({ title, text: t.stepTexts[index] }));

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-primary/10 via-page to-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-[10.5px] text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">{t.home}</Link>
            <span>/</span>
            <span className="text-slate-600">{t.navPolicies}</span>
          </nav>
          <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.navPolicies}</p>
          <h1 className="mt-1.5 max-w-2xl text-[30px] font-bold tracking-tight text-ink sm:text-[36px]">
            {t.policiesHeading}
          </h1>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-slate-500">
            {t.policiesIntro}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: t.policyBookingTitle, href: "#booking" },
              { label: t.policyPaymentTitle, href: "#payment" },
              { label: t.policyCancelTitle, href: "#cancellation" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.stepsEyebrow}</p>
        <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">{t.stepsHeading}</h2>
        <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-slate-500">
          {t.stepsSubtext}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-[13px] font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{step.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <article id="booking" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-[16px] font-bold tracking-tight text-ink">{t.policyBookingTitle}</h2>
            <ul className="mt-3 space-y-2.5">
              {BOOKING_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </article>

          <article id="payment" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Wallet className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-[16px] font-bold tracking-tight text-ink">{t.policyPaymentTitle}</h2>
            <ul className="mt-3 space-y-2.5">
              {PAYMENT_POINTS.map((point) => (
                <li key={point.label} className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                  <Banknote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span><strong className="font-semibold text-ink">{point.label}</strong> — {point.text}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {t.payReceiptPoint}
              </li>
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {t.payBdtPoint}
              </li>
            </ul>
          </article>

          <article id="cancellation" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CalendarX2 className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-[16px] font-bold tracking-tight text-ink">{t.policyCancelTitle}</h2>
            <ul className="mt-3 space-y-2.5">
              {t.cancelPointsFull.map((point, index) => (
                <li key={point} className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                  {index === 2 ? (
                    <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : (
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  )}
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-primary/15 bg-gradient-to-r from-primary/10 via-white to-accent/10 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="max-w-xl text-[22px] font-bold tracking-tight text-ink">{t.questionsHeading}</h2>
            <p className="mt-1.5 text-[12px] text-slate-500">
              {tpl(t.questionsText, { phone, hours: officeHours })}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={waLink("Assalamu Alaikum! I have a question about booking and payment policies.")}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
            >
              <MessageCircle className="h-3.5 w-3.5" /> {t.whatsappUs}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
            >
              {t.contactPage} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
