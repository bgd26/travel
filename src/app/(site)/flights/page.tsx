import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Headphones,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Search,
  Ticket,
  Users,
} from "lucide-react";
import { FlightSearchForm } from "@/components/public/flight-search-form";
import { InquiryForm } from "@/components/public/inquiry-form";
import { PageBanner } from "@/components/public/page-banner";
import { getPublicSettings } from "@/lib/db/public";
import { pageAccentStyle, pageContent } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: "Flights",
  description:
    "Flight quotes, routing advice and ticketing support from BGD26 Tours & Travels. Economy, business, group and multi-city itineraries handled by a real travel desk.",
};

const SERVICES = [
  {
    title: "ভাড়ার কোট ও রুটের পরামর্শ",
    text: "রুট আর তারিখ বলুন। শুধু সবচেয়ে কম ভাড়া নয় — বাস্তবসম্মত সংযোগ, ব্যাগেজ সুবিধা আর মোট যাত্রার সময় মিলিয়ে দেখি।",
    icon: Plane,
  },
  {
    title: "মাল্টি-সিটি ও জটিল রুট",
    text: "একাধিক এয়ারলাইনের জটিল ভ্রমণসূচি — টাকা দেওয়ার আগেই প্রতিটি সংযোগ আর ব্যাগেজের নিয়ম স্পষ্ট করে দেওয়া হয়।",
    icon: Route,
  },
  {
    title: "গ্রুপ ও কর্পোরেট ভ্রমণ",
    text: "পরিবার, ট্যুর গ্রুপ আর কোম্পানির ভ্রমণের জন্য সিট ধরে রাখা, একসঙ্গে ইনভয়েস আর যাত্রীদের নামের তালিকা।",
    icon: Users,
  },
  {
    title: "তারিখ বদল ও রিফান্ড",
    text: "তারিখ বদল, নাম সংশোধন আর রিফান্ডের আবেদন — টিকিট কেটে দেওয়া একই টিমই খোঁজ রাখে।",
    icon: Ticket,
  },
  {
    title: "বিঘ্ন ঘটলে সহায়তা",
    text: "সময়সূচি বদলালে বা সংযোগ ফ্লাইট ছুটে গেলে, আবার বুকিংয়ের বিকল্প আর এয়ারলাইনের সঙ্গে যোগাযোগে সাহায্য করি।",
    icon: Headphones,
  },
  {
    title: "ভিসার সঙ্গে মিলিয়ে পরিকল্পনা",
    text: "দুটোই আমাদের কাছে বুক করা হলে, ভিসার ফাইলের পাশাপাশি ট্রানজিটের নিয়ম, আগমন কার্ড আর সংযোগের শর্তও যাচাই করা হয়।",
    icon: ShieldCheck,
  },
];

const STEPS = [
  { title: "রুটটি জানান", text: "কোথা থেকে, কোথায়, তারিখ, যাত্রী আর তারিখে ছাড় দেওয়ার সুযোগ আছে কি না — পাঠিয়ে দিন। একমুখী কোটের জন্য মূল তথ্যগুলোই যথেষ্ট।" },
  { title: "স্পষ্ট বিকল্প দেখুন", text: "ভাড়ার নিয়ম, ব্যাগেজ আর টাকায় মোট দামসহ দুই-তিনটি বাস্তবসম্মত ভ্রমণসূচি পাঠাই।" },
  { title: "অনুমোদন দিন, টিকিট নিন", text: "পছন্দ নিশ্চিত করুন, আপনার সুবিধামতো মাধ্যমে পেমেন্ট করুন — ই-টিকিট আর ইনভয়েস একসঙ্গে পেয়ে যাবেন।" },
  { title: "নিশ্চিন্তে ভ্রমণ করুন", text: "আমাদের ডেস্কের নম্বর হাতের কাছে রাখুন। সময়সূচি বদল বা বিঘ্ন ঘটলে বুকিং করা টিমই সামলাবে।" },
];

