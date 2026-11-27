import { BadgePercent, CalendarX2, Coins, CreditCard } from "lucide-react";
import { ui, type Lang } from "@/lib/i18n";

/**
 * The four promises the desk actually keeps, shown under the hero.
 * Nothing here depends on a rating or review score — there is no rating
 * field in the catalogue data, so the public site does not display one.
 */
export function TrustStrip({ lang = "bn" }: { lang?: Lang }) {
  const t = ui[lang];
  const ITEMS = [
    { title: t.trustPricesTitle, text: t.trustPricesText, icon: Coins },
    { title: t.trustBkashTitle, text: t.trustBkashText, icon: CreditCard },
    { title: t.trustDepositTitle, text: t.trustDepositText, icon: BadgePercent },
    { title: t.trustCancelTitle, text: t.trustCancelText, icon: CalendarX2 },
  ];

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ title, text, icon: Icon }) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold leading-tight text-ink">{title}</p>
                <p className="mt-1 text-[10.5px] leading-4 text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
