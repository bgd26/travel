"use server";

import { getRepository } from "@/lib/db";

export interface TrackedBooking {
  ref: string;
  title: string;
  customerName: string;
  startDate: string;
  endDate: string;
  travelers: number;
  total: number;
  paid: number;
  due: number;
  step: number;
  special: "cancelled" | "onhold" | null;
  timeline: { at: string; label: string; note?: string }[];
}

export interface TrackResult {
  state: "idle" | "found" | "notfound" | "error";
  booking?: TrackedBooking;
}

const STEP_BY_STATUS: Record<string, number> = {
  draft: 0,
  pending: 0,
  processing: 1,
  reserved: 1,
  confirmed: 2,
  approved: 2,
  ready_to_travel: 3,
  departed: 4,
  completed: 4,
  delivered: 4,
  closed: 4,
  on_hold: 1,
};

function digits(value: string) {
  return (value || "").replace(/\D/g, "");
}

function phoneMatches(stored: string, given: string) {
  const a = digits(stored);
  const b = digits(given);
  if (a.length < 10 || b.length < 10) return false;
  return a.slice(-10) === b.slice(-10);
}

export async function trackBookingAction(_prev: TrackResult, formData: FormData): Promise<TrackResult> {
  const ref = String(formData.get("ref") ?? "").trim().toUpperCase();
  const phone = String(formData.get("phone") ?? "").trim();
  if (!ref || !phone) return { state: "notfound" };

  try {
    const bookings = await getRepository().getBookings();
    const booking = bookings.find(
      (item) => item.ref.trim().toUpperCase() === ref && phoneMatches(item.customerPhone, phone),
    );
    if (!booking) return { state: "notfound" };

    const special =
      booking.status === "cancelled" || booking.status === "rejected"
        ? "cancelled"
        : booking.status === "on_hold"
          ? "onhold"
          : null;

    return {
      state: "found",
      booking: {
        ref: booking.ref,
        title: booking.title,
        customerName: booking.customerName,
        startDate: booking.startDate,
        endDate: booking.endDate,
        travelers: booking.travelers,
        total: booking.total,
        paid: booking.paid,
        due: booking.due,
        step: STEP_BY_STATUS[booking.status] ?? 0,
        special,
        timeline: [...(booking.timeline ?? [])].slice(-8).reverse(),
      },
    };
  } catch {
    return { state: "error" };
  }
}
