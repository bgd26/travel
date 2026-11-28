import type { CSSProperties } from "react";
import { hexToRgbTriplet, isHexColor, shade } from "@/lib/theme";
import type { SitePageKey, SitePageSettings } from "@/lib/types";

export interface SitePageDefinition {
  key: SitePageKey;
  label: string;
  path: string;
  /** Trail label shown after "Home /". */
  breadcrumb: string;
  description: string;
  /** Built-in badge text. Empty means the page shows its own live counts. */
  eyebrow: string;
  heading: string;
  subtitle: string;
}

/**
 * Top-level storefront pages whose banner, heading and accent colour can be
 * changed from the admin Pages screen. Detail pages are driven by their
 * catalogue record instead.
 */
export const SITE_PAGES: SitePageDefinition[] = [
  {
    key: "tours",
    label: "Tours",
    path: "/tours",
    breadcrumb: "হলিডে",
    description: "The holiday listing with search, filters and package cards.",
    eyebrow: "",
    heading: "হলিডে",
    subtitle:
      "গ্রুপ যাত্রা, প্রাইভেট ভ্রমণ আর পরিবারের ছুটি — স্পষ্ট দামে, আমাদের নিজের ডেস্কের পরিচালনায়।",
  },
  {
    key: "hotels",
    label: "Hotels",
    path: "/hotels",
    breadcrumb: "হোটেল",
    description: "The hotel listing with stay filters and nightly rates.",
    eyebrow: "",
    heading: "হোটেল",
    subtitle:
      "শহরের হোটেল, সমুদ্রতীরের রিসোর্ট আর পরিবারের জন্য উপযোগী থাকার জায়গা — আমাদের টিমের যাচাই করা, ট্রান্সফারসহ বুক করা যায়।",
  },
  {
    key: "visas",
    label: "Visa",
    path: "/visas",
    breadcrumb: "ভিসা",
    description: "Visa products, fees and processing times.",
    eyebrow: "",
    heading: "ভিসা",
    subtitle:
      "স্পষ্ট শর্ত, বাস্তবসম্মত প্রসেসিং সময় আর প্রতিটি আবেদনের জন্য ডকুমেন্ট চেকলিস্ট। ফাইল জমা থেকে সিদ্ধান্ত পর্যন্ত আমরাই তৈরি, যাচাই আর খোঁজ রাখি।",
  },
  {
    key: "hajj",
    label: "Hajj & Umrah",
    path: "/hajj-umrah",
    breadcrumb: "হজ্জ ও ওমরাহ",
    description: "Pilgrimage packages with departures and seat availability.",
    eyebrow: "",
    heading: "হজ্জ ও ওমরাহ — পুরো যাত্রায় পাশে আছি আমরা",
    subtitle:
      "গ্রুপ লিডার, হারামের কাছের হোটেল, কাগজপত্র তৈরি আর স্পষ্ট পেমেন্ট ধাপ। প্রথম ব্রিফিং থেকে ফিরতি ফ্লাইট পর্যন্ত আপনার পরিবারের পাশে থাকি।",
  },
  {
    key: "flights",
    label: "Flights",
    path: "/flights",
    breadcrumb: "ফ্লাইট",
    description: "Flight search, fare bands and the quote request form.",
    eyebrow: "ফ্লাইট ডেস্ক · ইকোনমি থেকে বিজনেস",
    heading: "ফ্লাইট — যত্নে সাজানো",
    subtitle:
      "একমুখী, যাওয়া-আসা বা মাল্টি-সিটি ফ্লাইট খুঁজে আনুমানিক ভাড়া দেখুন — তারপর আপনার হলিডে, হোটেল বা ভিসার ফাইল সামলানো একই টিম লাইভ অপশন নিশ্চিত করে দেবে।",
  },
  {
    key: "flightSearch",
    label: "Flight search",
    path: "/flights/search",
    breadcrumb: "ফ্লাইট খুঁজুন",
    description: "The flight search form, fare bands and quote request.",
    eyebrow: "একমুখী, যাওয়া-আসা বা মাল্টি-সিটি · সবার জন্য খোলা",
    heading: "ফ্লাইট খুঁজুন",
    subtitle:
      "একটি রুট বাছুন, ফিরতি যোগ করুন, অথবা মাল্টি-সিটি ভ্রমণ সাজান। আনুমানিক ভাড়া সঙ্গে সঙ্গে দেখুন, তারপর সার্চটি আমাদের ফ্লাইট ডেস্কে পাঠিয়ে লাইভ অপশন নিন। কোনো অ্যাকাউন্ট লাগবে না, পেমেন্টও নয়, বাধ্যবাধকতাও নেই।",
  },
  {
    key: "contact",
    label: "Contact",
    path: "/contact",
    breadcrumb: "যোগাযোগ",
    description: "The enquiry form and direct contact details.",
    eyebrow: "বাধ্যবাধকতাহীন কোট",
    heading: "কোথায় যেতে চান, আমাদের বলুন",
    subtitle:
      "কয়েকটি তথ্য দিন — একজন নির্দিষ্ট ভ্রমণ বিশেষজ্ঞ খালি সিট, বিকল্প আর স্পষ্ট হিসাবসহ কোট পাঠাবেন, সাধারণত এক কর্মদিবসের মধ্যে।",
  },
  {
    key: "plan",
    label: "Plan with AI",
    path: "/plan",
    breadcrumb: "ভ্রমণ পরিকল্পনা",
    description: "The guided trip planner and its form.",
    eyebrow: "গাইডেড ভ্রমণ পরিকল্পনা",
    heading: "ভ্রমণের কথা বলুন। বিশেষজ্ঞের যাচাই করা পরিকল্পনা পান।",
    subtitle:
      "আমাদের প্ল্যানার আপনার পছন্দের সঙ্গে মিলিয়ে দেয় সেই হলিডে, ফ্লাইট, হোটেল, ভিসা আর হজ্জ ও ওমরাহ প্যাকেজ, যা ডেস্ক এখনই নিশ্চিত করতে পারে। এটি একজন নির্দিষ্ট বিশেষজ্ঞের জন্য ফাইল তৈরি করে — তাই পাবেন ভেবেচিন্তে দেওয়া উত্তর, কোনো যান্ত্রিক জবাব নয়।",
  },
  {
    key: "portal",
    label: "Customer portal",
    path: "/portal",
    breadcrumb: "কাস্টমার পোর্টাল",
    description: "The customer portal preview page.",
    eyebrow: "কাস্টমার পোর্টাল",
    heading: "আপনার ভ্রমণ, এক জায়গায়।",
    subtitle:
      "বুকিং নম্বর আর মোবাইল নম্বর দিয়েই বুকিংয়ের অবস্থা, পেমেন্ট আর ডেস্কের আপডেট দেখে নিন — অফিসে ফোন করার দরকার নেই।",
  },
];

