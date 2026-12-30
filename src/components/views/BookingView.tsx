"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Tick } from "@/components/Tick";
import { ArrowLeft, ArrowRight, Check, WhatsApp } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { PageShell } from "@/components/PageShell";
import { useSearchParams } from "next/navigation";
import { saveBooking, useSchedule } from "@/lib/browser";
import { dietPlans, partnerModels, plansOf, programs, specialists } from "@/lib/catalog";
import { isMobile, money, openWhatsApp, sum, waLink } from "@/lib/site";

type Area = "training" | "nutrition" | "healthcare" | "management";
type Service = { label: string; hint: string; price: string };
type AreaInfo = { label: string; tint: string; hint: string; planHead: string; services: Service[]; plans: string[]; times: string[]; dateHead: string };

const openPrograms = programs.filter((p) => plansOf(p).length > 0);
const openDoctors = specialists.filter((d) => d.available);

const talk = ["Video call", "Phone call"];
const talkHints: Record<string, string> = { "Video call": "Face-to-face from home", "Phone call": "Voice only, any phone" };

/** The first service in training, nutrition and healthcare is always the free consult. */
const areas: Record<Area, AreaInfo> = {
  healthcare: { label: "Doctor consult", tint: "#BFE7E8", hint: "On video or phone", planHead: "How would you like to talk?", services: [{ label: "Free health consult", hint: "Not sure who to see? Start here", price: "Free" }, ...openDoctors.map((d) => ({ label: d.title, hint: `For ${d.for}`, price: money(d.fee) }))], plans: talk, times: ["9:30 AM", "11:00 AM", "1:00 PM", "3:00 PM", "4:30 PM"], dateHead: "Which day suits you?" },
  nutrition: { label: "Diet plan", tint: "#FFD9C2", hint: "Meals for your health", planHead: "What do you need?", services: [{ label: "Free diet consult", hint: "Not sure which plan? Start here", price: "Free" }, ...dietPlans.map((p) => ({ label: p.title, hint: p.period, price: money(p.price) }))], plans: ["Diet only", "Diet + workout"], times: ["10:00 AM", "12:00 PM", "4:00 PM", "4:30 PM"], dateHead: "Which day should we call you?" },
  training: { label: "Training", tint: "#E3F48F", hint: "Live online classes", planHead: "For how long?", services: [{ label: "Free fitness consult", hint: "Not sure where to begin? Start here", price: "Free" }, ...openPrograms.map((p) => ({ label: p.title, hint: p.freq.replace("× / week", " days a week"), price: `From ${plansOf(p)[0][1]}` }))], plans: ["1 month", "3 months", "6 months"], times: ["6:00 AM", "7:00 PM"], dateHead: "When would you like to start?" },
  management: { label: "For gyms", tint: "#DFC9F8", hint: "Grow or run your gym", planHead: "How would you like to talk?", services: [...partnerModels].reverse().map((m) => ({ label: `${m.title} call`, hint: m.tag, price: "Free call" })), plans: talk, times: ["11:00 AM", "2:00 PM", "4:00 PM"], dateHead: "Which day should we call you?" },
};

function plansFor(area: Area, service: number) {
  if (service === 0 && (area === "training" || area === "nutrition")) return ["Free consult"];
  if (area === "training") return plansOf(openPrograms[service - 1]).map(([length]) => length as string);
  return areas[area].plans;
}

/** Service 0 is the free consult, so paid services start at 1. */
function priceOf(area: Area, service: number, plan: string, extra: string) {
  if (area === "management" || service === 0) return 0;
  if (area === "healthcare") return openDoctors[service - 1].fee;
  if (area === "nutrition") return dietPlans[service - 1].price;
  const price = plansOf(openPrograms[service - 1]).find(([length]) => length === plan);
  return sum(price ? openPrograms[service - 1].price[price[0]] ?? null : null, extra === "Diet plan" ? dietPlans[0].price : 0);
}

/** The diet price is fixed; the optional workout is priced on the consult. */
const priceLabel = (area: Area, service: number, plan: string, extra: string) =>
  `${money(priceOf(area, service, plan, extra))}${plan === "Diet + workout" ? " + workout" : ""}`;

