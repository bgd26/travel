"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { ui, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Working Bangla/English switcher. The choice is stored in a `site-lang`
 * cookie (one year) and the current route is refreshed so every
 * server-rendered string re-renders in the picked language. Bangla is the
 * default; English is used only when the cookie explicitly says "en".
 */
export function LanguageMenu({ lang = "bn", tone = "light" }: { lang?: Lang; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const t = ui[lang];

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  function choose(next: Lang) {
    setOpen(false);
    if (next === lang) return;
    document.cookie = `site-lang=${next}; path=/; max-age=31536000`;
    router.refresh();
  }

  const options: { value: Lang; label: string }[] = [
    { value: "bn", label: "বাংলা" },
    { value: "en", label: "English" },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.language}
        className={cn(
          "inline-flex items-center gap-1 rounded-full border px-2.5 py-2 text-[11.5px] font-semibold transition",
          tone === "dark"
            ? "border-white/25 text-white hover:bg-white/10"
            : "border-slate-200 text-slate-600 hover:border-slate-300 hover:text-ink",
        )}
      >
        <Globe2 className="h-3.5 w-3.5" /> {lang === "bn" ? "বাংলা" : "English"}
        <ChevronDown className={cn("h-3 w-3 transition", open && "rotate-180")} />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-[224px] rounded-2xl border border-slate-200 bg-white p-1.5 text-left shadow-[0_18px_50px_-20px_rgba(15,23,42,0.35)]"
        >
          <p className="px-2.5 pb-1 pt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">{t.language}</p>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={lang === option.value}
              onClick={() => choose(option.value)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-[12px] hover:bg-slate-50",
                lang === option.value ? "font-semibold text-ink" : "text-slate-600",
              )}
            >
              {option.label}
              {lang === option.value ? <Check className="h-3.5 w-3.5 text-primary" /> : null}
            </button>
          ))}
          <p className="mt-1 border-t border-slate-100 px-2.5 pb-1 pt-2 text-[10px] leading-4 text-slate-400">
            {t.pricesNote}
          </p>
        </div>
      ) : null}
    </div>
  );
}
