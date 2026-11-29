"use client";

import { useState } from "react";
import { FileCheck2, Hotel, Landmark, MessageCircle, Palmtree, Plane, Search } from "lucide-react";
import { tpl, ui, type Lang } from "@/lib/i18n";
import { waLink } from "@/lib/site-facts";
import { cn, formatMoney } from "@/lib/utils";

type TabKey = "holidays" | "flights" | "hotels" | "visa" | "hajj";

export type HajjOption = { id: string; title: string; days: number; price: number };

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-[12.5px] font-medium text-ink outline-none transition focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/10";
const labelClass = "mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500";
const buttonClass =
  "inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-6 text-[12.5px] font-semibold text-white shadow-sm transition hover:bg-primary-strong lg:w-auto";

function monthLabel(value: string) {
  if (!value) return "Not decided yet";
  const date = new Date(`${value}-01T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function dateLabel(value: string) {
  if (!value) return "Not decided yet";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/**
 * OTA-style tabbed enquiry widget. The desk takes no payment online, so every
 * tab ends the same way: WhatsApp opens with the request pre-filled, and a
 * specialist replies with live availability and a written quote.
 */
export function TravelSearch({
  hotelLocations,
  holidayDestinations,
  visaCountries,
  hajjPackages = [],
  whatsapp = "",
  className,
  lang = "bn",
}: {
  hotelLocations: string[];
  holidayDestinations: string[];
  visaCountries: string[];
  hajjPackages?: HajjOption[];
  whatsapp?: string;
  className?: string;
  lang?: Lang;
}) {
  const t = ui[lang];
  const TABS: { key: TabKey; label: string; icon: typeof Palmtree }[] = [
    { key: "flights", label: t.serviceFlightsTitle, icon: Plane },
    { key: "holidays", label: t.navHolidays, icon: Palmtree },
    { key: "hotels", label: t.serviceHotelsTitle, icon: Hotel },
    { key: "visa", label: t.navVisa, icon: FileCheck2 },
    { key: "hajj", label: t.navHajj, icon: Landmark },
  ];
  const [tab, setTab] = useState<TabKey>("flights");

  const [holidayDestination, setHolidayDestination] = useState("");
  const [holidayMonth, setHolidayMonth] = useState("");
  const [holidayTravellers, setHolidayTravellers] = useState("2 adults");

  const [flightFrom, setFlightFrom] = useState("");
  const [flightTo, setFlightTo] = useState("");
  const [flightDepart, setFlightDepart] = useState("");
  const [flightReturn, setFlightReturn] = useState("");
  const [flightPassengers, setFlightPassengers] = useState("1 adult");
  const [flightCabin, setFlightCabin] = useState("Economy");
  const [flightTripType, setFlightTripType] = useState<"oneway" | "round" | "multi">("round");
  const [flightTransit, setFlightTransit] = useState("Any (cheapest first)");
  const [flightLegs, setFlightLegs] = useState<{ from: string; to: string; date: string }[]>([
    { from: "", to: "", date: "" },
    { from: "", to: "", date: "" },
  ]);

  function updateLeg(index: number, field: "from" | "to" | "date", value: string) {
    setFlightLegs((legs) => legs.map((leg, i) => (i === index ? { ...leg, [field]: value } : leg)));
  }

  const [hotelPlace, setHotelPlace] = useState("");
  const [hotelCheckIn, setHotelCheckIn] = useState("");
  const [hotelCheckOut, setHotelCheckOut] = useState("");
  const [hotelRooms, setHotelRooms] = useState("1 room");
  const [hotelGuests, setHotelGuests] = useState("2 guests");

  const [visaCountry, setVisaCountry] = useState("");
  const [visaApplicants, setVisaApplicants] = useState("1 applicant");
  const [visaDate, setVisaDate] = useState("");

  const [hajjPackageId, setHajjPackageId] = useState("");
  const [hajjPilgrims, setHajjPilgrims] = useState("1 pilgrim");

  function openWhatsApp(lines: string[]) {
    window.open(waLink(lines.join("\n"), whatsapp), "_blank", "noopener,noreferrer");
  }

  function submitHolidays(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! I would like holiday quotes from BGD26 Tours & Travels.",
      `Destination: ${holidayDestination || "Please advise me"}`,
      `Travel month: ${monthLabel(holidayMonth)}`,
      `Travellers: ${holidayTravellers}`,
    ]);
  }

  function submitFlights(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const tripTypeLabel =
      flightTripType === "oneway" ? "One way" : flightTripType === "multi" ? "Multi-city" : "Round trip";
    const lines = ["Assalamu Alaikum! Please check flight fares for me.", `Trip type: ${tripTypeLabel}`];
    if (flightTripType === "multi") {
      flightLegs.forEach((leg, index) => {
        lines.push(`Flight ${index + 1}: ${leg.from || "—"} to ${leg.to || "—"} — ${dateLabel(leg.date)}`);
      });
    } else {
      lines.push(`Flying from: ${flightFrom || "—"}`);
      lines.push(`Flying to: ${flightTo || "—"}`);
      lines.push(`Departure date: ${dateLabel(flightDepart)}`);
      if (flightTripType === "round") {
        lines.push(`Return date: ${flightReturn ? dateLabel(flightReturn) : "Not decided yet"}`);
      }
    }
    lines.push(`Passengers: ${flightPassengers}`);
    lines.push(`Cabin: ${flightCabin}`);
    lines.push(`Transit: ${flightTransit}`);
    openWhatsApp(lines);
  }

  function openLiveFlights() {
    let query: string;
    if (flightTripType === "multi") {
      const legs = flightLegs
        .filter((leg) => leg.from || leg.to)
        .map((leg) => `from ${leg.from || "?"} to ${leg.to || "?"}${leg.date ? ` on ${leg.date}` : ""}`);
      query = `Flights ${legs.join(", then ")}`;
    } else {
      query = `Flights from ${flightFrom || "Dhaka"} to ${flightTo || "Dubai"}${flightDepart ? ` on ${flightDepart}` : ""}`;
      if (flightTripType === "round" && flightReturn) query += ` returning ${flightReturn}`;
      if (flightTripType === "oneway") query += " one way";
    }
    if (flightCabin !== "Economy") query += `, ${flightCabin.toLowerCase()} class`;
    if (flightTransit === "Direct only (non-stop)") query += ", non-stop only";
    window.open(`https://www.google.com/travel/flights?q=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
  }

  function submitHotels(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! Please send me hotel options.",
      `City or destination: ${hotelPlace || "Please advise me"}`,
      `Check-in: ${dateLabel(hotelCheckIn)}`,
      `Check-out: ${dateLabel(hotelCheckOut)}`,
      `Rooms: ${hotelRooms}`,
      `Guests: ${hotelGuests}`,
    ]);
  }

  function submitVisa(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! I want to ask about a visa.",
      `Country: ${visaCountry || "Please advise me"}`,
      `Applicants: ${visaApplicants}`,
      `Planned travel date: ${dateLabel(visaDate)}`,
    ]);
  }

  function submitHajj(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const pkg = hajjPackages.find((item) => item.id === hajjPackageId);
    openWhatsApp([
      "Assalamu Alaikum! I want to enquire about a Hajj / Umrah package.",
      `Package: ${pkg ? `${pkg.title} — ${pkg.days} days — ${formatMoney(pkg.price, "BDT", 0)} per pilgrim` : "Not sure yet — please advise me"}`,
      `Pilgrims: ${hajjPilgrims}`,
    ]);
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.5)] sm:p-4",
        className,
      )}
    >
      <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3" role="tablist" aria-label="Travel enquiry">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:py-2 sm:text-[11.5px]",
              tab === key ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-ink",
            )}
          >
            <Icon className="h-3.5 w-3.5" /> {label}
          </button>
        ))}
      </div>

      <div className="pt-3">
        {tab === "holidays" ? (
          <form onSubmit={submitHolidays} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wa-holiday-destination">{t.destination}</label>
              <select
                id="wa-holiday-destination"
                value={holidayDestination}
                onChange={(event) => setHolidayDestination(event.target.value)}
                className={inputClass}
              >
                <option value="">{t.tsAdviseMe}</option>
                {holidayDestinations.map((destination) => (
                  <option key={destination} value={destination}>{destination}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-holiday-month">{t.tsTravelMonth}</label>
              <input
                id="wa-holiday-month"
                type="month"
                value={holidayMonth}
                onChange={(event) => setHolidayMonth(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-holiday-travellers">{t.tsTravellers}</label>
              <select
                id="wa-holiday-travellers"
                value={holidayTravellers}
                onChange={(event) => setHolidayTravellers(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "1 adult", label: t.optAdults1 },
                    { value: "2 adults", label: t.optAdults2 },
                    { value: "2 adults, 1 child", label: t.optAdults2Child1 },
                    { value: "2 adults, 2 children", label: t.optAdults2Children2 },
                    { value: "Group of 5+", label: t.optGroup5 },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> {t.tsBtnHolidays}
              </button>
            </div>
          </form>
        ) : null}

        {tab === "flights" ? (
          <form onSubmit={submitFlights} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2 lg:col-span-3">
              <span className={labelClass}>{t.tsTripType}</span>
              <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t.tsTripType}>
                {(
                  [
                    { key: "oneway", label: t.tsOneWay },
                    { key: "round", label: t.tsRoundTrip },
                    { key: "multi", label: t.tsMultiCity },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={flightTripType === option.key}
                    onClick={() => setFlightTripType(option.key)}
                    className={`rounded-full px-3.5 py-2 text-[12px] font-semibold transition ${
                      flightTripType === option.key
                        ? "bg-primary text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {flightTripType !== "multi" ? (
              <>
                <div>
                  <label className={labelClass} htmlFor="wa-flight-from">{t.tsFlyingFrom}</label>
                  <input
                    id="wa-flight-from"
                    type="text"
                    value={flightFrom}
                    onChange={(event) => setFlightFrom(event.target.value)}
                    placeholder={t.tsPlaceholderFrom}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="wa-flight-to">{t.tsFlyingTo}</label>
                  <input
                    id="wa-flight-to"
                    type="text"
                    value={flightTo}
                    onChange={(event) => setFlightTo(event.target.value)}
                    placeholder={t.tsPlaceholderTo}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="wa-flight-depart">{t.tsDepartureDate}</label>
                  <input
                    id="wa-flight-depart"
                    type="date"
                    value={flightDepart}
                    onChange={(event) => setFlightDepart(event.target.value)}
                    className={inputClass}
                  />
                </div>
                {flightTripType === "round" ? (
                  <div>
                    <label className={labelClass} htmlFor="wa-flight-return">{t.tsReturnDate}</label>
                    <input
                      id="wa-flight-return"
                      type="date"
                      value={flightReturn}
                      onChange={(event) => setFlightReturn(event.target.value)}
                      className={inputClass}
                    />
                  </div>
                ) : null}
              </>
            ) : (
              <div className="space-y-2.5 sm:col-span-2 lg:col-span-3">
                {flightLegs.map((leg, index) => (
                  <div key={index} className="rounded-xl border border-slate-200 bg-slate-50/60 p-2.5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-ink">{tpl(t.tsLeg, { n: index + 1 })}</span>
                      {flightLegs.length > 2 ? (
                        <button
                          type="button"
                          onClick={() => setFlightLegs((legs) => legs.filter((_, i) => i !== index))}
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          {t.tsRemoveLeg}
                        </button>
                      ) : null}
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <div>
                        <label className={labelClass} htmlFor={`wa-leg-from-${index}`}>{t.tsFlyingFrom}</label>
                        <input
                          id={`wa-leg-from-${index}`}
                          type="text"
                          value={leg.from}
                          onChange={(event) => updateLeg(index, "from", event.target.value)}
                          placeholder={t.tsPlaceholderFrom}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`wa-leg-to-${index}`}>{t.tsFlyingTo}</label>
                        <input
                          id={`wa-leg-to-${index}`}
                          type="text"
                          value={leg.to}
                          onChange={(event) => updateLeg(index, "to", event.target.value)}
                          placeholder={t.tsPlaceholderTo}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor={`wa-leg-date-${index}`}>{t.tsDepartureDate}</label>
                        <input
                          id={`wa-leg-date-${index}`}
                          type="date"
                          value={leg.date}
                          onChange={(event) => updateLeg(index, "date", event.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                {flightLegs.length < 4 ? (
                  <button
                    type="button"
                    onClick={() => setFlightLegs((legs) => [...legs, { from: legs[legs.length - 1]?.to ?? "", to: "", date: "" }])}
                    className="text-[12px] font-semibold text-primary hover:underline"
                  >
                    + {t.tsAddLeg}
                  </button>
                ) : null}
              </div>
            )}

            <div>
              <label className={labelClass} htmlFor="wa-flight-cabin">{t.tsCabin}</label>
              <select
                id="wa-flight-cabin"
                value={flightCabin}
                onChange={(event) => setFlightCabin(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "Economy", label: t.optCabinEconomy },
                    { value: "Premium economy", label: t.optCabinPremium },
                    { value: "Business", label: t.optCabinBusiness },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-transit">{t.tsTransit}</label>
              <select
                id="wa-flight-transit"
                value={flightTransit}
                onChange={(event) => setFlightTransit(event.target.value)}
                className={inputClass}
              >
                <option value="Any (cheapest first)">{t.tsTransitAny}</option>
                <option value="Direct only (non-stop)">{t.tsTransitDirect}</option>
                <option value="Up to 1 stop">{t.tsTransitMax1}</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-passengers">{t.tsPassengers}</label>
              <select
                id="wa-flight-passengers"
                value={flightPassengers}
                onChange={(event) => setFlightPassengers(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "1 adult", label: t.optAdults1 },
                    { value: "2 adults", label: t.optAdults2 },
                    { value: "3 adults", label: t.optAdults3 },
                    { value: "Family (adults + children)", label: t.optFamily },
                    { value: "Group of 5+", label: t.optGroup5 },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-3 lg:justify-end">
              <button
                type="button"
                onClick={openLiveFlights}
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-white px-6 text-[12.5px] font-semibold text-primary transition hover:bg-primary/5 lg:w-auto"
              >
                <Search className="h-3.5 w-3.5" /> {t.tsLiveSearch}
              </button>
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> {t.tsBtnFlights}
              </button>
            </div>
          </form>
        ) : null}

        {tab === "hotels" ? (
          <form onSubmit={submitHotels} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="wa-hotel-place">{t.tsCityDestination}</label>
              <select
                id="wa-hotel-place"
                value={hotelPlace}
                onChange={(event) => setHotelPlace(event.target.value)}
                className={inputClass}
              >
                <option value="">{t.tsAnywhere}</option>
                {hotelLocations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-rooms">{t.tsRooms}</label>
              <select
                id="wa-hotel-rooms"
                value={hotelRooms}
                onChange={(event) => setHotelRooms(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "1 room", label: t.optRoom1 },
                    { value: "2 rooms", label: t.optRoom2 },
                    { value: "3 rooms", label: t.optRoom3 },
                    { value: "4+ rooms", label: t.optRoom4 },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-guests">{t.tsGuests}</label>
              <select
                id="wa-hotel-guests"
                value={hotelGuests}
                onChange={(event) => setHotelGuests(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "1 guest", label: t.optGuest1 },
                    { value: "2 guests", label: t.optGuest2 },
                    { value: "3 guests", label: t.optGuest3 },
                    { value: "4 guests", label: t.optGuest4 },
                    { value: "5+ guests", label: t.optGuest5 },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-checkin">{t.tsCheckIn}</label>
              <input
                id="wa-hotel-checkin"
                type="date"
                value={hotelCheckIn}
                onChange={(event) => setHotelCheckIn(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-checkout">{t.tsCheckOut}</label>
              <input
                id="wa-hotel-checkout"
                type="date"
                value={hotelCheckOut}
                onChange={(event) => setHotelCheckOut(event.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> {t.tsBtnHotels}
              </button>
            </div>
          </form>
        ) : null}

        {tab === "visa" ? (
          <form onSubmit={submitVisa} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wa-visa-country">{t.tsCountry}</label>
              <select
                id="wa-visa-country"
                value={visaCountry}
                onChange={(event) => setVisaCountry(event.target.value)}
                className={inputClass}
              >
                <option value="">{t.tsPleaseAdvise}</option>
                {visaCountries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-visa-applicants">{t.tsApplicants}</label>
              <select
                id="wa-visa-applicants"
                value={visaApplicants}
                onChange={(event) => setVisaApplicants(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "1 applicant", label: t.optApplicant1 },
                    { value: "2 applicants", label: t.optApplicant2 },
                    { value: "3 applicants", label: t.optApplicant3 },
                    { value: "Family application", label: t.optFamilyApplication },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-visa-date">{t.tsPlannedDate}</label>
              <input
                id="wa-visa-date"
                type="date"
                value={visaDate}
                onChange={(event) => setVisaDate(event.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> {t.tsBtnVisa}
              </button>
            </div>
          </form>
        ) : null}

        {tab === "hajj" ? (
          <form onSubmit={submitHajj} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wa-hajj-package">{t.tsPackage}</label>
              <select
                id="wa-hajj-package"
                value={hajjPackageId}
                onChange={(event) => setHajjPackageId(event.target.value)}
                className={inputClass}
              >
                <option value="">{t.tsNotSure}</option>
                {hajjPackages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title} — {tpl(t.tsHajjOption, { days: pkg.days, price: formatMoney(pkg.price, "BDT", 0) })}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hajj-pilgrims">{t.tsPilgrims}</label>
              <select
                id="wa-hajj-pilgrims"
                value={hajjPilgrims}
                onChange={(event) => setHajjPilgrims(event.target.value)}
                className={inputClass}
              >
                {[
                    { value: "1 pilgrim", label: t.optPilgrim1 },
                    { value: "2 pilgrims", label: t.optPilgrim2 },
                    { value: "3 pilgrims", label: t.optPilgrim3 },
                    { value: "4 pilgrims", label: t.optPilgrim4 },
                    { value: "Family / group of 5+", label: t.optFamilyGroup5 },
                  ].map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> {t.tsBtnHajj}
              </button>
            </div>
          </form>
        ) : null}
      </div>

      <p className="mt-3 border-t border-slate-100 pt-2.5 text-[10.5px] leading-4 text-slate-400">
        {t.tsFootnote}
      </p>
    </div>
  );
}
