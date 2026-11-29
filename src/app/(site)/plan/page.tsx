import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, MessageSquare, Sparkles, Wand2 } from "lucide-react";
import { PageBanner } from "@/components/public/page-banner";
import { PlanForm } from "@/components/public/plan-form";
import { getPublicDatabase } from "@/lib/db/public";
import { pageAccentStyle, pageContent } from "@/lib/site-pages";
import { formatMoney } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Plan with AI",
  description:
    "Describe the trip you want and BGD26 Tours & Travels pairs it with real holidays, flights, hotels, visa and Hajj & Umrah options — reviewed by a human specialist.",
};

const STEPS = [
  {
    title: "ভ্রমণের ধরনটি বলুন",
    text: "গন্তব্য, মাস, যাত্রী আর বাজেট। কী সবচেয়ে গুরুত্বপূর্ণ, এক বাক্যে বললেই যথেষ্ট।",
    icon: MessageSquare,
  },
  {
    title: "লাইভ অপশনের সঙ্গে মিলিয়ে দিই",
    text: "আপনার অনুরোধ মেলানো হয় সেই প্যাকেজ আর সেবার সঙ্গে, যা ডেস্ক আজই সত্যিই নিশ্চিত করতে পারে।",
    icon: Wand2,
  },
  {
    title: "বিশেষজ্ঞ যাচাই করেন",
    text: "কিছু পাঠানোর আগে একজন সত্যিকারের পরিকল্পনাকারী খালি সিট, ভিসার সময় আর ভ্রমণের গতি যাচাই করেন।",
    icon: BadgeCheck,
  },
];

export default async function PlanPage() {
  const db = await getPublicDatabase();
  const pageSettings = db.settings.pages.plan;
  const hero = pageContent("plan", pageSettings);
  const fromPrice = db.tours.length ? Math.min(...db.tours.map((tour) => tour.adultPrice)) : 0;

  return (
    <div style={pageAccentStyle(pageSettings)}>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#042f5c] via-[#0b74de] to-[#0e9bd8] text-white">
        <PageBanner page={pageSettings} />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-[10.5px] text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">হোম</Link>
            <span>/</span>
            <span className="text-white/90">ভ্রমণ পরিকল্পনা</span>
          </nav>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                <Sparkles className="h-3 w-3" /> {hero.eyebrow}
              </span>
              <h1 className="mt-4 max-w-xl text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[42px]">
                {hero.heading}
              </h1>
              <p className="mt-3 max-w-xl text-[13px] leading-7 text-white/80">
                {hero.subtitle}
              </p>

              <div className="mt-6 grid gap-2.5">
                {STEPS.map(({ title, text, icon: Icon }, index) => (
                  <div key={title} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold">
                        {index + 1}. {title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-5 text-white/70">{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[11px] text-white/60">
                প্রাপ্তবয়স্ক প্রতি হলিডে {formatMoney(fromPrice, "BDT", 0)} থেকে · ফেনী ট্রাভেল ডেস্কের যাচাই করা · ওয়েবসাইটে পেমেন্ট গেটওয়ে নেই
              </p>
            </div>

            <div>
              <PlanForm />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "অটোমেশন নিয়ে সৎ কথা",
              text: "প্ল্যানার সত্যিকারের প্যাকেজই বাছাই করে; দাম, হোটেল বা খালি সিট বানিয়ে বলে না। নিশ্চিতকরণ আসে ডেস্ক থেকে।",
              icon: Sparkles,
            },
            {
              title: "একটি ফাইল, একজন দায়িত্বে",
              text: "আপনার অনুরোধ রেফারেন্সসহ একটি ফাইলে থাকে। উত্তর আসে সেই ফাইলের দায়িত্বে থাকা বিশেষজ্ঞের কাছ থেকে।",
              icon: BadgeCheck,
            },
            {
              title: "অথবা নিজেই ঘুরে দেখুন",
              text: "আগে দেখে নিতে চান? প্রতিটি হলিডে, হোটেল, ভিসা আর হজ্জ ও ওমরাহ প্যাকেজ সবার জন্য খোলা — অ্যাকাউন্ট লাগবে না।",
              icon: Compass,
            },
          ].map(({ title, text, icon: Icon }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <h2 className="mt-3 text-[13.5px] font-semibold text-ink">{title}</h2>
              <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-primary/5 px-5 py-4">
          <p className="text-[12px] text-slate-600">বরং কথা বলে ঠিক করতে চান?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11.5px] font-semibold text-white transition hover:bg-primary-strong"
          >
            ট্রাভেল ডেস্কে যোগাযোগ করুন <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