const FAQS = [
  {
    question: "ট্যুর বা ভিসা ছাড়া শুধু ফ্লাইট বুক করা যাবে?",
    answer: "হ্যাঁ, যাবে। শুধু ফ্লাইটের বুকিংও স্বাগতম। ভাড়া জানাই, নিয়ম বুঝিয়ে দিই, আপনি অনুমোদন দিলেই টিকিট কেটে দিই।",
  },
  {
    question: "গ্রুপ বুকিং করা যায়?",
    answer: "হ্যাঁ। পরিবারের গ্রুপ, হজ্জ ও ওমরাহের গ্রুপ আর কর্পোরেট ভ্রমণ — সিট ধরে রাখা আর একসঙ্গে ইনভয়েসসহ সব সামলাই।",
  },
  {
    question: "এয়ারলাইন সময়সূচি বদলালে কী হবে?",
    answer: "আমরা বুকিংয়ের খোঁজ রাখি এবং নতুন সময় ও আবার বুকিংয়ের বিকল্প জানিয়ে দিই। ভাড়ার পার্থক্য থাকলে তা এয়ারলাইনের নীতিমালা অনুযায়ী হয়।",
  },
  {
    question: "সার্চে দেখানো ভাড়া কি লাইভ দাম?",
    answer:
      "না। সার্চে রুট, কেবিন আর ভ্রমণের ধরন অনুযায়ী একটি আনুমানিক ধারণা দেওয়া হয়, যাতে আপনি পরিকল্পনা করতে পারেন। ভাড়া প্রতিনিয়ত বদলায়, তাই সিদ্ধান্তের আগে ডেস্ক বর্তমান দাম, ট্যাক্স আর নিয়ম নিশ্চিত করে — আপনি যে কোট অনুমোদন করবেন, ঠিক ততটাই পরিশোধ করবেন।",
  },
];