const choice = (on: boolean) => `flex w-full items-center gap-3.5 rounded-[18px] border-2 px-4 text-left text-black ${on ? "border-pine bg-[#EDF8F7]" : "border-[#E2E3DC] bg-white hover:border-[#9FB9B5]"}`;
const chip = (on: boolean) => `disabled:line-through disabled:opacity-45 ${on ? "bg-pine text-white" : "bg-paper text-black hover:bg-mint"}`;
const label = "text-[17px] font-semibold text-black";
const steps = ["Service", "Time", "Details", "Confirm"];

function Problem({ id, children }: { id: string; children?: string }) {
  return children ? <span id={id} role="alert" className="text-[15px] font-semibold text-[#B3261E]">{children}</span> : null;
}

export function BookingView() {
  const params = useSearchParams();

  const startArea = (params.get("v") ?? "") in areas ? (params.get("v") as Area) : "healthcare";
  const startService = areas[startArea].services.findIndex(({ label }) => label === params.get("svc"));
  const startDay = Number(params.get("day") ?? 1);

  const [step, setStep] = useState(startService > 0 ? 1 : 0);
  const [area, setArea] = useState<Area>(startArea);
  const [service, setService] = useState(Math.max(0, startService));
  const [plan, setPlan] = useState(Math.max(0, plansFor(startArea, Math.max(0, startService)).indexOf(params.get("plan") ?? "")));
  const [wantedDay, setDay] = useState(startDay >= 0 && startDay <= 6 ? Math.floor(startDay) : 1);
  const [time, setTime] = useState(params.get("time") ?? (params.get("batch") === "Evening" ? "7:00 PM" : "6:00 AM"));
  const [extra, setExtra] = useState(params.get("extra") ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pay, setPay] = useState("UPI (GPay, PhonePe, Paytm)");
  const [agreed, setAgreed] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; agreed?: string }>({});
  const top = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const seen = useRef("");

  const cur = areas[area];
  const times = cur.times.includes(time) || !params.get("time") ? cur.times : [time, ...cur.times];
  const { day, time: slot, days, isPast, timeOn } = useSchedule(times, wantedDay, time);
  const serviceName = cur.services[service].label;
  const plans = plansFor(area, service);
  const planName = plans[plan];
  const free = service === 0 && area !== "management";
  const call = area === "management";
  const total = free || call ? "Free" : priceLabel(area, service, planName, extra);
  const when = `${days[day].full}, ${slot}`;
  const message = [
    `Hi AddyFitness, I'd like to book: ${serviceName} (${cur.label})`,
    "",
    `Plan: ${planName}${extra ? ` · ${extra}` : ""}`,
    `Price: ${total}`,
    `Preferred time: ${when}`,
    `Name: ${name.trim()}`,
    `Mobile: +91 ${phone}`,
    ...(free || call ? [] : [`Preferred payment: ${pay}`]),
  ].join("\n");

  /* Each new step starts at its own title, so nobody lands halfway down the page. */
  const screen = done ? "done" : String(step);
  useEffect(() => {
    if (seen.current && seen.current !== screen) {
      top.current?.scrollIntoView({ block: "start" });
      heading.current?.focus({ preventScroll: true });
    }
    seen.current = screen;
  }, [screen]);

  function next(e: React.FormEvent) {
    e.preventDefault();
    const found: typeof errors = {};
    if (step === 2 && !name.trim()) found.name = "Please type your name.";
    if (step === 2 && !isMobile(phone)) found.phone = "Please type a 10-digit mobile number.";
    if (step === 3 && !agreed) found.agreed = "Please tick this box to continue.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(first)?.focus();
    if (step < 3) return setStep(step + 1);
    saveBooking({ service: serviceName, area: cur.label, tint: cur.tint, plan: planName, when });
    openWhatsApp(message);
    setDone(true);
  }

  function goTo(to: number) {
    setErrors({});
    setStep(to);
  }

  function restart() {
    setStep(0);
    setDone(false);
    pickService(0);
    setAgreed(false);
  }

  function pickService(i: number) {
    setService(i);
    setPlan(0);
    setExtra("");
  }

  const digits = phone.length;
  const summary = [
    { label: "Booking", value: serviceName, step: 0 },
    { label: plans === talk ? "How" : "Plan", value: extra ? `${planName} · ${extra}` : planName, step: 1 },
    { label: "When", value: step >= 1 || done ? when : "Next step", step: 1 },
    { label: "Name", value: name.trim() || "Not added yet", step: 2 },
    ...(phone && step > 2 ? [{ label: "Mobile", value: `+91 ${phone}`, step: 2 }] : []),
  ];
  const title = ["What would you like to book?", "Pick a time", "Your details", "Check and send"][step];

  return (
    <PageShell help={false}>
      <section className="light-bands bands-default text-black rounded-[28px] overflow-hidden">
        <Nav active="none" />
        <div className="relative mx-auto flex min-h-32 w-full max-w-310 flex-col justify-center gap-2 px-5 pb-6 pr-[42%] pt-1 sm:min-h-40">
          <h1 className="font-display text-[clamp(32px,4.4vw,60px)] leading-[1]">Book in 4 steps</h1>
          <span className="text-[15px] text-line">Stuck? <a href={waLink("Hi AddyFitness, I need help with a booking.")} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4" target="_blank" rel="noreferrer">Ask on WhatsApp</a></span>
          <Image src="/people/indian-doctor-call.webp" alt="" width={899} height={1200} preload decoding="sync" sizes="300px" className="rise pointer-events-none absolute right-0 top-1 h-[150%] w-auto max-w-none sm:right-[6%]" />
        </div>
      </section>

      <section ref={top} className="mx-auto grid w-full max-w-310 items-start gap-4 pb-10 pt-3 sm:px-4 lg:grid-cols-[minmax(0,1fr)_370px]">
        <ol aria-label="Booking steps" className="grid grid-cols-4 gap-1.5 px-2 sm:px-0 lg:col-span-2">
          {steps.map((name, i) => {
            const past = done || i < step;
            const on = !done && i === step;
            return (
              <li key={name} aria-current={on ? "step" : undefined}>
                <button type="button" disabled={done || i >= step} onClick={() => goTo(i)} className={`flex min-h-12 w-full flex-col gap-2 text-left text-[14px] disabled:cursor-default sm:text-[15px] ${on ? "font-bold" : past ? "font-semibold" : "text-muted"}`}>
                  <span className="h-1.5 w-full overflow-hidden rounded-full bg-[#D9DAD2]"><span className={`block h-full origin-left rounded-full bg-pine transition-transform duration-500 ${past || on ? "" : "scale-x-0"}`} /></span>
                  <span className="flex items-center gap-1.5">{past && <Check size={13} className="text-pine" />}{name}{past && <span className="sr-only">, done</span>}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {done ? (
          <div className="flex min-w-0 flex-col items-start gap-4.5 rounded-[28px] bg-white p-5 py-9 sm:p-9">
            <span className="inline-flex h-18 w-18 items-center justify-center rounded-full bg-lime"><Check size={32} className="pop" /></span>
            <h2 ref={heading} tabIndex={-1} className="font-display text-[clamp(40px,6vw,56px)] leading-[1] outline-none">One last tap</h2>
            <p className="max-w-130 text-[17px] leading-[1.55] text-line">WhatsApp has opened with your message ready. <strong className="text-black">Press send there</strong> to request {serviceName} on {when}. Your booking is confirmed once our team replies.</p>
            <div className="flex flex-wrap gap-2 text-[15px] font-semibold">
              <button type="button" onClick={() => openWhatsApp(message)} className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-pine px-6 text-white"><WhatsApp size={20} />Open WhatsApp again</button>
              <Link href="/login" className="inline-flex min-h-13 items-center rounded-full border-[1.5px] border-pine px-6">View my requests</Link>
              <button type="button" onClick={restart} className="min-h-13 rounded-full px-4 underline underline-offset-4">Book something else</button>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={next} className="flex min-w-0 flex-col rounded-[28px] bg-white lg:min-h-125">
            <div key={step} className="step-in flex flex-1 flex-col gap-6 p-4 pt-6 sm:p-7">
              <h2 ref={heading} tabIndex={-1} className="text-[clamp(26px,7vw,32px)] font-semibold leading-[1.1] tracking-[-0.04em] outline-none">{title}</h2>

              {step === 0 && (
                <>
                  <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
                    {(Object.keys(areas) as Area[]).map((k) => (
                      <button key={k} type="button" aria-pressed={area === k} onClick={() => { setArea(k); pickService(0); }} className={`flex min-h-26 flex-col justify-between gap-2 rounded-[20px] border-[2.5px] p-3.5 text-left ${area === k ? "border-pine" : "border-transparent hover:brightness-95"}`} style={{ background: areas[k].tint }}>
                        <span className="flex w-full items-start justify-between gap-1"><strong className="text-[18px] leading-[1.15] tracking-[-0.02em]">{areas[k].label}</strong>{area === k && <Tick on />}</span>
                        <span className="text-[14px] leading-[1.3]">{areas[k].hint}</span>
                      </button>
                    ))}
                  </div>
                  <div role="group" aria-label={`Choose: ${cur.label}`} className="flex flex-col gap-2">
                    <span className={label}>Choose one</span>
                    {cur.services.map((o, i) => (
                      <button key={o.label} type="button" aria-pressed={service === i} onClick={() => pickService(i)} className={`${choice(service === i)} min-h-17 py-2.5`}>
                        <Tick on={service === i} />
                        <span className="flex min-w-0 flex-1 flex-col"><strong className="text-[17px] font-semibold leading-[1.25]">{o.label}</strong><span className="text-[14px] leading-[1.35] text-muted">{o.hint}</span></span>
                        <strong className="flex-none text-[16px]">{o.price}</strong>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div role="group" aria-label={cur.planHead} className="flex flex-col gap-2.5">
                    <span className={label}>{cur.planHead}</span>
                    {plans.map((name, i) => (
                      <button key={name} type="button" aria-pressed={plan === i} onClick={() => setPlan(i)} className={`${choice(plan === i)} min-h-16 py-2.5`}>
                        <Tick on={plan === i} />
                        <span className="flex flex-1 flex-col"><strong className="text-[17px] font-semibold leading-[1.25]">{name}</strong>{plans === talk && <span className="text-[14px] text-muted">{talkHints[name]}</span>}</span>
                        <strong className="text-[16px]">{free || call ? "Free" : priceLabel(area, service, name, extra)}</strong>
                      </button>
                    ))}
                  </div>
                  <div role="group" aria-label={cur.dateHead} className="flex flex-col gap-2.5">
                    <span className={label}>{cur.dateHead}</span>
                    <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                      {days.map((d) => (
                        <button key={d.i} type="button" aria-pressed={day === d.i} disabled={d.closed} aria-label={d.full} onClick={() => { setTime(timeOn(d.i)); setDay(d.i); }} className={`flex min-h-20 flex-col items-center justify-center rounded-[16px] ${chip(day === d.i)}`}>
                          <span className="text-[12px] font-semibold">{d.wd}</span>
                          <span className="text-[21px] font-bold leading-[1.25]">{d.num}</span>
                          <span className="text-[12px]">{d.mon}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div role="group" aria-label="Time" className="flex flex-col gap-2.5">
                    <span className={label}>What time?</span>
                    <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap">
                      {times.map((t) => (
                        <button key={t} type="button" aria-pressed={slot === t} disabled={isPast(t)} onClick={() => setTime(t)} className={`min-h-13 rounded-full text-[16px] font-semibold sm:px-5.5 ${chip(slot === t)}`}>{t}</button>
                      ))}
                    </div>
                    <span className="text-[14px] text-muted">Indian time. We confirm the exact time with you on WhatsApp.</span>
                  </div>
                </>
              )}

              {step === 2 && (
                <div className="flex max-w-130 flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className={label}>Your name</label>
                    <input id="name" type="text" autoComplete="name" placeholder="Type your full name" value={name} aria-invalid={!!errors.name} aria-describedby="name-problem" onChange={(e) => { setName(e.target.value); setErrors({ ...errors, name: undefined }); }} className="field" />
                    <Problem id="name-problem">{errors.name}</Problem>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className={label}>Your WhatsApp number</label>
                    <span className="relative flex">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 border-r border-[#C9CBC2] pr-3 text-[17px] font-semibold">+91</span>
                      <input id="phone" type="tel" autoComplete="tel-national" inputMode="numeric" placeholder="10-digit number" value={phone} aria-invalid={!!errors.phone} aria-describedby="phone-problem phone-help" onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "").slice(0, 12)); setErrors({ ...errors, phone: undefined }); }} className="field w-full pl-19 pr-13" />
                      {isMobile(phone) && <span className="absolute right-4 top-1/2 -translate-y-1/2"><Tick on /></span>}
                    </span>
                    <Problem id="phone-problem">{errors.phone}</Problem>
                    <span id="phone-help" className="text-[14px] text-muted">{digits > 0 && digits < 10 ? `${digits} of 10 digits` : "We only use it to confirm this booking. No password needed."}</span>
                  </div>
                </div>
              )}

              {step === 3 && (
                <>
                  {!(free || call) && (
                    <div role="group" aria-label="How to pay" className="flex flex-col gap-2">
                      <span className={label}>How would you like to pay later?</span>
                      {["UPI (GPay, PhonePe, Paytm)", "Debit / credit card", "Discuss on the call"].map((name) => (
                        <button key={name} type="button" aria-pressed={pay === name} onClick={() => setPay(name)} className={`${choice(pay === name)} min-h-15 text-[16px] font-semibold`}><Tick on={pay === name} />{name}</button>
                      ))}
                    </div>
                  )}
                  <p className="text-[16px] leading-[1.5] text-line"><strong className="text-black">You pay nothing now.</strong> The next button opens WhatsApp with your booking typed out. Press send there, and our team confirms your time{free || call ? "" : " and price"}.</p>
                  <div className="flex flex-col gap-2">
                    <label className={`${choice(agreed)} cursor-pointer py-4 text-[15px] leading-[1.5]`}>
                      <input id="agreed" type="checkbox" checked={agreed} aria-invalid={!!errors.agreed} aria-describedby="agreed-problem" onChange={(e) => { setAgreed(e.target.checked); setErrors({}); }} className="h-6 w-6 flex-none accent-pine" />
                      <span>I agree to the <Link href="/legal/terms" target="_blank" className="font-semibold underline">terms</Link> and the <Link href="/legal/refunds" target="_blank" className="font-semibold underline">refund & cancellation policy</Link>.</span>
                    </label>
                    <Problem id="agreed-problem">{errors.agreed}</Problem>
                  </div>
                </>
              )}
            </div>

            {/* Stays at the bottom of the screen, so the price and the next button are always in view */}
            <div className="sticky bottom-0 z-20 flex items-center gap-3 rounded-b-[28px] border-t border-[#E7E8E1] bg-white px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 sm:px-7 sm:py-4">
              {step > 0 && <button type="button" onClick={() => goTo(step - 1)} aria-label="Back" className="inline-flex h-13 w-13 flex-none items-center justify-center gap-2 rounded-full bg-paper text-[16px] font-semibold hover:bg-mint sm:w-auto sm:px-5"><ArrowLeft size={18} /><span className="max-sm:hidden">Back</span></button>}
              <span className={`flex min-w-0 flex-1 flex-col leading-[1.25] lg:invisible ${step === 3 ? "max-sm:hidden" : ""}`}><span className="truncate text-[13px] text-muted">{serviceName}</span><strong className="text-[18px]">{total}</strong></span>
              <button type="submit" className={`inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-pine px-6 text-[17px] font-semibold text-white hover:bg-coal sm:px-8 ${step === 3 ? "max-sm:flex-1" : "flex-none"}`}>{step < 3 ? <>Continue<ArrowRight size={17} /></> : <><WhatsApp size={20} />Send on WhatsApp</>}</button>
            </div>
          </form>
        )}

        <aside aria-label="Your booking" className={`flex min-w-0 flex-col gap-4 rounded-[28px] bg-pine p-5 text-white sm:p-6 lg:sticky lg:top-3 ${done ? "" : step === 3 ? "max-lg:row-start-2" : "max-lg:hidden"}`}>
          <h2 className="text-[22px] font-semibold tracking-[-0.03em]">Your booking</h2>
          <dl className="flex flex-col">
            {summary.map((r) => (
              <div key={r.label} className="flex min-h-13 items-center justify-between gap-3 border-t border-moss py-2 text-[15px]">
                <dt className="w-17 flex-none text-ash">{r.label}</dt>
                <dd className="m-0 min-w-0 flex-1 font-semibold leading-[1.3] [overflow-wrap:anywhere]">{r.value}</dd>
                {!done && r.step < step && <dd className="m-0"><button type="button" onClick={() => goTo(r.step)} aria-label={`Change ${r.label.toLowerCase()}`} className="min-h-11 rounded-full px-2 text-[14px] font-semibold text-lime underline underline-offset-4">Change</button></dd>}
              </div>
            ))}
          </dl>
          <div className="flex items-baseline justify-between border-t border-moss pt-4">
            <span className="text-[16px]">Total</span>
            <strong className="text-[28px] text-lime">{total}</strong>
          </div>
        </aside>
      </section>
    </PageShell>
  );
}
