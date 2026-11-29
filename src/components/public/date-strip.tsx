"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

const BN_MONTHS = [
  "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন",
  "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র",
];
const EN_MONTHS = [
  "Boishakh", "Joishtho", "Asharh", "Srabon", "Bhadro", "Ashwin",
  "Kartik", "Agrahayan", "Poush", "Magh", "Falgun", "Choitro",
];
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const toBn = (value: number) => String(value).replace(/\d/g, (c) => BN_DIGITS[Number(c)]);

function dhakaParts(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { y: get("year"), m: get("month"), d: get("day") };
}

/** Bengali (Bangabda) date under the Bangladesh calendar rules: the year starts on 14 April. */
function bengaliDate(y: number, m: number, d: number) {
  const startYear = m > 4 || (m === 4 && d >= 14) ? y : y - 1;
  const febYear = startYear + 1;
  const leap = febYear % 4 === 0 && (febYear % 100 !== 0 || febYear % 400 === 0);
  const lengths = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, leap ? 30 : 29, 30];
  let diff = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(startYear, 3, 14)) / 86_400_000);
  let month = 0;
  while (diff >= lengths[month]) {
    diff -= lengths[month];
    month += 1;
  }
  return { year: startYear - 593, month, day: diff + 1 };
}

function buildLines(lang: Lang, now: Date) {
  const gregorian = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  const { y, m, d } = dhakaParts(now);
  const b = bengaliDate(y, m, d);
  const bengali =
    lang === "bn"
      ? `${toBn(b.day)} ${BN_MONTHS[b.month]} ${toBn(b.year)} বঙ্গাব্দ`
      : `${b.day} ${EN_MONTHS[b.month]} ${b.year} Bangabda`;

  const hijriParts = new Intl.DateTimeFormat(`${lang === "bn" ? "bn" : "en"}-u-ca-islamic`, {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).formatToParts(now);
  const hp = (type: string) => hijriParts.find((part) => part.type === type)?.value ?? "";
  // The month name in Arabic script as well — the transliteration alone is
  // hard to read at small sizes, especially on mobile.
  const arabicMonth = new Intl.DateTimeFormat("ar-u-ca-islamic", {
    timeZone: "Asia/Dhaka",
    month: "long",
  }).format(now);
  // The Intl era label is generic ("যুগ" in Bangla), so name the calendar explicitly.
  const hijri = `${hp("day")} ${hp("month")} (${arabicMonth}) ${hp("year")}${lang === "bn" ? " হিজরি" : " AH"}`;

  return { gregorian, bengali, hijri };
}

/**
 * Slim live date bar at the very top of every public page: today's date in
 * the English (Gregorian), Bangla (Bangabda) and Arabic (Hijri) calendars,
 * always on Bangladesh time, refreshed every minute.
 */
export function DateStrip({ lang }: { lang: Lang }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const { gregorian, bengali, hijri } = buildLines(lang, now);

  return (
    <div style={{ background: "var(--footer-bg)", color: "#ffffff" }}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-y-1 px-4 py-2 text-center text-[12px] font-medium sm:flex-row sm:flex-wrap sm:gap-x-3 sm:gap-y-0.5 sm:py-1.5 sm:text-[11.5px] lg:px-8">
        <span>{gregorian}</span>
        <span aria-hidden="true" className="hidden opacity-40 sm:inline">|</span>
        <span>{bengali}</span>
        <span aria-hidden="true" className="hidden opacity-40 sm:inline">|</span>
        <span>{hijri}</span>
      </div>
    </div>
  );
}
