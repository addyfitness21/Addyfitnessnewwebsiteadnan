"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { PageShell } from "@/components/PageShell";
import { PageHero, askAbout } from "@/components/PageHero";
import { useSchedule } from "@/lib/browser";
import { AlsoLike, dietCard, programCard } from "@/components/ProductCard";
import { Faq } from "@/components/home/Faq";
import { dietPlans, programs, team, type Specialist } from "@/lib/catalog";
import { Tick } from "@/components/Tick";
import { money } from "@/lib/site";

const modes = [["Video call", "Face-to-face from home"], ["Phone call", "Voice only, any phone"]];
const slotGroups: [string, string[]][] = [
  ["Morning", ["9:30 AM", "10:00 AM", "11:00 AM", "11:30 AM"]],
  ["Afternoon", ["1:00 PM", "2:30 PM", "3:00 PM"]],
  ["Evening", ["4:00 PM", "4:30 PM"]],
];

const allSlots = slotGroups.flatMap(([, slots]) => slots);

const diet = (slug: string) => dietCard(dietPlans.find((p) => p.slug === slug)!);
const training = (slug: string) => programCard(programs.find((p) => p.slug === slug)!);
/** Who stands in the header; a man when left out. */
const people: Record<string, "woman" | "call"> = { endocrinologist: "woman", gynaecologist: "call", "mental-health": "woman", gastroenterologist: "woman" };
/** Plans that support each speciality. */
const pairs: Record<string, ReturnType<typeof dietCard>[]> = {
  endocrinologist: [diet("diabetes"), diet("thyroid"), training("yoga")],
  gynaecologist: [diet("pcos"), diet("pregnancy"), training("yoga")],
  "general-physician": [diet("blood-pressure"), diet("anaemia"), training("live-workout-session")],
  "mental-health": [training("yoga"), training("live-workout-session"), training("hiit-liit")],
};