export default async function FlightsPage() {
  const settings = await getPublicSettings();
  const pageSettings = settings.pages.flights;
  const hero = pageContent("flights", pageSettings);

  return (
    <div style={pageAccentStyle(pageSettings)}>
      <section
        className="relative overflow-hidden border-b border-slate-200 text-white"
        style={{ background: "linear-gradient(135deg, #042f5c 0%, rgb(var(--primary-rgb)) 55%, #0e9bd8 100%)" }}
      >
        <PageBanner page={pageSettings} />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-[10.5px] text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">হোম</Link>
            <span>/</span>
            <span className="text-white/90">ফ্লাইট</span>
          </nav>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                <Plane className="h-3 w-3" /> {hero.eyebrow}
              </span>
              <h1 className="mt-3 max-w-2xl text-[32px] font-bold leading-tight tracking-tight sm:text-[40px]">{hero.heading}</h1>
              <p className="mt-3 max-w-2xl text-[12.5px] leading-6 text-white/80">
                {hero.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="#flight-search" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[12px] font-semibold text-slate-900 shadow-sm transition hover:bg-white/90">
                  ফ্লাইট খুঁজুন <Search className="h-3.5 w-3.5" />
                </Link>
                <Link href="#flight-enquiry" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-[12px] font-semibold text-white backdrop-blur transition hover:bg-white/20">
                  ভাড়ার কোট চান <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur">
                <CalendarClock className="h-4 w-4 text-sky-200" />
                <p className="mt-1.5 text-[9.5px] uppercase tracking-wide text-white/60">কোটের সময়</p>
                <p className="text-[15px] font-bold text-white">একই কর্মদিবসে</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur">
                <BadgeCheck className="h-4 w-4 text-emerald-200" />
                <p className="mt-1.5 text-[9.5px] uppercase tracking-wide text-white/60">ভাড়ার নিয়ম</p>
                <p className="text-[15px] font-bold text-white">আগেই বুঝিয়ে দেওয়া হয়</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur">
                <Headphones className="h-4 w-4 text-violet-200" />
                <p className="mt-1.5 text-[9.5px] uppercase tracking-wide text-white/60">সহায়তা</p>
                <p className="text-[15px] font-bold text-white">নির্দিষ্ট বিশেষজ্ঞ</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-white" />
                <p className="mt-1.5 text-[9.5px] uppercase tracking-wide text-white/60">টিকিটিং</p>
                <p className="text-[15px] font-bold text-white">ইনভয়েসসহ</p>
              </div>
            </div>
          </div>
        </div>

        <div id="flight-search" className="relative mx-auto max-w-7xl scroll-mt-20 px-4 pb-9 sm:px-6 lg:px-8">
          <FlightSearchForm />
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-white/60">
            <span>সবার জন্য খোলা — লগইন লাগবে না।</span>
            <span className="hidden sm:inline">·</span>
            <span>ভাড়া আনুমানিক মাত্র; টিকিট কাটার আগে ডেস্ক লাইভ দাম নিশ্চিত করে।</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">একটাই ভ্রমণ ডেস্ক</p>
          <h2 className="mt-1.5 text-[26px] font-bold tracking-tight text-ink">আমাদের ফ্লাইট ডেস্ক যা যা সামলায়</h2>
          <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
            সাধারণ ঢাকা–দুবাই যাওয়া-আসা থেকে মাল্টি-সিটি গ্রুপ ভ্রমণ — প্রতিটি বুকিং ইস্যুর আগে একজন মানুষ যাচাই করেন।
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, text, icon: Icon }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold text-ink">{title}</h3>
              <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">কীভাবে কাজ করে</p>
              <h2 className="mt-1.5 text-[26px] font-bold tracking-tight text-ink">রুট থেকে টিকিট — চার ধাপে</h2>
              <p className="mt-2 max-w-md text-[12.5px] leading-6 text-slate-500">
                ভ্রমণসূচি, ভাড়ার নিয়ম আর চূড়ান্ত পরিমাণ না দেখা পর্যন্ত আমরা পেমেন্ট নিই না। পছন্দ না হলে আবার খুঁজি।
              </p>
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 text-[11.5px] leading-5 text-slate-600">
                <p className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>
                    আমাদের কাছে ট্যুর, হোটেল বা ভিসাও বুক করছেন? জিজ্ঞাসায় জানিয়ে দিন — ফ্লাইটের সময় বাকি ভ্রমণসূচির সঙ্গে মিলিয়ে দেব।
                  </span>
                </p>
              </div>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {STEPS.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                    {index + 1}
                  </span>
                  <h3 className="mt-2.5 text-[13px] font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="flight-enquiry" className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:px-8">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">ভাড়ার কোট</p>
          <h2 className="mt-1.5 text-[26px] font-bold tracking-tight text-ink">কোথায় উড়ছেন, আমাদের বলুন</h2>
          <p className="mt-1.5 max-w-xl text-[12.5px] leading-6 text-slate-500">
            রুট, ভ্রমণের তারিখ, যাত্রীর সংখ্যা আর তারিখে ছাড়ের সুযোগ থাকলে তা জানান। একজন বিশেষজ্ঞ বাস্তবসম্মত বিকল্প আর ভাড়ার পূর্ণ শর্তসহ উত্তর দেবেন।
          </p>

          <div className="mt-5 space-y-3">
            {[
              "ভ্রমণসূচি আর ভাড়া অনুমোদন না করা পর্যন্ত কোনো পেমেন্ট নয়।",
              "টিকিট কাটার আগেই ব্যাগেজ, ট্রানজিট আর বদলের নিয়ম বুঝিয়ে দেওয়া হয়।",
              "টাকায় কোট, এয়ারলাইন আর রুটের নাম স্পষ্টভাবে উল্লেখ থাকে।",
            ].map((item) => (
              <p key={item} className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {item}
              </p>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-[11.5px] leading-5 text-slate-600">
            <p className="font-semibold text-ink">কথা বলতে চান?</p>
            <p className="mt-1">
              Call <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="font-medium text-primary hover:underline">{settings.phone}</a>{" "}
              অথবা ইমেইল <a href={`mailto:${settings.email}`} className="font-medium text-primary hover:underline">{settings.email}</a>। অফিস সময়
              শনিবার–বৃহস্পতিবার, সকাল ৯টা – সন্ধ্যা ৭টা।
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <h3 className="text-[15px] font-semibold text-ink">ফ্লাইট নিয়ে সাধারণ প্রশ্ন</h3>
            {FAQS.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer list-none text-[12.5px] font-semibold text-ink marker:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {faq.question}
                    <span className="text-slate-300 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-2 text-[11.5px] leading-6 text-slate-500">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[16px] font-bold text-ink">ফ্লাইটের কোট চান</h2>
          <p className="mt-1 text-[11.5px] text-slate-500">একজন বিশেষজ্ঞ এক কর্মদিবসের মধ্যে উত্তর দেবেন।</p>
          <div className="mt-5">
            <InquiryForm defaultInterest="Flights" />
          </div>
        </div>
      </section>
    </div>
  );
}
