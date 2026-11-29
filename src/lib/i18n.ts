/**
 * Public-site language support. The storefront is bilingual: Bangla is the
 * default, English is one tap away. The choice is kept in a `site-lang`
 * cookie so it survives navigation without any account or storage.
 *
 * Only fixed UI text lives in this dictionary. Catalogue content (tour,
 * hotel and visa titles/descriptions), prices and dates always come from
 * the database exactly as the desk entered them.
 *
 * This module is imported by client components (for the dictionary), so
 * `next/headers` is loaded lazily inside `getLang` — that function only
 * ever runs in Server Components.
 */
export type Lang = "bn" | "en";

/** Server-side language resolution: "en" only when the cookie says so. */
export async function getLang(): Promise<Lang> {
  const { cookies } = await import("next/headers");
  const store = await cookies();
  return store.get("site-lang")?.value === "en" ? "en" : "bn";
}

/** Fill `{name}` placeholders in a dictionary template. */
export function tpl(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

const en = {
  // Header / navigation
  language: "Language",
  pricesNote:
    "All prices are in taka (৳). Paperwork in Bangla or English — whichever you prefer.",
  navHolidays: "Holidays",
  navHajj: "Hajj & Umrah",
  navVisa: "Visa",
  navPolicies: "Policies",
  navContact: "Contact",
  navHolidayPackages: "Holiday packages",
  navVisaServices: "Visa services",
  navContactHours: "Contact & office hours",
  signIn: "Sign in",
  myWorkspace: "My workspace",
  call: "Call",
  chatWhatsApp: "Chat on WhatsApp",
  home: "Home",

  // Shared labels
  enquire: "Enquire",
  whatsappUs: "WhatsApp us",
  days: "days",
  perPerson: "per person",
  perPilgrim: "Per pilgrim",
  perNight: "Per night",
  details: "Details",
  destination: "Destination",
  from: "From",

  // Hero trust points
  heroPointEnquiryOnly: "No payment gateway on this website — enquiry only",
  heroPointPricesBdt: "All prices in BDT (৳)",
  heroPointDeposit: "Book with a 30% deposit",

  // Trust strip
  trustPricesTitle: "All prices in BDT",
  trustPricesText: "Every price broken down in writing",
  trustBkashTitle: "bKash & Nagad accepted",
  trustBkashText: "Or bank transfer — receipt for every payment",
  trustDepositTitle: "30% deposit to book",
  trustDepositText: "Balance in clear milestones, never all upfront",
  trustCancelTitle: "Free cancellation",
  trustCancelText: "On holidays, up to 7 days before departure",

  // Holidays section + showcase
  holidaysEyebrow: "Holiday packages",
  holidaysHeading: "{count} holiday packages — a clear starting price on each, no hidden costs",
  holidaysSubtext:
    "Fixed-date group trips, private itineraries and family packages — the ones travellers ask for most. Tap Enquire and the desk confirms on WhatsApp whether seats are available and exactly what the trip will cost.",
  viewAllPackages: "View all packages",
  region: "Region",
  allRegions: "All regions",
  regionAsia: "Asia",
  regionMiddleEast: "Middle East",
  regionEurope: "Europe",
  regionBangladesh: "Bangladesh",
  budget: "Budget",
  budgetAny: "Any budget",
  budgetUnder: "Under ৳50,000",
  budgetOver: "৳50,000+",
  showcaseEmptyTitle: "No priced package matches that combination yet",
  showcaseEmptyText:
    "Ask the desk on WhatsApp and we will quote from the full list of {total} published holidays.",
  askOnWhatsApp: "Ask on WhatsApp",
  childNoteBefore: "Travelling with children? On every holiday package, the child rate is ",
  childNoteStrong: "65% of the adult price",
  childNoteAfter:
    " — no exceptions, no hidden conditions. It is already included in your written quote.",
  showingLine: "Showing {shown} of {total} published holidays · prices per adult in BDT",

  // Tour card
  seats: "seats",
  fromAdult: "From / adult",
  childRateLine: "Child rate is 65% of the adult price.",
  viewTripDetails: "View trip details",
  holidayOne: "holiday",
  holidayMany: "holidays",

  // Services / stats
  servicesEyebrow: "One travel desk",
  servicesHeading: "Flights, stays and visas — joined up",
  servicesSubtext:
    "Everything stays with the same Feni team — from your first enquiry to your return home, nothing is left hanging in between.",
  serviceFlightsTitle: "Flights",
  serviceFlightsText:
    "Domestic and international fares checked by a person, not left to a search engine — baggage, date-change and refund rules explained before you pay.",
  serviceFlightsCta: "Check a fare",
  serviceHotelsTitle: "Hotels",
  serviceHotelsText:
    "Checked hotel partners across our destinations, from Cox's Bazar beachfront stays to city hotels in Bangkok and Dubai — booked alongside your flights.",
  serviceHotelsCta: "Find a hotel",
  serviceVisaTitle: "Visa processing",
  serviceVisaText:
    "Files prepared and tracked for 24 countries, with a clear document checklist and realistic processing windows for every application.",
  serviceVisaCta: "See the 24 countries",
  statHolidays: "Holiday packages",
  statHotels: "Hotel partners",
  statVisaCountries: "Visa countries",

  // Hajj & Umrah (shared by homepage + listing page)
  kindRamadanUmrah: "Ramadan Umrah",
  kindUmrah: "Umrah",
  kindHajj: "Hajj",
  hajjHeading: "Hajj & Umrah planned with care, from paperwork to return",
  hajjSubtext:
    "Group leaders, paperwork prepared and clear payment milestones. Prices below are per pilgrim; for 2027 groups, confirm the dates when you enquire.",
  hajjSubtext2:
    "The Hajj & Umrah desk stays with your family for the whole journey — documents, payments and group travel handled in one file.",
  durationOnEnquiry: "Duration on enquiry",
  milestonesHeading: "How Hajj & Umrah payments work — 30 / 40 / 30",
  milestone1:
    "This deposit books your seat, once availability is confirmed and quoted in writing.",
  milestone2: "Second milestone while your documents, visa and group file are processed.",
  milestone3: "Final balance before departure — every payment receipted in writing.",
  milestonesNote:
    "Pay by bKash, Nagad or bank transfer. Group departure dates for the 2027 season are confirmed on enquiry — we never print a date we cannot stand behind.",
  viewAllHajj: "View all Hajj & Umrah packages",

  // Visa section (homepage)
  visaHeading: "Visas for {count} countries — file prepared and tracked for you",
  visaSubtext:
    "Clear requirements, a document checklist for every application, and realistic processing windows. Start the file before you lock in flights — how long the embassy takes decides the rest of the plan.",
  visaNote:
    "France, Germany, Italy and Spain are handled as individual Schengen-state visa applications — each with its own appointment and checklist. Maldives is visa on arrival for Bangladeshi passport holders, so there is no file to prepare; we still check your passport validity and return ticket before you fly.",
  startVisaEnquiry: "Start a visa enquiry",

  // Gallery
  galleryEyebrow: "Gallery",

  // Booking steps (homepage + policies page)
  stepsEyebrow: "How booking works",
  stepsHeading: "No checkout. Nothing hidden. A person confirms everything.",
  stepsSubtext:
    "We don't take payment online. Every booking follows the same four steps — you get the full breakdown in writing before any money is paid.",
  stepTitles: ["Enquire", "Get a written quote", "Book with 30%", "Balance in milestones"],
  stepTexts: [
    "Message us on WhatsApp, call, or visit the Feni office with the trip you have in mind — destination, rough dates, who's travelling.",
    "A named specialist confirms seats and fare rules, then sends a quote in BDT with the full breakdown — adult, child and extra costs shown separately.",
    "Confirm with a 30% deposit by bKash, Nagad or bank transfer. You receive a written receipt for this and every payment after it.",
    "The rest is paid in agreed milestones before departure (Hajj & Umrah run 30% / 40% / 30%). Documents and tickets are handed over as each stage completes.",
  ],

  // Policies (summary cards + policies page)
  policiesHeading: "The rules, in plain language",
  policiesSubtext:
    "Exactly the terms our desk will go through with you before you book — written here so you can check them any time.",
  readFullPolicies: "Read the full policies",
  policyBookingTitle: "Booking policy",
  policyBookingPoints: [
    "All bookings are enquiry-based — nothing is sold or paid for online.",
    "A booking is confirmed when the 30% deposit is received.",
    "On holiday packages, the child rate is 65% of the adult price.",
  ],
  policyPaymentTitle: "Payment options",
  policyPaymentPoints: [
    "bKash, Nagad or bank transfer — to the company account.",
    "Every payment gets a written receipt; it is your proof of payment.",
    "All amounts are in Bangladeshi taka (BDT / ৳).",
  ],
  policyCancelTitle: "Cancellation & refunds",
  policyCancelPoints: [
    "Holiday packages: free cancellation up to 7 days before departure.",
    "Visas: refunds follow the embassy policy for that country.",
    "Hajj & Umrah: payments follow the 30% / 40% / 30% milestones in your written quote; cancellations and refunds are calculated against those same milestones.",
  ],
  policiesDepositNote:
    "Deposits and milestones by bKash, Nagad or bank transfer — every payment receipted in writing.",
  policiesIntro:
    "Exactly the terms our desk will go through with you before you book — written here so you can check them any time. No checkout, nothing hidden: a person confirms everything.",
  bookingPointsFull: [
    "All bookings are enquiry-based. We do not sell or take payment online.",
    "Nothing is booked until a specialist confirms seats are available and sends you a written quote.",
    "Your booking is confirmed when the 30% deposit is received; the balance follows the milestone schedule in your quote.",
    "On holiday packages, the child rate is 65% of the adult price.",
    "Names and travel documents must match your passport exactly — we check them with you before ticketing.",
  ],
  payBkashText: "Pay deposits and milestones by bKash.",
  payNagadText: "Pay deposits and milestones by Nagad.",
  payBankLabel: "Bank transfer",
  payBankText: "Transfer to the company account.",
  payReceiptPoint:
    "Every payment — deposit, milestone or balance — gets a written receipt. Keep it; it is your proof of payment.",
  payBdtPoint: "All amounts are in Bangladeshi taka (BDT / ৳).",
  cancelPointsFull: [
    "Holiday packages: free cancellation up to 7 days before departure.",
    "Visas: refunds follow the embassy policy for that country.",
    "Hajj & Umrah: payments are made in the 30% / 40% / 30% milestones set out in your written quote.",
  ],
  questionsHeading: "Questions about a booking?",
  questionsText: "Call {phone} or message the Feni desk on WhatsApp — {hours}.",
  contactPage: "Contact page",

  // Closing CTA
  ctaHeading: "Tell us the trip. We'll bring the options.",
  ctaSubtext:
    "Get a quote from the Feni desk — no obligation to book. Call, message on WhatsApp, or drop by the office.",

  // Footer
  footerExplore: "Explore",
  footerCompany: "Company",
  flFlightsHotels: "Flights & hotels",
  flPlanTrip: "Plan a trip",
  flCustomerPortal: "Customer portal",
  flStaffSignIn: "Staff sign in",
  officeHours: "Office hours",
  allRightsReserved: "All rights reserved.",
  footerEnquiryNote: "Bookings are enquiry-based — our desk confirms everything in writing.",

  // Contact page
  travelEnquiry: "Travel enquiry",
  requiredNote: "All fields marked * are required.",
  privateSecure: "Private & secure",
  talkDirect: "Talk to us directly",
  repliesWithin: "Replies within one business day",
  visitsByAppointment: "Visits by appointment",
  whatHappensNext: "What happens next",
  nextSteps: [
    "We read your enquiry and assign a named specialist.",
    "Your first reply already answers your questions or offers options.",
    "We confirm availability, documents and a written quote.",
    "You approve, pay a deposit and we operate the trip.",
  ],
  alreadyBooking: "Already have a booking?",
  alreadyBookingText:
    "Our operations desk can help with dates, documents and balances for an existing trip.",
  visitPortal: "Visit the customer portal",
  faqHeading: "Questions travellers usually ask",
  faqs: [
    {
      q: "Do you take payment online?",
      a: "No — no payment is taken on this website. Your specialist confirms availability and sends a written quote first. When you are ready to book, they share the payment details for the 30% deposit (bKash, Nagad or bank transfer), and every payment you make gets a written receipt.",
    },
    {
      q: "How quickly will I hear back?",
      a: "Most enquiries receive a first response within one business day. Visa and Hajj & Umrah files may need a short call to scope documents.",
    },
    {
      q: "Can you work with a fixed budget?",
      a: "Yes. Share the range and we will show what is realistic, where to trade up, and where a simpler option works better.",
    },
    {
      q: "Do you handle groups and corporate travel?",
      a: "We do. Group departures, family rooming lists, corporate invoicing and multi-traveller documents are part of the operations desk.",
    },
  ],

  // Tours listing page
  holidaysFrom: "Holidays from",
  publishedHolidays: "{count} published holidays",
  searchToursPlaceholder: "Search by destination or tour name",
  allDestinations: "All destinations",
  allTourTypes: "All tour types",
  apply: "Apply",
  toursFoundOne: "{count} holiday matches your search",
  toursFoundMany: "{count} holidays match your search",
  travellersChip: "{count} travellers",
  toursEmptyTitle: "No holidays match those filters",
  toursEmptyText:
    "Try a broader search, or tell us the trip you have in mind and we'll build it from scratch.",
  clearFilters: "Clear filters",
  planCustomTrip: "Plan a custom trip",

  // Hajj & Umrah listing page
  packagesUpcoming: "{count} packages · {upcoming} upcoming departures",
  searchHajjPlaceholder: "Search package or tier",
  allPackageTypes: "All package types",
  findPackage: "Find package",
  pilgrimsBooked: "Pilgrims booked",
  seatsAvailable: "Seats available",
  destinations: "Destinations",
  makkahMadinah: "Makkah & Madinah",
  makkah: "Makkah",
  pilgrimagePackages: "Hajj & Umrah packages",
  pilgrimageSubtext:
    "Occupancy and pricing shown live from the Hajj & Umrah desk. Departure dates are confirmed on enquiry — we never print a date we cannot stand behind.",
  allFilter: "All",
  departureConfirmed: "Departure date confirmed on enquiry · {count} seat package",
  bookedOf: "{booked} of {capacity} booked",
  soldOut: "Sold out",
  percentFull: "{percent}% full",
  hajjEmptyTitle: "No packages match your search",
  hajjEmptyText: "Speak to the Hajj & Umrah desk for a tailored family or group package.",
  askPilgrimageDesk: "Ask the Hajj & Umrah desk",
  hajjFeature1Title: "Group leader",
  hajjFeature1Text: "An experienced guide travels with every group.",
  hajjFeature2Title: "Document readiness",
  hajjFeature2Text: "Passport, visa and vaccination checks before departure.",
  hajjFeature3Title: "Hotels near the Haram",
  hajjFeature3Text: "Walking or short shuttle distance, confirmed in writing.",

  // Visas listing page
  visaProductsCountries: "{count} visa services · {countries} countries",
  averageFee: "Average fee",
  fastestService: "Fastest service",
  searchVisasPlaceholder: "Search country, visa type or document",
  allCountries: "All countries",
  findVisa: "Find visa",
  visaFoundOne: "{count} visa service available",
  visaFoundMany: "{count} visa services available",
  visaWord: "Visa",
  docs: "docs",
  processing: "Processing",
  serviceFee: "Service fee",
  viewRequirements: "View requirements",
  visaEmptyTitle: "No visa services match that search",
  visaEmptyText:
    "Tell us your destination and passport and our visa desk will confirm requirements.",
  askVisaDesk: "Ask the visa desk",
  notSureVisaTitle: "Not sure which visa you need?",
  notSureVisaText:
    "Send us your passport nationality, destination and travel window. We'll map the right route.",
  eligibilityCheck: "Request an eligibility check",

  // Hotels listing page
  hotelPartners: "{count} hotel partners",
  nightlyFrom: "Nightly rates from",
  searchHotelsPlaceholder: "Search hotel, area or amenity",
  allLocations: "All locations",
  anyRating: "Any rating",
  star: "star",
  search: "Search",
  propertiesOne: "{count} property available",
  propertiesMany: "{count} properties available",
  ratesConfirmed: "Rates confirmed by the desk",
  guestOne: "guest",
  guestMany: "guests",
  roomOne: "room",
  roomMany: "rooms",
  property: "Property",
  view: "View",
  hotelsEmptyTitle: "No hotels match those filters",
  hotelsEmptyText: "Try another location or tell us the stay you need and we'll source it.",
  requestHotel: "Request a hotel",

  // Hero travel-search widget
  tsTravelMonth: "Travel month",
  tsTravellers: "Travellers",
  tsAdviseMe: "Somewhere else — advise me",
  tsFlyingFrom: "Flying from",
  tsFlyingTo: "Flying to",
  tsCabin: "Cabin",
  tsTripType: "Trip type",
  tsOneWay: "One way",
  tsRoundTrip: "Round trip",
  tsMultiCity: "Multi-city",
  tsTransit: "Transit",
  tsLiveSearch: "Live fares on Google Flights",
  tsTransitAny: "Any \u2014 cheapest first",
  tsTransitDirect: "Direct only (non-stop)",
  tsTransitMax1: "Up to 1 stop",
  tsLeg: "Flight {n}",
  tsAddLeg: "Add another flight",
  tsRemoveLeg: "Remove",
  tsPlaceholderFrom: "e.g. Dhaka",
  tsPlaceholderTo: "e.g. Dubai",
  optAdults1: "1 adult",
  optAdults2: "2 adults",
  optAdults3: "3 adults",
  optAdults2Child1: "2 adults, 1 child",
  optAdults2Children2: "2 adults, 2 children",
  optGroup5: "Group of 5+",
  optFamily: "Family (adults + children)",
  optCabinEconomy: "Economy",
  optCabinPremium: "Premium economy",
  optCabinBusiness: "Business",
  optRoom1: "1 room",
  optRoom2: "2 rooms",
  optRoom3: "3 rooms",
  optRoom4: "4+ rooms",
  optGuest1: "1 guest",
  optGuest2: "2 guests",
  optGuest3: "3 guests",
  optGuest4: "4 guests",
  optGuest5: "5+ guests",
  optApplicant1: "1 applicant",
  optApplicant2: "2 applicants",
  optApplicant3: "3 applicants",
  optFamilyApplication: "Family application",
  optPilgrim1: "1 pilgrim",
  optPilgrim2: "2 pilgrims",
  optPilgrim3: "3 pilgrims",
  optPilgrim4: "4 pilgrims",
  optFamilyGroup5: "Family / group of 5+",
  tsDepartureDate: "Departure date",
  tsReturnDate: "Return date (optional)",
  tsPassengers: "Passengers",
  tsCityDestination: "City or destination",
  tsAnywhere: "Anywhere — advise me",
  tsRooms: "Rooms",
  tsGuests: "Guests",
  tsCheckIn: "Check-in",
  tsCheckOut: "Check-out",
  tsCountry: "Country",
  tsApplicants: "Applicants",
  tsPlannedDate: "Planned travel date",
  tsPackage: "Package",
  tsPilgrims: "Pilgrims",
  tsNotSure: "Not sure yet — advise me",
  tsPleaseAdvise: "Please advise me",
  tsBtnHolidays: "Get holiday quotes on WhatsApp",
  tsBtnFlights: "Ask for flight fares on WhatsApp",
  tsBtnHotels: "Ask for hotel options on WhatsApp",
  tsBtnVisa: "Ask about this visa on WhatsApp",
  tsBtnHajj: "Enquire about this package on WhatsApp",
  tsFootnote:
    "Tap the button and WhatsApp opens with your request already written — no account needed, no online payment. A specialist replies with seat availability and a written quote.",
  tsHajjOption: "{days} days — {price} per pilgrim",

  // Booking tracking
  navTrack: "Track booking",
  trackTitle: "Track your booking",
  trackSubtitle:
    "Enter your booking reference and the mobile number used for the booking to see the latest status, payments and updates from our desk.",
  trackRefLabel: "Booking reference",
  trackPhoneLabel: "Mobile number",
  trackPhonePlaceholder: "01XXXXXXXXX",
  trackButton: "See status",
  trackSearching: "Searching\u2026",
  trackNotFound:
    "No booking matched that reference and mobile number. Please check both and try again \u2014 or message us on WhatsApp and we will look it up for you.",
  trackError: "Something went wrong while looking up your booking. Please try again in a moment.",
  trackSteps: ["Enquiry received", "Being prepared", "Booking confirmed", "Ready to travel", "Completed"],
  trackCancelled: "This booking has been cancelled. Please contact the desk for help.",
  trackOnHold: "This booking is temporarily on hold. The desk will update you shortly.",
  trackTotal: "Total",
  trackPaid: "Paid",
  trackDue: "Due",
  trackFullyPaid: "Fully paid \u2014 thank you.",
  trackTravelDate: "Travel date",
  trackTravellersLabel: "Travellers",
  trackUpdates: "Updates from the desk",
  trackNoUpdates: "No updates yet \u2014 the desk will post progress here.",
  trackHelp: "Anything unclear? Message the desk on WhatsApp.",

  // Pagination
  showing: "Showing",
  of: "of",
  previous: "Previous",
  next: "Next",
};

export type UiDict = typeof en;

const bn: UiDict = {
  // Header / navigation
  language: "ভাষা",
  pricesNote: "সব দাম টাকায় (৳)। কাগজপত্র বাংলা বা ইংরেজি — যেটা চান, সেটাতেই পাবেন।",
  navHolidays: "হলিডে",
  navHajj: "হজ্জ ও ওমরাহ",
  navVisa: "ভিসা",
  navPolicies: "নীতিমালা",
  navContact: "যোগাযোগ",
  navHolidayPackages: "হলিডে প্যাকেজ",
  navVisaServices: "ভিসা সেবা",
  navContactHours: "যোগাযোগ ও অফিসের সময়",
  signIn: "সাইন ইন",
  myWorkspace: "আমার ওয়ার্কস্পেস",
  call: "কল করুন",
  chatWhatsApp: "WhatsApp-এ চ্যাট করুন",
  home: "হোম",

  // Shared labels
  enquire: "জিজ্ঞাসা করুন",
  whatsappUs: "WhatsApp-এ মেসেজ করুন",
  days: "দিন",
  perPerson: "প্রতি ব্যক্তি",
  perPilgrim: "প্রতি হাজী",
  perNight: "প্রতি রাত",
  details: "বিস্তারিত",
  destination: "গন্তব্য",
  from: "শুরু",

  // Hero trust points
  heroPointEnquiryOnly: "ওয়েবসাইটে সরাসরি পেমেন্ট গেটওয়ে নেই — শুধু জিজ্ঞাসা করুন",
  heroPointPricesBdt: "সব দাম টাকায় (৳)",
  heroPointDeposit: "30% অগ্রিম দিয়ে বুক করুন",

  // Trust strip
  trustPricesTitle: "সব দাম টাকায় (BDT)",
  trustPricesText: "প্রতিটি দামের পুরো হিসাব লিখিতভাবে",
  trustBkashTitle: "বিকাশ ও নগদ গ্রহণযোগ্য",
  trustBkashText: "অথবা ব্যাংক ট্রান্সফার — প্রতিটি পেমেন্টের রসিদ",
  trustDepositTitle: "বুকিংয়ে 30% অগ্রিম",
  trustDepositText: "বাকি টাকা স্পষ্ট ধাপে ধাপে, কখনোই একসঙ্গে সব নয়",
  trustCancelTitle: "ফ্রি বাতিল",
  trustCancelText: "হলিডের ক্ষেত্রে যাত্রার 7 দিন আগে পর্যন্ত",

  // Holidays section + showcase
  holidaysEyebrow: "হলিডে প্যাকেজ",
  holidaysHeading: "{count}টি হলিডে প্যাকেজ — প্রতিটির স্পষ্ট শুরুর দাম, লুকানো খরচ নেই",
  holidaysSubtext:
    "নির্ধারিত তারিখের গ্রুপ ট্রিপ, প্রাইভেট ভ্রমণ আর পরিবারের জন্য সাজানো প্যাকেজ — এগুলোই সবচেয়ে বেশি চাওয়া হয়। 'জিজ্ঞাসা করুন' চাপলেই ডেস্ক WhatsApp-এ জানিয়ে দেবে খালি সিট আছে কিনা আর মোট খরচ কত।",
  viewAllPackages: "সব প্যাকেজ দেখুন",
  region: "অঞ্চল",
  allRegions: "সব অঞ্চল",
  regionAsia: "এশিয়া",
  regionMiddleEast: "মধ্যপ্রাচ্য",
  regionEurope: "ইউরোপ",
  regionBangladesh: "বাংলাদেশ",
  budget: "বাজেট",
  budgetAny: "যেকোনো বাজেট",
  budgetUnder: "৳50,000-এর নিচে",
  budgetOver: "৳50,000+",
  showcaseEmptyTitle: "এই মিলে এখনো কোনো প্যাকেজ পাওয়া যায়নি",
  showcaseEmptyText:
    "WhatsApp-এ ডেস্ককে জিজ্ঞাসা করুন — প্রকাশিত {total}টি হলিডের পুরো তালিকা থেকে দাম জানিয়ে দেব।",
  askOnWhatsApp: "WhatsApp-এ জিজ্ঞাসা করুন",
  childNoteBefore: "বাচ্চাদের নিয়ে ভ্রমণ করছেন? প্রতিটি হলিডে প্যাকেজে শিশুদের ভাড়া ",
  childNoteStrong: "প্রাপ্তবয়স্কদের দামের 65%",
  childNoteAfter:
    " — কোনো ব্যতিক্রম নেই, লুকানো কোনো শর্তও নেই। আপনার লিখিত কোটেই এটি ধরা থাকে।",
  showingLine: "{total}টি প্রকাশিত হলিডের মধ্যে {shown}টি দেখানো হচ্ছে · দাম প্রতি প্রাপ্তবয়স্কের জন্য, টাকায়",

  // Tour card
  seats: "আসন",
  fromAdult: "শুরু · প্রতি প্রাপ্তবয়স্ক",
  childRateLine: "শিশুদের ভাড়া প্রাপ্তবয়স্কদের দামের 65%।",
  viewTripDetails: "ভ্রমণের বিস্তারিত দেখুন",
  holidayOne: "হলিডে",
  holidayMany: "হলিডে",

  // Services / stats
  servicesEyebrow: "একটি ট্রাভেল ডেস্ক",
  servicesHeading: "ফ্লাইট, হোটেল আর ভিসা — সব একসঙ্গে",
  servicesSubtext:
    "সবকিছু একই ফেনী টিমের হাতে থাকে — প্রথম জিজ্ঞাসা থেকে ঘরে ফেরা পর্যন্ত কোনো কাজই মাঝপথে ঝুলে থাকে না।",
  serviceFlightsTitle: "ফ্লাইট",
  serviceFlightsText:
    "দেশি ও আন্তর্জাতিক ভাড়া শুধু সার্চ ইঞ্জিনের ভরসায় নয় — একজন মানুষ নিজে যাচাই করে দেয়। টাকা দেওয়ার আগেই ব্যাগেজ, তারিখ বদল আর রিফান্ডের নিয়ম বুঝিয়ে দেওয়া হয়।",
  serviceFlightsCta: "ভাড়া দেখুন",
  serviceHotelsTitle: "হোটেল",
  serviceHotelsText:
    "কক্সবাজারের সমুদ্রতীরের হোটেল থেকে ব্যাংকক ও দুবাইয়ের সিটি হোটেল — সব গন্তব্যে যাচাই করা হোটেল পার্টনার, ফ্লাইটের সঙ্গেই বুক করা যায়।",
  serviceHotelsCta: "হোটেল খুঁজুন",
  serviceVisaTitle: "ভিসা প্রসেসিং",
  serviceVisaText:
    "24টি দেশের জন্য ফাইল তৈরি ও ট্র্যাক করা হয় — প্রতিটি আবেদনের জন্য স্পষ্ট ডকুমেন্ট চেকলিস্ট আর বাস্তবসম্মত প্রসেসিং সময়।",
  serviceVisaCta: "24টি দেশ দেখুন",
  statHolidays: "হলিডে প্যাকেজ",
  statHotels: "হোটেল পার্টনার",
  statVisaCountries: "ভিসার দেশ",

  // Hajj & Umrah (shared by homepage + listing page)
  kindRamadanUmrah: "রমজান ওমরাহ",
  kindUmrah: "ওমরাহ",
  kindHajj: "হজ্জ",
  hajjHeading: "কাগজপত্র থেকে ফেরা পর্যন্ত — যত্নে সাজানো হজ্জ ও ওমরাহ",
  hajjSubtext:
    "গ্রুপ লিডার, কাগজপত্র তৈরি আর স্পষ্ট পেমেন্ট ধাপ। নিচের দাম প্রতি হাজীর হিসেবে; 2027 সালের গ্রুপের তারিখ জিজ্ঞাসা করে নিশ্চিত করে নিন।",
  hajjSubtext2:
    "হজ্জ ও ওমরাহ ডেস্ক পুরো যাত্রাজুড়ে আপনার পরিবারের পাশে থাকে — ডকুমেন্ট, পেমেন্ট আর গ্রুপ ভ্রমণ সব এক ফাইলে সামলানো হয়।",
  durationOnEnquiry: "মেয়াদ জিজ্ঞাসা করে জানুন",
  milestonesHeading: "হজ্জ ও ওমরাহের পেমেন্ট যেভাবে হয় — 30 / 40 / 30",
  milestone1: "খালি সিট নিশ্চিত হয়ে লিখিত কোট পাওয়ার পর, বুকিং পাকা করতে এই অগ্রিম।",
  milestone2: "আপনার ডকুমেন্ট, ভিসা আর গ্রুপ ফাইল প্রসেস হওয়ার সময় দ্বিতীয় ধাপ।",
  milestone3: "যাত্রার আগে শেষ বাকি — প্রতিটি পেমেন্টের লিখিত রসিদ দেওয়া হয়।",
  milestonesNote:
    "বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে পরিশোধ করুন। 2027 মৌসুমের গ্রুপ যাত্রার তারিখ জিজ্ঞাসা করে নিশ্চিত করা হয় — যে তারিখের গ্যারান্টি দিতে পারব না, তা আমরা ছাপি না।",
  viewAllHajj: "সব হজ্জ ও ওমরাহ প্যাকেজ দেখুন",

  // Visa section (homepage)
  visaHeading: "{count}টি দেশের ভিসা — ফাইল তৈরি থেকে খোঁজ রাখা পর্যন্ত",
  visaSubtext:
    "স্পষ্ট শর্ত, প্রতিটি আবেদনের জন্য ডকুমেন্ট চেকলিস্ট, আর বাস্তবসম্মত প্রসেসিং সময়। ফ্লাইট চূড়ান্ত করার আগেই ফাইল শুরু করুন — দূতাবাসে কতদিন লাগবে, তার ওপরই বাকি সব পরিকল্পনা নির্ভর করে।",
  visaNote:
    "ফ্রান্স, জার্মানি, ইতালি ও স্পেন আলাদা আলাদা শেনজেন-রাষ্ট্রের ভিসা আবেদন হিসেবে সামলানো হয় — প্রতিটির নিজস্ব অ্যাপয়েন্টমেন্ট ও চেকলিস্ট আছে। মালদ্বীপ বাংলাদেশি পাসপোর্টধারীদের জন্য অন-অ্যারাইভাল ভিসা, তাই ফাইল তৈরির কিছু নেই; তবু ওড়ার আগে আমরা আপনার পাসপোর্টের মেয়াদ আর ফিরতি টিকিট যাচাই করে দিই।",
  startVisaEnquiry: "ভিসার জিজ্ঞাসা শুরু করুন",

  // Gallery
  galleryEyebrow: "গ্যালারি",

  // Booking steps (homepage + policies page)
  stepsEyebrow: "বুকিং যেভাবে হয়",
  stepsHeading: "কোনো চেকআউট নেই, লুকানো কিছুও নেই — সবকিছু একজন মানুষ নিজে নিশ্চিত করে।",
  stepsSubtext:
    "আমরা অনলাইনে পেমেন্ট নিই না। প্রতিটি বুকিং একই চার ধাপে হয় — টাকা দেওয়ার আগেই সব হিসাব লিখিতভাবে পেয়ে যাবেন।",
  stepTitles: ["জিজ্ঞাসা করুন", "লিখিত কোট নিন", "30% দিয়ে বুক করুন", "ধাপে ধাপে বাকি পরিশোধ"],
  stepTexts: [
    "WhatsApp-এ মেসেজ করুন, কল করুন, অথবা ফেনী অফিসে এসে আপনার ভ্রমণের কথা বলুন — গন্তব্য, আনুমানিক তারিখ, কারা যাচ্ছেন।",
    "একজন নির্দিষ্ট বিশেষজ্ঞ খালি সিট আর ভাড়ার নিয়ম নিশ্চিত করে টাকায় পুরো হিসাবসহ কোট পাঠান — প্রাপ্তবয়স্ক, শিশু ও বাড়তি খরচ আলাদা আলাদা দেখানো থাকে।",
    "বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে 30% অগ্রিম দিয়ে নিশ্চিত করুন। এই পেমেন্টসহ পরের প্রতিটি পেমেন্টের লিখিত রসিদ পাবেন।",
    "বাকি টাকা যাত্রার আগে সম্মত ধাপে ধাপে পরিশোধ (হজ্জ ও ওমরাহে 30% / 40% / 30%)। প্রতিটি ধাপ শেষে ডকুমেন্ট ও টিকিট হস্তান্তর করা হয়।",
  ],

  // Policies (summary cards + policies page)
  policiesHeading: "নিয়মগুলো, সহজ ভাষায়",
  policiesSubtext:
    "বুকিংয়ের আগে আমাদের ডেস্ক যেসব শর্ত আপনাকে জানিয়ে দেবে, ঠিক সেগুলোই এখানে লেখা — যেকোনো সময় মিলিয়ে নিতে পারবেন।",
  readFullPolicies: "পুরো নীতিমালা পড়ুন",
  policyBookingTitle: "বুকিং নীতি",
  policyBookingPoints: [
    "সব বুকিং জিজ্ঞাসা-ভিত্তিক — অনলাইনে কিছু বিক্রি বা পেমেন্ট হয় না।",
    "30% অগ্রিম পেলেই বুকিং নিশ্চিত হয়।",
    "হলিডে প্যাকেজে শিশুদের ভাড়া প্রাপ্তবয়স্কদের দামের 65%।",
  ],
  policyPaymentTitle: "পেমেন্টের উপায়",
  policyPaymentPoints: [
    "বিকাশ, নগদ বা ব্যাংক ট্রান্সফার — কোম্পানির অ্যাকাউন্টে।",
    "প্রতিটি পেমেন্টের লিখিত রসিদ দেওয়া হয়; এটাই আপনার পেমেন্টের প্রমাণ।",
    "সব অঙ্ক বাংলাদেশি টাকায় (BDT / ৳)।",
  ],
  policyCancelTitle: "বাতিল ও রিফান্ড",
  policyCancelPoints: [
    "হলিডে প্যাকেজ: যাত্রার 7 দিন আগে পর্যন্ত ফ্রি বাতিল।",
    "ভিসা: রিফান্ড সংশ্লিষ্ট দেশের দূতাবাসের নীতি অনুযায়ী।",
    "হজ্জ ও ওমরাহ: পেমেন্ট আপনার লিখিত কোটে দেওয়া 30% / 40% / 30% ধাপে হয়; বাতিল ও রিফান্ড ওই ধাপ অনুযায়ীই হিসাব হয়।",
  ],
  policiesDepositNote:
    "অগ্রিম ও ধাপের পেমেন্ট বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে — প্রতিটি পেমেন্টের লিখিত রসিদ।",
  policiesIntro:
    "বুকিংয়ের আগে আমাদের ডেস্ক যেসব শর্ত জানিয়ে দেবে, ঠিক সেগুলোই এখানে লেখা — যেকোনো সময় মিলিয়ে নিন। কোনো চেকআউট নেই, লুকানো কিছুও নেই: সবকিছু একজন মানুষ নিশ্চিত করে।",
  bookingPointsFull: [
    "সব বুকিং জিজ্ঞাসা-ভিত্তিক। আমরা অনলাইনে কিছু বিক্রি করি না বা পেমেন্ট নিই না।",
    "বিশেষজ্ঞ খালি সিট আছে কিনা নিশ্চিত করে লিখিত কোট না পাঠানো পর্যন্ত কিছুই বুক হয় না।",
    "30% অগ্রিম পেলেই আপনার বুকিং নিশ্চিত হয়; বাকি টাকা আপনার কোটের ধাপ অনুযায়ী।",
    "হলিডে প্যাকেজে শিশুদের ভাড়া প্রাপ্তবয়স্কদের দামের 65%।",
    "নাম ও ভ্রমণ নথি অবশ্যই পাসপোর্টের সঙ্গে হুবহু মিলতে হবে — টিকিট কাটার আগে আমরা আপনার সঙ্গে যাচাই করে নিই।",
  ],
  payBkashText: "বিকাশে অগ্রিম ও ধাপের পেমেন্ট দিন।",
  payNagadText: "নগদে অগ্রিম ও ধাপের পেমেন্ট দিন।",
  payBankLabel: "ব্যাংক ট্রান্সফার",
  payBankText: "কোম্পানির অ্যাকাউন্টে ট্রান্সফার করুন।",
  payReceiptPoint:
    "প্রতিটি পেমেন্টের — অগ্রিম, ধাপ বা বাকি — লিখিত রসিদ দেওয়া হয়। রসিদটি রেখে দিন; এটাই আপনার পেমেন্টের প্রমাণ।",
  payBdtPoint: "সব অঙ্ক বাংলাদেশি টাকায় (BDT / ৳)।",
  cancelPointsFull: [
    "হলিডে প্যাকেজ: যাত্রার 7 দিন আগে পর্যন্ত ফ্রি বাতিল।",
    "ভিসা: রিফান্ড সংশ্লিষ্ট দেশের দূতাবাসের নীতি অনুযায়ী।",
    "হজ্জ ও ওমরাহ: পেমেন্ট আপনার লিখিত কোটে দেওয়া 30% / 40% / 30% ধাপে হয়।",
  ],
  questionsHeading: "বুকিং নিয়ে প্রশ্ন আছে?",
  questionsText: "{phone} নম্বরে কল করুন অথবা ফেনী ডেস্ককে WhatsApp-এ মেসেজ করুন — {hours}।",
  contactPage: "যোগাযোগের পেজ",

  // Closing CTA
  ctaHeading: "ভ্রমণের কথা বলুন। বিকল্প আমরাই সাজিয়ে দেব।",
  ctaSubtext: "ফেনী ডেস্ক থেকে কোট নিন — বুকিং করার কোনো বাধ্যবাধকতা নেই। কল করুন, WhatsApp-এ মেসেজ করুন, অথবা অফিসে চলে আসুন।",

  // Footer
  footerExplore: "দেখুন",
  footerCompany: "কোম্পানি",
  flFlightsHotels: "ফ্লাইট ও হোটেল",
  flPlanTrip: "ভ্রমণের পরিকল্পনা",
  flCustomerPortal: "কাস্টমার পোর্টাল",
  flStaffSignIn: "স্টাফ সাইন ইন",
  officeHours: "অফিসের সময়",
  allRightsReserved: "সর্বস্বত্ব সংরক্ষিত।",
  footerEnquiryNote: "বুকিং হয় জিজ্ঞাসার ভিত্তিতে — আমাদের ডেস্ক লিখিতভাবে সব নিশ্চিত করে।",

  // Contact page
  travelEnquiry: "ভ্রমণ জিজ্ঞাসা",
  requiredNote: "* চিহ্নিত ঘরগুলো পূরণ করা বাধ্যতামূলক।",
  privateSecure: "গোপনীয় ও নিরাপদ",
  talkDirect: "সরাসরি কথা বলুন",
  repliesWithin: "এক কর্মদিবসের মধ্যে উত্তর",
  visitsByAppointment: "অ্যাপয়েন্টমেন্ট নিয়ে আসুন",
  whatHappensNext: "এরপর যা হবে",
  nextSteps: [
    "আমরা আপনার জিজ্ঞাসা পড়ে একজন নির্দিষ্ট বিশেষজ্ঞকে দায়িত্ব দিই।",
    "প্রথম উত্তরেই প্রশ্নের জবাব বা বিকল্প প্রস্তাব পেয়ে যাবেন।",
    "আমরা খালি সিট, ডকুমেন্ট আর লিখিত কোট নিশ্চিত করি।",
    "আপনি অনুমোদন দিলে অগ্রিম পরিশোধ করুন — আমরা ভ্রমণ পরিচালনা করি।",
  ],
  alreadyBooking: "ইতিমধ্যে বুকিং আছে?",
  alreadyBookingText:
    "আমাদের অপারেশন ডেস্ক চলমান ভ্রমণের তারিখ, ডকুমেন্ট আর বাকি টাকার বিষয়ে সাহায্য করতে পারে।",
  visitPortal: "কাস্টমার পোর্টালে যান",
  faqHeading: "ভ্রমণকারীরা সাধারণত যা জিজ্ঞাসা করেন",
  faqs: [
    {
      q: "আপনারা কি অনলাইনে পেমেন্ট নেন?",
      a: "না — এই ওয়েবসাইটে কোনো পেমেন্ট নেওয়া হয় না। আপনার বিশেষজ্ঞ প্রথমে খালি সিট নিশ্চিত করে লিখিত কোট পাঠান। বুক করতে চাইলে 30% অগ্রিমের জন্য পেমেন্টের বিবরণ (বিকাশ, নগদ বা ব্যাংক ট্রান্সফার) পাঠানো হয়, আর প্রতিটি পেমেন্টের লিখিত রসিদ দেওয়া হয়।",
    },
    {
      q: "কত তাড়াতাড়ি উত্তর পাব?",
      a: "বেশিরভাগ জিজ্ঞাসার প্রথম উত্তর এক কর্মদিবসের মধ্যে আসে। ভিসা ও হজ্জ ও ওমরাহের ফাইলের জন্য ডকুমেন্ট বুঝতে ছোট একটি কল লাগতে পারে।",
    },
    {
      q: "নির্দিষ্ট বাজেটে কাজ করা যায়?",
      a: "হ্যাঁ। বাজেটের সীমা জানালে আমরা দেখিয়ে দেব কী বাস্তবসম্মত, কোথায় একটু বাড়ানো ভালো, আর কোথায় সহজ বিকল্পটাই যথেষ্ট।",
    },
    {
      q: "গ্রুপ ও কর্পোরেট ভ্রমণ সামলান?",
      a: "অবশ্যই। গ্রুপ যাত্রা, পরিবারের রুম তালিকা, কর্পোরেট ইনভয়েস আর বহু-ভ্রমণকারীর ডকুমেন্ট — সবই অপারেশন ডেস্কের কাজের অংশ।",
    },
  ],

  // Tours listing page
  holidaysFrom: "হলিডে শুরু",
  publishedHolidays: "{count}টি প্রকাশিত হলিডে",
  searchToursPlaceholder: "গন্তব্য বা ট্যুরের নাম খুঁজুন",
  allDestinations: "সব গন্তব্য",
  allTourTypes: "সব ট্যুরের ধরন",
  apply: "খুঁজুন",
  toursFoundOne: "{count}টি হলিডে আপনার খোঁজের সঙ্গে মিলেছে",
  toursFoundMany: "{count}টি হলিডে আপনার খোঁজের সঙ্গে মিলেছে",
  travellersChip: "{count} জন ভ্রমণকারী",
  toursEmptyTitle: "এই ফিল্টারে কোনো হলিডে মেলেনি",
  toursEmptyText: "আরও বিস্তৃত খুঁজে দেখুন, অথবা আপনার মনের ভ্রমণের কথা বলুন — আমরা আপনার মনের মতো করে সাজিয়ে দেব।",
  clearFilters: "ফিল্টার মুছুন",
  planCustomTrip: "নিজের মতো ভ্রমণ সাজান",

  // Hajj & Umrah listing page
  packagesUpcoming: "{count}টি প্যাকেজ · {upcoming}টি আসন্ন যাত্রা",
  searchHajjPlaceholder: "প্যাকেজ বা ধরন খুঁজুন",
  allPackageTypes: "সব প্যাকেজের ধরন",
  findPackage: "প্যাকেজ খুঁজুন",
  pilgrimsBooked: "হাজী বুক হয়েছে",
  seatsAvailable: "আসন খালি আছে",
  destinations: "গন্তব্য",
  makkahMadinah: "মক্কা ও মদিনা",
  makkah: "মক্কা",
  pilgrimagePackages: "হজ্জ ও ওমরাহ প্যাকেজ",
  pilgrimageSubtext:
    "আসন ও দাম হজ্জ ও ওমরাহ ডেস্ক থেকে লাইভ দেখানো হয়। যাত্রার তারিখ জিজ্ঞাসা করে নিশ্চিত করা হয় — যে তারিখের গ্যারান্টি দিতে পারব না, তা আমরা ছাপি না।",
  allFilter: "সব",
  departureConfirmed: "যাত্রার তারিখ জিজ্ঞাসা করে নিশ্চিত করা হয় · {count} আসনের প্যাকেজ",
  bookedOf: "{capacity}টির মধ্যে {booked}টি বুক হয়েছে",
  soldOut: "সব আসন শেষ",
  percentFull: "{percent}% পূর্ণ",
  hajjEmptyTitle: "আপনার খোঁজে কোনো প্যাকেজ মেলেনি",
  hajjEmptyText: "পরিবার বা গ্রুপের জন্য সাজানো প্যাকেজের ব্যাপারে হজ্জ ও ওমরাহ ডেস্কের সঙ্গে কথা বলুন।",
  askPilgrimageDesk: "হজ্জ ও ওমরাহ ডেস্ককে জিজ্ঞাসা করুন",
  hajjFeature1Title: "গ্রুপ লিডার",
  hajjFeature1Text: "প্রতিটি গ্রুপের সঙ্গে একজন অভিজ্ঞ গাইড যান।",
  hajjFeature2Title: "ডকুমেন্ট প্রস্তুতি",
  hajjFeature2Text: "যাত্রার আগে পাসপোর্ট, ভিসা ও টিকা যাচাই।",
  hajjFeature3Title: "হারামের কাছের হোটেল",
  hajjFeature3Text: "হারাম থেকে হাঁটাপথে, না হলে অল্প দূরত্বের শাটলে — লিখিতভাবে নিশ্চিত।",

  // Visas listing page
  visaProductsCountries: "{count}টি ভিসা সেবা · {countries}টি দেশ",
  averageFee: "গড় ফি",
  fastestService: "দ্রুততম সেবা",
  searchVisasPlaceholder: "দেশ, ভিসার ধরন বা ডকুমেন্ট খুঁজুন",
  allCountries: "সব দেশ",
  findVisa: "ভিসা খুঁজুন",
  visaFoundOne: "{count}টি ভিসা সেবা আছে",
  visaFoundMany: "{count}টি ভিসা সেবা আছে",
  visaWord: "ভিসা",
  docs: "টি ডকুমেন্ট",
  processing: "প্রসেসিং",
  serviceFee: "সার্ভিস ফি",
  viewRequirements: "শর্তাবলি দেখুন",
  visaEmptyTitle: "এই খোঁজে কোনো ভিসা সেবা মেলেনি",
  visaEmptyText: "আপনার গন্তব্য ও পাসপোর্টের কথা বলুন — ভিসা ডেস্ক শর্তাবলি নিশ্চিত করবে।",
  askVisaDesk: "ভিসা ডেস্ককে জিজ্ঞাসা করুন",
  notSureVisaTitle: "কোন ভিসা লাগবে বুঝতে পারছেন না?",
  notSureVisaText: "আপনার পাসপোর্টের দেশ, গন্তব্য আর ভ্রমণের সময় পাঠান। আমরা সঠিক পথটি বের করে দেব।",
  eligibilityCheck: "যোগ্যতা যাচাইয়ের অনুরোধ করুন",

  // Hotels listing page
  hotelPartners: "{count}টি হোটেল পার্টনার",
  nightlyFrom: "প্রতি রাতের ভাড়া শুরু",
  searchHotelsPlaceholder: "হোটেল, এলাকা বা সুবিধা খুঁজুন",
  allLocations: "সব এলাকা",
  anyRating: "যেকোনো রেটিং",
  star: "তারকা",
  search: "খুঁজুন",
  propertiesOne: "{count}টি হোটেল পাওয়া গেছে",
  propertiesMany: "{count}টি হোটেল পাওয়া গেছে",
  ratesConfirmed: "ভাড়া ডেস্ক থেকে নিশ্চিত করা হয়",
  guestOne: "অতিথি",
  guestMany: "অতিথি",
  roomOne: "রুম",
  roomMany: "রুম",
  property: "হোটেল",
  view: "দেখুন",
  hotelsEmptyTitle: "এই ফিল্টারে কোনো হোটেল মেলেনি",
  hotelsEmptyText: "অন্য এলাকা চেষ্টা করুন, অথবা আপনার পছন্দের থাকার কথা বলুন — আমরা খুঁজে দেব।",
  requestHotel: "হোটেলের অনুরোধ করুন",

  // Hero travel-search widget
  tsTravelMonth: "ভ্রমণের মাস",
  tsTravellers: "ভ্রমণকারী",
  tsAdviseMe: "অন্য কোথাও — পরামর্শ দিন",
  tsFlyingFrom: "যেখান থেকে উড়বেন",
  tsFlyingTo: "যেখানে যাবেন",
  tsCabin: "কেবিন",
  tsTripType: "ভ্রমণের ধরন",
  tsOneWay: "একমুখী (শুধু যাওয়া)",
  tsRoundTrip: "যাওয়া-আসা",
  tsMultiCity: "মাল্টি-সিটি",
  tsTransit: "ট্রানজিট",
  tsLiveSearch: "Google Flights-এ লাইভ ভাড়া দেখুন",
  tsTransitAny: "যেকোনো — সস্তাটা আগে",
  tsTransitDirect: "শুধু সরাসরি (নন-স্টপ)",
  tsTransitMax1: "সর্বোচ্চ ১ বার যাত্রাবিরতি",
  tsLeg: "ফ্লাইট {n}",
  tsAddLeg: "আরেকটি ফ্লাইট যোগ করুন",
  tsRemoveLeg: "বাদ দিন",
  tsPlaceholderFrom: "যেমন: ঢাকা",
  tsPlaceholderTo: "যেমন: দুবাই",
  optAdults1: "১ জন প্রাপ্তবয়স্ক",
  optAdults2: "২ জন প্রাপ্তবয়স্ক",
  optAdults3: "৩ জন প্রাপ্তবয়স্ক",
  optAdults2Child1: "২ জন প্রাপ্তবয়স্ক, ১ শিশু",
  optAdults2Children2: "২ জন প্রাপ্তবয়স্ক, ২ শিশু",
  optGroup5: "৫+ জনের গ্রুপ",
  optFamily: "পরিবার (প্রাপ্তবয়স্ক + শিশু)",
  optCabinEconomy: "ইকোনমি",
  optCabinPremium: "প্রিমিয়াম ইকোনমি",
  optCabinBusiness: "বিজনেস",
  optRoom1: "১টি রুম",
  optRoom2: "২টি রুম",
  optRoom3: "৩টি রুম",
  optRoom4: "৪+ রুম",
  optGuest1: "১ জন অতিথি",
  optGuest2: "২ জন অতিথি",
  optGuest3: "৩ জন অতিথি",
  optGuest4: "৪ জন অতিথি",
  optGuest5: "৫+ জন অতিথি",
  optApplicant1: "১ জন আবেদনকারী",
  optApplicant2: "২ জন আবেদনকারী",
  optApplicant3: "৩ জন আবেদনকারী",
  optFamilyApplication: "পরিবারের আবেদন",
  optPilgrim1: "১ জন হাজী",
  optPilgrim2: "২ জন হাজী",
  optPilgrim3: "৩ জন হাজী",
  optPilgrim4: "৪ জন হাজী",
  optFamilyGroup5: "পরিবার / ৫+ জনের গ্রুপ",
  tsDepartureDate: "যাত্রার তারিখ",
  tsReturnDate: "ফেরার তারিখ (ঐচ্ছিক)",
  tsPassengers: "যাত্রী",
  tsCityDestination: "শহর বা গন্তব্য",
  tsAnywhere: "যেকোনো জায়গা — পরামর্শ দিন",
  tsRooms: "রুম",
  tsGuests: "অতিথি",
  tsCheckIn: "চেক-ইন",
  tsCheckOut: "চেক-আউট",
  tsCountry: "দেশ",
  tsApplicants: "আবেদনকারী",
  tsPlannedDate: "পরিকল্পিত ভ্রমণের তারিখ",
  tsPackage: "প্যাকেজ",
  tsPilgrims: "হাজী",
  tsNotSure: "এখনো নিশ্চিত নই — পরামর্শ দিন",
  tsPleaseAdvise: "পরামর্শ দিন",
  tsBtnHolidays: "WhatsApp-এ হলিডের কোট নিন",
  tsBtnFlights: "WhatsApp-এ ফ্লাইটের ভাড়া জিজ্ঞাসা করুন",
  tsBtnHotels: "WhatsApp-এ হোটেলের বিকল্প জিজ্ঞাসা করুন",
  tsBtnVisa: "WhatsApp-এ এই ভিসা সম্পর্কে জিজ্ঞাসা করুন",
  tsBtnHajj: "WhatsApp-এ এই প্যাকেজ সম্পর্কে জিজ্ঞাসা করুন",
  tsFootnote:
    "বাটনে চাপ দিলেই আপনার অনুরোধ লেখা অবস্থায় WhatsApp খুলে যাবে — কোনো অ্যাকাউন্ট লাগবে না, অনলাইন পেমেন্টও নয়। একজন বিশেষজ্ঞ খালি সিটের খবর আর লিখিত কোটসহ উত্তর দেবেন।",
  tsHajjOption: "{days} দিন — {price} প্রতি হাজী",

  // Booking tracking
  navTrack: "বুকিংয়ের অবস্থা",
  trackTitle: "বুকিংয়ের অবস্থা দেখুন",
  trackSubtitle:
    "বুকিং নম্বর আর বুকিংয়ের সময় দেওয়া মোবাইল নম্বরটি লিখুন — সর্বশেষ অবস্থা, পেমেন্ট আর ডেস্কের আপডেট দেখতে পাবেন।",
  trackRefLabel: "বুকিং নম্বর",
  trackPhoneLabel: "মোবাইল নম্বর",
  trackPhonePlaceholder: "01XXXXXXXXX",
  trackButton: "অবস্থা দেখুন",
  trackSearching: "খোঁজা হচ্ছে\u2026",
  trackNotFound:
    "এই বুকিং নম্বর ও মোবাইল নম্বরে কোনো বুকিং মেলেনি। দুটি আবার মিলিয়ে চেষ্টা করুন — অথবা WhatsApp-এ মেসেজ করুন, আমরা খুঁজে দেব।",
  trackError: "বুকিং খুঁজতে গিয়ে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।",
  trackSteps: ["জিজ্ঞাসা গৃহীত", "প্রস্তুতি চলছে", "বুকিং নিশ্চিত", "যাত্রার জন্য প্রস্তুত", "সম্পন্ন"],
  trackCancelled: "এই বুকিংটি বাতিল করা হয়েছে। সাহায্যের জন্য ডেস্কে যোগাযোগ করুন।",
  trackOnHold: "এই বুকিংটি সাময়িকভাবে স্থগিত আছে। ডেস্ক শীঘ্রই আপডেট জানাবে।",
  trackTotal: "মোট",
  trackPaid: "জমা হয়েছে",
  trackDue: "বাকি আছে",
  trackFullyPaid: "পুরো টাকা পরিশোধ হয়েছে — ধন্যবাদ।",
  trackTravelDate: "ভ্রমণের তারিখ",
  trackTravellersLabel: "ভ্রমণকারী",
  trackUpdates: "ডেস্কের আপডেট",
  trackNoUpdates: "এখনো কোনো আপডেট নেই — অগ্রগতি হলে ডেস্ক এখানে জানিয়ে দেবে।",
  trackHelp: "কিছু বুঝতে সমস্যা হলে ডেস্ককে WhatsApp-এ মেসেজ করুন।",

  // Pagination
  showing: "দেখানো হচ্ছে",
  of: "এর মধ্যে",
  previous: "আগের",
  next: "পরের",
};

/** The full UI dictionary, keyed by language. Bangla is the default. */
export const ui: Record<Lang, UiDict> = { bn, en };