export function HealthcareDetailView({ doctor }: { doctor: Specialist }) {
  const doctors = [doctor.lead, ...team.filter((d) => d.slug === doctor.slug && d.name !== doctor.lead.name)];
  const [mode, setMode] = useState("Video call");
  const [wantedDay, setDay] = useState(1);
  const [wantedSlot, setSlot] = useState("11:00 AM");
  const { day, time: slot, days, isPast, timeOn } = useSchedule(allSlots, wantedDay, wantedSlot);

  const bookingHref = `/booking?${new URLSearchParams({ v: "healthcare", svc: doctor.title, plan: mode, day: String(day), time: slot })}`;
  const v = {
    modes: modes.map(([label, note]) => ({ label, note, on: mode === label, isVideo: label === "Video call", isPhone: label === "Phone call", border: mode === label ? "#0F0A1F" : "#E2E3DC", bg: mode === label ? "#E4F5F5" : "#FFFFFF", pick: () => setMode(label) })),
    days: days.map((d) => ({ ...d, bg: day === d.i ? "#0B4B47" : "#F1F0EE", fg: day === d.i ? "#FFFFFF" : "#0F0A1F", on: day === d.i, pick: () => { setSlot(timeOn(d.i)); setDay(d.i); } })),
    slotGroups: slotGroups.map(([label, slots]) => ({
      label,
      slots: slots.map((time) => ({ time, on: slot === time, past: isPast(time), border: slot === time ? "#0F0A1F" : "#DCDDD5", bg: slot === time ? "#0B4B47" : "#FFFFFF", fg: slot === time ? "#FFFFFF" : "#0F0A1F", pick: () => setSlot(time) })),
    })),
    modeLabel: mode,
    dateLabel: days[day].full,
    timeLabel: slot,
  };

  return (
    <PageShell bookBar={{ label: "Confirm time", href: bookingHref, price: money(doctor.fee), note: slot }}>
      <PageHero
        active="healthcare" bands="bands-health" crumbs={[["Doctors", "/healthcare"], [doctor.title]]}
        title={doctor.title} text={doctor.about}
        facts={[...(doctor.fee ? [`${money(doctor.fee)} a consult`] : []), "Video or phone"]}
        main={{ label: "Pick a time", href: "#book" }} link={askAbout(doctor.title)}
        cutout={people[doctor.slug] ?? "man"}
      />
      <section id="book" className="mx-auto grid w-full max-w-344 items-start gap-6 px-2 pb-12 pt-6 sm:px-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 flex flex-col gap-3.5">
          <div className="bg-white rounded-[28px] p-4 sm:p-6 flex flex-col gap-6">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-[21px] sm:text-[24px] leading-[1.2] tracking-[-0.02em]">1 · How would you like to consult?</h2>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-2.5">
              {v.modes.map((m, n) => (
                <button key={n} type="button" aria-pressed={m.on} onClick={m.pick} className="flex gap-3.5 items-center min-h-19 py-3.5 px-4.5 rounded-[18px] text-left border-[2px] text-black" style={{ borderColor: m.border, background: m.bg }}>
                  <span className="w-11 h-11 rounded-[14px] bg-pine text-mint inline-flex items-center justify-center flex-none">
                    {m.isVideo && (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="6" width="14" height="12" rx="2" />
                        <path d="m16 10 6-3v10l-6-3" />
                      </svg>
                    )}
                    {m.isPhone && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                      </svg>
                    )}
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="text-[16px] font-bold">{m.label}</span>
                    <span className="text-[14px] text-muted">{m.note}</span>
                  </span>
                  <Tick on={m.on} />
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-[28px] p-4 sm:p-6 flex flex-col gap-5">
            <h2 className="text-[21px] sm:text-[24px] leading-[1.2] tracking-[-0.02em]">2 · Pick a day</h2>
            <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-1 sm:gap-2">
              {v.days.map((d, n) => (
                <button key={n} type="button" aria-pressed={d.on} disabled={d.closed} onClick={d.pick} className="disabled:opacity-45 flex flex-col items-center gap-1 py-3.5 px-1 min-h-21 rounded-[18px]" style={{ background: d.bg, color: d.fg }}>
                  <span className="text-[12px] font-semibold">{d.wd}</span>
                  <span className="text-[24px] font-bold tracking-[-0.02em]">{d.num}</span>
                  <span className="text-[11px]">{d.mon}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-[28px] p-4 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <h2 className="text-[21px] sm:text-[24px] leading-[1.2] tracking-[-0.02em]">3 · Pick a time</h2>
              <span className="text-[13px] text-muted">Indian time. We confirm it on WhatsApp.</span>
            </div>
            {v.slotGroups.map((g, n) => (
              <div key={n} className="flex flex-col gap-2.5">
                <span className="text-[13px] font-bold text-muted">{g.label}</span>
                <div className="flex flex-wrap gap-2">
                  {g.slots.map((t, n) => (
                    <button key={n} type="button" aria-pressed={t.on} disabled={t.past} onClick={t.pick} className="disabled:line-through disabled:opacity-45 min-h-12 min-w-24 px-3.5 rounded-full text-[14px] font-semibold border-[1.5px]" style={{ borderColor: t.border, background: t.bg, color: t.fg }}>{t.time}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-pine text-white rounded-[28px] p-6 flex flex-col gap-5">
            <h2 className="text-[21px] sm:text-[24px] leading-[1.2] tracking-[-0.02em]">{doctors.length > 1 ? "You’ll talk to one of them" : "Who you’ll talk to"}</h2>
            <ul className="grid gap-5 sm:grid-cols-2">
              {doctors.map((d) => (
                <li key={d.name} className="flex items-center gap-4">
                  <span className="w-15 h-15 flex-none rounded-full bg-mint text-black inline-flex items-center justify-center text-[20px] font-bold">{d.initials}</span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <strong className="text-[18px] leading-[1.2]">{d.name}</strong>
                    <span className="text-[14px] leading-[1.4] text-fog">{d.role}</span>
                  </span>
                </li>
              ))}
            </ul>
            <span className="text-[13px] text-ash">We confirm your consulting doctor’s name and registration before your appointment.</span>
          </div>
        </div>
        <aside data-book-box aria-label="Appointment summary" className="min-w-0 lg:sticky lg:top-3 bg-mint rounded-[28px] p-6 flex flex-col gap-5">
          <strong className="text-[22px] tracking-[-0.02em]">Your appointment</strong>
          <div className="flex flex-col bg-white rounded-[18px] py-1.5 px-4">
            <div className="flex justify-between gap-3 py-3 border-b border-[#E7E8E1] text-[14px]">
              <span className="text-muted">Doctor</span>
              <strong>{doctor.title}</strong>
            </div>
            <div className="flex justify-between gap-3 py-3 border-b border-[#E7E8E1] text-[14px]">
              <span className="text-muted">How</span>
              <strong>{v.modeLabel}</strong>
            </div>
            <div className="flex justify-between gap-3 py-3 border-b border-[#E7E8E1] text-[14px]">
              <span className="text-muted">Date</span>
              <strong>{v.dateLabel}</strong>
            </div>
            <div className="flex justify-between gap-3 py-3 text-[14px]">
              <span className="text-muted">Time</span>
              <strong>{v.timeLabel}</strong>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[15px]">Consult fee <small className="text-muted">GST included</small></span>
            <strong className="text-[24px]">{money(doctor.fee)}</strong>
          </div>
          <Link href={bookingHref} className="flex justify-center items-center gap-2.5 min-h-14 rounded-full bg-pine text-white text-[16px] font-bold">Continue to booking<ArrowRight size={16} /></Link>
          <div className="flex flex-col gap-2 text-[13px] text-[#2B2D25]">
            <span>✓ Need another time? Message us to reschedule</span>
            <span>✓ Reminder and call link on WhatsApp</span>
            <span>✓ Keep reports ready to share on the call</span>
          </div>
        </aside>
      </section>
      {pairs[doctor.slug] && <AlsoLike title="Goes well with your consult" cards={pairs[doctor.slug]} />}
      <Faq />
    </PageShell>
  );
}