export const DETAIL_PAGES = [
  {
    label: "Tour detail",
    path: "/tours/[slug]",
    editor: "/admin/tours",
    note: "Banner and photo strip come from the tour package images.",
  },
  {
    label: "Hotel detail",
    path: "/hotels/[slug]",
    editor: "/admin/hotels",
    note: "Banner and photo strip come from the hotel package images.",
  },
  {
    label: "Visa detail",
    path: "/visas/[id]",
    editor: "/admin/visas",
    note: "Hero banner and photo strip come from the visa package images.",
  },
  {
    label: "Hajj package detail",
    path: "/hajj-umrah/[id]",
    editor: "/admin/hajj-umrah/packages",
    note: "Hero banner and photo strip come from the Hajj package images.",
  },
] as const;

export function isSitePageKey(value: unknown): value is SitePageKey {
  return typeof value === "string" && SITE_PAGES.some((page) => page.key === value);
}

export function sitePageDefinition(key: SitePageKey): SitePageDefinition {
  return SITE_PAGES.find((page) => page.key === key) ?? SITE_PAGES[0];
}

/** Saved copy, falling back to the built-in text when a field is blank. */
export function pageContent(key: SitePageKey, page: SitePageSettings) {
  const definition = sitePageDefinition(key);
  return {
    eyebrow: page.eyebrow.trim() || definition.eyebrow,
    heading: page.heading.trim() || definition.heading,
    subtitle: page.subtitle.trim() || definition.subtitle,
  };
}

export function hasPageBanner(page: SitePageSettings) {
  return Boolean(page.banner.imageUrl.trim());
}

/**
 * Per-page accent colour. An empty value means "use the site brand colour",
 * which the layout already provides.
 */
export function pageAccentStyle(page: SitePageSettings): CSSProperties | undefined {
  if (!isHexColor(page.accent)) return undefined;
  const accent = page.accent.trim().toLowerCase();
  return {
    "--primary": accent,
    "--primary-rgb": hexToRgbTriplet(accent),
    "--primary-strong": shade(accent, -18),
    "--primary-strong-rgb": hexToRgbTriplet(shade(accent, -18)),
  } as CSSProperties;
}
