import Link from "next/link";
import { applyTitleOverrides } from "@/lib/editable-titles";
import {
  ArrowRight,
  BadgePercent,
  CalendarX2,
  Coins,
  CreditCard,
  FileCheck2,
  FileText,
  Hotel,
  Landmark,
  MessageCircle,
  Moon,
  Phone,
  Plane,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { HolidayShowcase } from "@/components/public/holiday-showcase";
import { TravelSearch, type HajjOption } from "@/components/public/travel-search";
import { TrustStrip } from "@/components/public/trust-strip";
import { getPublicDatabase } from "@/lib/db/public";
import { getLang, tpl, ui } from "@/lib/i18n";
import { listCatalogCovers, listProductImages } from "@/lib/media";
import { toMediaDisplayUrl } from "@/lib/media-url";
import { VISA_COUNTRIES, packageDays, waLink } from "@/lib/site-facts";
import type { HajjPackage } from "@/lib/types";
import { cn, formatMoney, titleCase } from "@/lib/utils";

export default async function HomePage() {
  const [db, lang] = await Promise.all([getPublicDatabase(), getLang()]);
  const t = applyTitleOverrides(ui[lang], db.settings.appearance.titles, lang);

  const HERO_POINTS = [
    { icon: ShieldCheck, text: t.heroPointEnquiryOnly },
    { icon: Coins, text: t.heroPointPricesBdt },
    { icon: BadgePercent, text: t.heroPointDeposit },
  ];

  const SERVICES = [
    { title: t.serviceFlightsTitle, text: t.serviceFlightsText, href: "/flights", cta: t.serviceFlightsCta, icon: Plane },
    { title: t.serviceHotelsTitle, text: t.serviceHotelsText, href: "/hotels", cta: t.serviceHotelsCta, icon: Hotel },
    { title: t.serviceVisaTitle, text: t.serviceVisaText, href: "/visas", cta: t.serviceVisaCta, icon: FileCheck2 },
  ];

  const HAJJ_GROUPS: { kind: HajjPackage["kind"]; label: string }[] = [
    { kind: "ramadan_umrah", label: t.kindRamadanUmrah },
    { kind: "umrah", label: t.kindUmrah },
    { kind: "hajj", label: t.kindHajj },
  ];

  const MILESTONES = [
    { percent: "30%", text: t.milestone1 },
    { percent: "40%", text: t.milestone2 },
    { percent: "30%", text: t.milestone3 },
  ];

  const STEPS = t.stepTitles.map((title, index) => ({ title, text: t.stepTexts[index] }));

  const POLICY_CARDS = [
    { title: t.policyBookingTitle, href: "/policies#booking", icon: FileText, points: t.policyBookingPoints },
    { title: t.policyPaymentTitle, href: "/policies#payment", icon: Wallet, points: t.policyPaymentPoints },
    { title: t.policyCancelTitle, href: "/policies#cancellation", icon: CalendarX2, points: t.policyCancelPoints },
  ];

  const settings = db.settings;
  const appearance = settings.appearance;
  const banner = appearance.banner;
  const bannerImage = toMediaDisplayUrl(banner.imageUrl);
  const hasBanner = Boolean(bannerImage);
  const homepage = settings.homepage;
  const heroText = {
    eyebrow: lang === "bn" ? homepage.eyebrowBn || homepage.eyebrow : homepage.eyebrow,
    headline: lang === "bn" ? homepage.headlineBn || homepage.headline : homepage.headline,
    highlight: lang === "bn" ? homepage.highlightBn || homepage.highlight : homepage.highlight,
    subtitle: lang === "bn" ? homepage.subtitleBn || homepage.subtitle : homepage.subtitle,
    primaryLabel: lang === "bn" ? homepage.primaryLabelBn || homepage.primaryLabel : homepage.primaryLabel,
    secondaryLabel: lang === "bn" ? homepage.secondaryLabelBn || homepage.secondaryLabel : homepage.secondaryLabel,
  };
  const sections = appearance.sections;
  const gallery = settings.gallery;
  const alignCenter = banner.align === "center";
  const heroPad = banner.height === "compact" ? "py-8" : banner.height === "tall" ? "py-16 sm:py-20" : "py-12";
  const whatsapp = appearance.brand.whatsapp || settings.phone;

  const tours = db.tours.filter((tour) => tour.status === "active");
  const tourCovers = Object.fromEntries(await listCatalogCovers("tour"));
  for (const image of await listProductImages("tour")) {
    if (!tourCovers[image.entityId]) tourCovers[image.entityId] = image.url;
  }
  const visas = db.visas.filter((visa) => visa.status === "active");
  const hotels = db.hotels.filter((hotel) => hotel.status === "publish");
  const hajjPackages = db.hajjPackages.filter((pkg) => pkg.status === "active");

  const visaCountries = Array.from(new Set(visas.map((visa) => visa.country))).sort();
  const hotelLocations = Array.from(new Set(hotels.map((hotel) => hotel.location))).sort();
  const holidayDestinations = Array.from(new Set(tours.map((tour) => tour.destination))).sort();

  const hajjOptions: HajjOption[] = hajjPackages.map((pkg) => ({
    id: pkg.id,
    title: pkg.title,
    days: packageDays(pkg.departureDate, pkg.returnDate),
    price: pkg.price,
  }));

  const hajjGroups = HAJJ_GROUPS.map((group) => ({
    ...group,
    packages: hajjPackages
      .filter((pkg) => pkg.kind === group.kind)
      .sort((a, b) => a.price - b.price),
  })).filter((group) => group.packages.length);

  return (
    <>
      {hasBanner ? (
        // Start the hero image download before anything else on the page.
        <link rel="preload" as="image" href={bannerImage} fetchPriority="high" />
      ) : null}
      {/* Hero + tabbed WhatsApp enquiry widget */}
      <section
        className={cn(
          "relative overflow-hidden border-b border-slate-200",
          hasBanner ? "text-white" : "bg-gradient-to-b from-primary/12 via-page to-white",
        )}
      >
        {hasBanner ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bannerImage} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0" style={{ background: `rgba(15, 23, 42, ${Math.max(banner.overlay, 62) / 100})` }} />
          </>
        ) : (
          <>
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          </>
        )}

        <div className={cn("relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", heroPad)}>
          <div className={cn("max-w-3xl", alignCenter ? "mx-auto text-center" : "text-left")}>
            {homepage.eyebrow ? (
              <p className="mb-4">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em]",
                    hasBanner ? "border-white/25 bg-white/10 text-white" : "border-primary/20 bg-primary/5 text-primary",
                  )}
                >
                  {heroText.eyebrow}
                </span>
              </p>
            ) : null}
            <h1
              className={cn(
                "text-[32px] font-bold leading-[1.08] tracking-tight sm:text-[46px]",
                hasBanner ? "text-white" : "text-ink",
              )}
            >
              {heroText.headline}{" "}
              {heroText.highlight ? <span className="text-accent">{heroText.highlight}</span> : null}
            </h1>
            <p
              className={cn(
                "mt-4 max-w-2xl text-[13.5px] leading-7 sm:text-[14.5px]",
                alignCenter && "mx-auto",
                hasBanner ? "text-white/85" : "text-slate-600",
              )}
            >
              {heroText.subtitle}
            </p>
            {heroText.primaryLabel || heroText.secondaryLabel ? (
              <div className={cn("mt-6 flex flex-wrap gap-2", alignCenter ? "justify-center" : "justify-start")}>
                {heroText.primaryLabel ? (
                  <Link
                    href={homepage.primaryHref || "/tours"}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
                  >
                    {heroText.primaryLabel} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
                {heroText.secondaryLabel ? (
                  <Link
                    href={homepage.secondaryHref || "/contact"}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12px] font-semibold transition",
                      hasBanner
                        ? "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-primary/30 hover:text-primary",
                    )}
                  >
                    {heroText.secondaryLabel}
                  </Link>
                ) : null}
              </div>
            ) : null}
            <div className={cn("mt-5 flex flex-wrap items-center gap-2", alignCenter ? "justify-center" : "justify-start")}>
              {HERO_POINTS.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                    hasBanner
                      ? "border-white/25 bg-white/10 text-white backdrop-blur"
                      : "border-primary/15 bg-white text-slate-600 shadow-sm",
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", hasBanner ? "text-emerald-300" : "text-emerald-500")} /> {text}
                </span>
              ))}
            </div>
          </div>

          {banner.showSearch ? (
            <div className="mx-auto mt-7 max-w-5xl text-left">
              <TravelSearch
                hotelLocations={hotelLocations}
                holidayDestinations={holidayDestinations}
                visaCountries={visaCountries}
                hajjPackages={hajjOptions}
                whatsapp={whatsapp}
                lang={lang}
              />
            </div>
          ) : null}
        </div>
      </section>

      {sections.offers ? <TrustStrip lang={lang} /> : null}

      {/* Holidays */}
      {sections.featuredTours ? (
      <section className="border-b border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.holidaysEyebrow}</p>
              <h2 className="mt-1.5 text-[26px] font-bold tracking-tight text-ink">
                {tpl(t.holidaysHeading, { count: tours.length })}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-slate-500">
                {t.holidaysSubtext}
              </p>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
            >
              {t.viewAllPackages} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <HolidayShowcase tours={tours} total={tours.length} covers={tourCovers} lang={lang} />
        </div>
      </section>
      ) : null}

      {/* One travel desk */}
      {sections.services ? (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.servicesEyebrow}</p>
            <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">{t.servicesHeading}</h2>
            <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
              {t.servicesSubtext}
            </p>
          </div>
          {sections.stats ? (
          <div className="flex gap-6">
            {[
              { value: tours.length, label: t.statHolidays },
              { value: hotels.length, label: t.statHotels },
              { value: VISA_COUNTRIES.length, label: t.statVisaCountries },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-[24px] font-bold leading-none text-ink">{stat.value}</p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
          ) : null}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, text, href, cta, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold text-ink group-hover:text-primary">{title}</h3>
              <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{text}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary">
                {cta} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>
      ) : null}

      {/* Hajj & Umrah */}
      {sections.pilgrimage && hajjGroups.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07332a] via-[#0a4a3b] to-[#0b6b4f] px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-emerald-300/20" />
            <div className="absolute -bottom-24 right-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-100">
                <Landmark className="h-3 w-3" /> {t.navHajj}
              </span>
              <h2 className="mt-3 max-w-xl text-[26px] font-bold leading-tight sm:text-[30px]">
                {t.hajjHeading}
              </h2>
              <p className="mt-2 max-w-xl text-[12.5px] leading-6 text-emerald-100/80">
                {t.hajjSubtext}
              </p>
              <p className="mt-2 max-w-xl text-[12px] leading-6 text-emerald-100/70">
                {t.hajjSubtext2}
              </p>

              <div className="mt-7 grid gap-6 lg:grid-cols-2">
                {hajjGroups.map((group) => (
                  <div key={group.kind}>
                    <h3 className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wide text-emerald-100">
                      {group.kind === "hajj" ? <Landmark className="h-4 w-4" /> : <Moon className="h-4 w-4" />} {group.label}
                    </h3>
                    <div className="mt-3 space-y-2">
                      {group.packages.map((pkg) => {
                        const days = packageDays(pkg.departureDate, pkg.returnDate);
                        const tierLabel =
                          pkg.tier && !pkg.title.toLowerCase().includes(pkg.tier.toLowerCase()) ? ` · ${titleCase(pkg.tier)}` : "";
                        return (
                          <div
                            key={pkg.id}
                            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13px] font-semibold">{pkg.title}</p>
                              <p className="text-[10.5px] text-emerald-100/70">
                                {days ? `${days} ${t.days}` : t.durationOnEnquiry}{tierLabel}
                              </p>
                            </div>
                            <p className="text-[13px] font-bold">
                              <span className="mr-1 text-[9.5px] font-medium uppercase tracking-wide text-emerald-100/70">{t.perPilgrim}</span>
                              {formatMoney(pkg.price, "BDT", 0)}
                            </p>
                            <a
                              href={waLink(
                                `Assalamu Alaikum! I want to enquire about the package "${pkg.title}" (${days} days, ${formatMoney(pkg.price, "BDT", 0)} per pilgrim).`,
                                whatsapp,
                              )}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-emerald-900 transition hover:bg-emerald-50"
                            >
                              <MessageCircle className="h-3 w-3" /> {t.enquire}
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
                <h3 className="text-[14px] font-bold">{t.milestonesHeading}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {MILESTONES.map((milestone) => (
                    <div key={milestone.percent + milestone.text} className="rounded-xl bg-white/10 px-4 py-3.5">
                      <p className="text-[20px] font-bold leading-none">{milestone.percent}</p>
                      <p className="mt-1.5 text-[11px] leading-5 text-emerald-100/80">{milestone.text}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11.5px] leading-5 text-emerald-100/75">
                  {t.milestonesNote}
                </p>
                <Link
                  href="/hajj-umrah"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11.5px] font-semibold text-emerald-900 transition hover:bg-emerald-50"
                >
                  {t.viewAllHajj} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Visa grid */}
      {sections.visas ? (
      <section className="border-y border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.navVisaServices}</p>
            <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
              {tpl(t.visaHeading, { count: VISA_COUNTRIES.length })}
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
              {t.visaSubtext}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {VISA_COUNTRIES.map((country) => (
              <Link
                key={country.name}
                href={`/visas?country=${encodeURIComponent(country.name)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12px] font-semibold text-slate-700 transition hover:border-primary/30 hover:text-primary"
              >
                {country.name}
                {country.note ? (
                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-700">
                    {country.note}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-[11.5px] leading-5 text-slate-500">
            {t.visaNote}
          </p>
          <Link
            href="/contact?interest=Visa%20service"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
          >
            {t.startVisaEnquiry} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
      ) : null}

      {/* Gallery */}
      {sections.gallery && gallery.length ? (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.galleryEyebrow}</p>
            <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">{homepage.galleryTitle}</h2>
            <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">{homepage.gallerySubtitle}</p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image) => (
              <figure
                key={image.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={toMediaDisplayUrl(image.url)}
                  alt={image.alt || image.caption}
                  loading="lazy"
                  className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                {image.caption ? (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent px-4 pb-3 pt-8 text-[11.5px] font-semibold text-white">
                    {image.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* How booking works */}
      {sections.tips ? (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.stepsEyebrow}</p>
          <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">{t.stepsHeading}</h2>
          <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
            {t.stepsSubtext}
          </p>
        </div>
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
      </section>
      ) : null}

      {/* Policies summary */}
      <section className="border-y border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">{t.navPolicies}</p>
              <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">{t.policiesHeading}</h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-slate-500">
                {t.policiesSubtext}
              </p>
            </div>
            <Link href="/policies" className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-primary hover:underline">
              {t.readFullPolicies} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {POLICY_CARDS.map(({ title, href, icon: Icon, points }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-[13.5px] font-semibold text-ink group-hover:text-primary">{title}</h3>
                <ul className="mt-2 space-y-1.5">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[11.5px] leading-5 text-slate-500">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
            <CreditCard className="h-3.5 w-3.5 text-emerald-500" /> {t.policiesDepositNote}
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      {sections.cta ? (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-primary/15 bg-gradient-to-r from-primary/10 via-white to-accent/10 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="max-w-xl text-[24px] font-bold tracking-tight text-ink">{t.ctaHeading}</h2>
            <p className="mt-1.5 max-w-xl text-[12px] leading-5 text-slate-500">
              {t.ctaSubtext} {settings.officeHours}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={waLink("Assalamu Alaikum! I want to ask about a trip.", whatsapp)}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
            >
              <MessageCircle className="h-3.5 w-3.5" /> {t.whatsappUs}
            </a>
            <a
              href={`tel:${settings.phone.replace(/[\s-]/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
            >
              <Phone className="h-3.5 w-3.5" /> {t.call} {settings.phone}
            </a>
          </div>
        </div>
      </section>
      ) : null}
    </>
  );
}
