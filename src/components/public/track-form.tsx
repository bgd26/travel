"use client";

import { useActionState } from "react";
import { AlertCircle, Check, CircleAlert, MessageCircle, Search } from "lucide-react";
import { trackBookingAction, type TrackResult } from "@/app/(site)/track/actions";
import { ui, type Lang } from "@/lib/i18n";
import { formatMoney } from "@/lib/utils";
import { waLink } from "@/lib/site-facts";

const initialState: TrackResult = { state: "idle" };

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] text-ink outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20";
const labelClass = "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-wide text-slate-500";

function formatDate(value: string, lang: Lang) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function TrackForm({ lang = "bn", whatsapp = "" }: { lang?: Lang; whatsapp?: string }) {
  const t = ui[lang];
  const [state, formAction, pending] = useActionState(trackBookingAction, initialState);
  const booking = state.state === "found" ? state.booking : undefined;
  const chatHref = waLink("Assalamu Alaikum! I want to ask about my booking.", whatsapp);

  return (
    <div>
      <form action={formAction} className="space-y-3">
        <div>
          <label className={labelClass} htmlFor="track-ref">
            {t.trackRefLabel}
          </label>
          <input id="track-ref" name="ref" required placeholder="TB-000001" autoComplete="off" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="track-phone">
            {t.trackPhoneLabel}
          </label>
          <input
            id="track-phone"
            name="phone"
            required
            inputMode="tel"
            placeholder={t.trackPhonePlaceholder}
            autoComplete="tel"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-semibold text-white transition hover:bg-primary-strong disabled:opacity-60"
        >
          <Search className="h-4 w-4" />
          {pending ? t.trackSearching : t.trackButton}
        </button>
      </form>

      {state.state === "notfound" ? (
        <p className="mt-4 flex gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-[12px] leading-5 text-amber-800">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          {t.trackNotFound}
        </p>
      ) : null}
      {state.state === "error" ? (
        <p className="mt-4 flex gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-[12px] leading-5 text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {t.trackError}
        </p>
      ) : null}

      {booking ? (
        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[15px] font-bold text-ink">{booking.title}</p>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary">
              {booking.ref}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-slate-500">{booking.customerName}</p>

          {booking.special === "cancelled" ? (
            <p className="mt-3 rounded-xl bg-red-50 px-3 py-2.5 text-[12px] font-medium leading-5 text-red-700">
              {t.trackCancelled}
            </p>
          ) : booking.special === "onhold" ? (
            <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2.5 text-[12px] font-medium leading-5 text-amber-800">
              {t.trackOnHold}
            </p>
          ) : null}

          <ol className="mt-5 flex items-start">
            {t.trackSteps.map((label, index) => {
              const done = index < booking.step;
              const current = index === booking.step;
              return (
                <li key={label} className="relative flex flex-1 flex-col items-center text-center">
                  {index > 0 ? (
                    <span
                      className={`absolute right-1/2 top-3.5 h-0.5 w-full ${index <= booking.step ? "bg-primary" : "bg-slate-200"}`}
                      aria-hidden
                    />
                  ) : null}
                  <span
                    className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-bold ${
                      done || current
                        ? "border-primary bg-primary text-white"
                        : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                  </span>
                  <span
                    className={`mt-1.5 px-0.5 text-[10px] leading-4 ${current ? "font-bold text-ink" : "text-slate-500"}`}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-slate-50 px-2 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{t.trackTotal}</p>
              <p className="mt-1 text-[13px] font-bold text-ink">{formatMoney(booking.total, "BDT", 0)}</p>
            </div>
            <div className="rounded-xl bg-slate-50 px-2 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{t.trackPaid}</p>
              <p className="mt-1 text-[13px] font-bold text-emerald-600">{formatMoney(booking.paid, "BDT", 0)}</p>
            </div>
            <div className="rounded-xl bg-slate-50 px-2 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{t.trackDue}</p>
              <p className={`mt-1 text-[13px] font-bold ${booking.due > 0 ? "text-amber-600" : "text-ink"}`}>
                {formatMoney(booking.due, "BDT", 0)}
              </p>
            </div>
          </div>
          {booking.due <= 0 ? (
            <p className="mt-2 text-center text-[11.5px] font-medium text-emerald-600">{t.trackFullyPaid}</p>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-slate-500">
            <span>
              {t.trackTravelDate}: <span className="font-semibold text-ink">{formatDate(booking.startDate, lang)}</span>
            </span>
            <span>
              {t.trackTravellersLabel}: <span className="font-semibold text-ink">{booking.travelers}</span>
            </span>
          </div>

          <p className="mt-5 text-[12px] font-bold text-ink">{t.trackUpdates}</p>
          {booking.timeline.length ? (
            <ul className="mt-2 space-y-2.5">
              {booking.timeline.map((entry, index) => (
                <li key={index} className="flex gap-3 text-[12px] leading-5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/60" aria-hidden />
                  <span>
                    <span className="font-semibold text-ink">{entry.label}</span>
                    <span className="text-slate-400"> · {formatDate(entry.at, lang)}</span>
                    {entry.note ? <span className="block text-slate-500">{entry.note}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[12px] leading-5 text-slate-500">{t.trackNoUpdates}</p>
          )}

          <a
            href={chatHref}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:underline"
          >
            <MessageCircle className="h-4 w-4" />
            {t.trackHelp}
          </a>
        </div>
      ) : null}
    </div>
  );
}
