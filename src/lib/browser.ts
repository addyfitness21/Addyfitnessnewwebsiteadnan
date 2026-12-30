"use client";

import { useMemo, useSyncExternalStore } from "react";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const never = () => () => {};

/** The next seven days. Blank until the page runs in the visitor's browser, so prerendered pages never show a stale date. */
export function useNextDays() {
  const today = useSyncExternalStore(never, () => new Date().toDateString(), () => "");
  return useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        if (!today) return { i, wd: "·", num: "–", mon: "", full: "—" };
        const d = new Date(today);
        d.setDate(d.getDate() + i);
        const wd = WEEKDAYS[d.getDay()], mon = MONTHS[d.getMonth()];
        return { i, wd: i === 0 ? "Today" : wd, num: String(d.getDate()), mon, full: `${wd}, ${d.getDate()} ${mon}` };
      }),
    [today],
  );
}

const minutesOf = (time: string) => {
  const [, h, m, half] = time.match(/^(\d+):(\d+) (AM|PM)$/) ?? ["", "0", "0", "AM"];
  return (Number(h) % 12) * 60 + Number(m) + (half === "PM" ? 720 : 0);
};

const minutesNow = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

/**
 * Keeps a day and time bookable: times that have already passed today are closed.
 * If the wanted time has gone, the day moves to tomorrow. `timeOn(day)` gives the time to use after switching day.
 */
export function useSchedule(times: string[], wantedDay: number, wantedTime: string) {
  const days = useNextDays();
  const now = useSyncExternalStore(never, minutesNow, () => -1);
  const past = (day: number, t: string) => day === 0 && minutesOf(t) <= now;
  const time = times.includes(wantedTime) ? wantedTime : times[0];
  const day = past(wantedDay, time) ? 1 : wantedDay;
  return {
    day,
    time,
    days: days.map((d) => ({ ...d, closed: times.every((t) => past(d.i, t)) })),
    isPast: (t: string) => past(day, t),
    timeOn: (d: number) => (past(d, time) ? times.find((t) => !past(d, t)) ?? time : time),
  };
}

export type SavedBooking = { id: string; service: string; area: string; tint: string; plan: string; when: string };

const KEY = "addy-bookings";
const CHANGED = "addy-bookings-changed";

function read() {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function write(list: SavedBooking[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* Private browsing can block storage. The WhatsApp request still works. */
  }
  window.dispatchEvent(new Event(CHANGED));
}

function parse(raw: string): SavedBooking[] {
  try {
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGED, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGED, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Booking requests made in this browser. No name or phone number is stored. */
export function useBookings() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  return useMemo(() => parse(raw), [raw]);
}

export function saveBooking(booking: Omit<SavedBooking, "id">) {
  write([{ ...booking, id: String(Date.now()) }, ...parse(read())].slice(0, 20));
}

export function removeBooking(id: string) {
  write(parse(read()).filter((b) => b.id !== id));
}
