"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "@/components/icons";
import { PageShell } from "@/components/PageShell";
import { PageHero, askAbout } from "@/components/PageHero";
import { AlsoLike, dietCard, programCard } from "@/components/ProductCard";
import { batches, dietPlans, plansOf, programs, type Program } from "@/lib/catalog";
import { money, sum, waLink } from "@/lib/site";

const faqs = [
  ["What do I need to join?", "A phone or laptop with a camera, a stable internet connection and enough floor space for a mat. Your coach can suggest equipment-free options."],
  ["I am a complete beginner. Is this for me?", "Yes. Your coach gives easier and harder versions of the moves, and the free consult helps place you in the right batch."],
  ["Can I switch batches?", "Message us on WhatsApp and we will help you move when a spot is open in the other batch."],
  ["What if I miss a session?", "Let your coach know on WhatsApp. Ask about the missed-session policy on your free consult before you join."],
];
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

const dietPrice = dietPlans[0].price;

export function TrainingDetailView({ program }: { program: Program }) {
  const plans = plansOf(program);
  const soon = plans.length === 0;
  const [plan, setPlan] = useState(plans.length > 1 ? 1 : 0);
  const [batch, setBatch] = useState<keyof typeof batches>("Morning");
  const [diet, setDiet] = useState(false);
  const [open, setOpen] = useState(0);

  const planName = plans[plan]?.[0] ?? "1 month";
  const total = sum(program.price[planName] ?? null, diet ? dietPrice : 0);
  const bookingHref = `/booking?${new URLSearchParams({ v: "training", svc: program.title, plan: planName, batch, ...(diet && { extra: "Diet plan" }) })}`;
  const others = programs.filter((p) => p.slug !== program.slug && plansOf(p).length).slice(0, 2);
  const v = {
    included: [`${program.freq.replace("× / week", "")} live sessions every week`, `Level: ${program.level.toLowerCase()}`, "Real-time form correction by your coach", "Free fitness consult before you start", "Session links and reminders on WhatsApp", "Monthly progress check-in", "Options for different fitness levels"],
    week: program.week.map((what, i) => ({ day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], what, bg: what === "Rest" ? "#E7E8E1" : "#0B4B47", fg: what === "Rest" ? "#55584F" : "#FFFFFF" })),
    plans: plans.map(([label, note], i) => ({ label, note, price: money(program.price[label] ?? null), border: plan === i ? "#0F0A1F" : "#E2E3DC", bg: plan === i ? "#F5FBD8" : "#FFFFFF", pick: () => setPlan(i) })),
    batches: (Object.keys(batches) as (keyof typeof batches)[]).map((label) => ({ label, time: batches[label], ...pill(batch === label), pick: () => setBatch(label) })),
    toggleDiet: () => setDiet(!diet),
    dietBg: diet ? "#FFF1E5" : "#FFFFFF",
    dietBox: diet ? "#0F0A1F" : "#FFFFFF",
    summary: `${planName} · ${batch}${diet ? " · + diet" : ""}`,
    faqs: faqs.map(([q, a], i) => ({ q, a, open: open === i, sign: open === i ? "−" : "+", toggle: () => setOpen(open === i ? -1 : i) })),
  };

  return (
    <PageShell bookBar={soon ? undefined : { label: "Book this batch", href: bookingHref, price: money(total), note: planName }}>
      <PageHero
        active="training" bands="bands-training" crumbs={[["Training", "/training"], [program.title]]}
        title={program.title} text={program.desc}
        facts={[soon ? "Coming soon" : `${money(program.price["1 month"] ?? null)} a month`, program.freq.replace("× / week", " days a week"), program.dur]}
        main={soon ? { label: "Notify me", href: waLink(`Hi AddyFitness, please tell me when ${program.title} batches open.`) } : { label: "Book my batch", href: "#book" }} link={askAbout(program.title)}
        photo={program.image}
      />
      <section className="mx-auto grid w-full max-w-344 items-start gap-6 px-2 pb-12 pt-6 sm:px-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 flex flex-col gap-10">
          <div className="flex flex-col gap-3.5">
            <h2 className="text-[32px] tracking-[-0.03em]">About this program</h2>
            <p className="text-[17px] leading-[1.65] text-line max-w-180">{program.about}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] tracking-[-0.02em]">What’s included</h2>
            <ul className="grid gap-x-8 gap-y-3.5 rounded-[24px] bg-white p-5 sm:grid-cols-2 sm:p-6">
              {v.included.map((i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-[1.45]"><span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-lime"><Check size={13} /></span>{i}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] tracking-[-0.02em]">A typical week</h2>
            <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-1.5">
              {v.week.map((d, n) => (
                <div key={n} className="rounded-[16px] py-3.5 px-1.5 text-center flex flex-col gap-1.5" style={{ background: d.bg, color: d.fg }}>
                  <span className="text-[13px] font-bold">{d.day}</span>
                  <span className="text-[11px] max-sm:hidden">{d.what}</span><span className="text-[11px] sm:hidden">{d.what === "Rest" ? "–" : "●"}</span>
                </div>
              ))}
            </div>
            <span className="text-[13px] text-muted">Two batches a day: {batches.Morning} and {batches.Evening}.</span>
          </div>
          <div className="flex flex-wrap gap-4.5 items-center bg-pine text-white rounded-[24px] p-6">
            <span className="w-18 h-18 rounded-full bg-lime text-black inline-flex items-center justify-center text-[24px] font-bold">AA</span>
            <div className="flex-[1_1_260px] flex flex-col gap-1">
              <span className="text-[12px] font-bold tracking-[0.14em] text-ash">PROGRAM LEAD</span>
              <strong className="text-[22px]">Adnan Ali</strong>
              <span className="text-[14px] text-fog">Founder · Biotechnologist, Nutritionist, Certified Personal Trainer</span>
            </div>
            <Link href="/about" className="inline-flex items-center px-4.5 min-h-11 rounded-full bg-moss text-white text-[14px] font-semibold">Meet the team</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <h2 className="mt-0 mx-0 mb-1.5 text-[24px] tracking-[-0.02em]">Questions</h2>
            {v.faqs.map((q, n) => (
              <div key={n} className="bg-white rounded-[18px] overflow-hidden">
                <button type="button" onClick={q.toggle} aria-expanded={q.open} className="w-full min-h-14 flex justify-between items-center gap-3 py-4 px-5 bg-transparent text-left text-[16px] font-semibold text-black">{q.q}<span className="text-[22px] font-normal">{q.sign}</span></button>
                {q.open && (
                  <p className="pt-0 px-5 pb-4.5 text-[15px] leading-[1.6] text-muted">{q.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
        <aside data-book-box id="book" aria-label="Book this program" className="max-lg:order-first min-w-0 lg:sticky lg:top-3 bg-white rounded-[28px] p-6 flex flex-col gap-5.5 [box-shadow:0_1px_0_#E2E3DC]">
          <div className="flex justify-between items-baseline gap-3">
            <strong className="text-[22px] tracking-[-0.02em]">Book this program</strong>
          </div>
          {soon && <p className="rounded-[18px] bg-lime p-4.5 text-[15px] leading-[1.5]">{program.title} batches are coming soon. Message us and we’ll tell you the moment they open.</p>}
          {!soon && <>
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-bold text-muted">Plan length</span>
            {v.plans.map((p, n) => (
              <button key={n} type="button" onClick={p.pick} className="flex justify-between items-center min-h-15 px-4.5 rounded-[16px] text-[15px] font-semibold text-left border-[2px] text-black" style={{ borderColor: p.border, background: p.bg }}>
                <span className="flex flex-col gap-0.5">
                  <span>{p.label}</span>
                  <span className="text-[12px] font-medium text-muted">{p.note}</span>
                </span>
                <span>{p.price}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-bold text-muted">Batch</span>
            <div className="flex gap-1.5 bg-paper p-1 rounded-full">
              {v.batches.map((b, n) => (
                <button key={n} type="button" onClick={b.pick} className="flex min-h-13 flex-1 flex-col items-center justify-center rounded-full text-[14px] font-semibold leading-tight" style={{ background: b.bg, color: b.fg }}>{b.label}<span className="text-[11px] font-medium opacity-80">{b.time}</span></button>
              ))}
            </div>
          </div>
          <button type="button" onClick={v.toggleDiet} className="flex items-center gap-3.5 min-h-16 py-3 px-4 rounded-[16px] border-[2px] border-dashed border-[#E0A472] text-left text-black" style={{ background: v.dietBg }}>
            <span className="flex-none w-6 h-6 rounded-[6px] border-[2px] border-pine inline-flex items-center justify-center" style={{ background: v.dietBox }}>
              <Check size={12} className="text-white" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-bold">Add a matching diet plan</span>
              <span className="text-[13px] text-muted">2 months, built by our nutritionist · + {money(dietPrice)}</span>
            </span>
          </button>
          <div className="flex justify-between items-center border-t border-[#E2E3DC] pt-4.5">
            <span className="text-[14px] text-muted">{v.summary}</span>
            <strong className="text-[22px]">{money(total)}</strong>
          </div>
          <Link href={bookingHref} className="flex justify-center items-center gap-2.5 min-h-14 rounded-full bg-pine text-white text-[16px] font-semibold">Continue to booking<ArrowRight size={16} /></Link>
          </>}
          <a href={waLink(`Hi AddyFitness, I have a question about ${program.title}.`)} className="flex justify-center items-center gap-2 min-h-12 rounded-full bg-paper text-black text-[14px] font-semibold" target="_blank" rel="noreferrer">Questions? Ask on WhatsApp</a>
          <span className="text-[12px] text-muted">Batch training price, GST included. For one-to-one training, ask us on WhatsApp.</span>
        </aside>
      </section>
      <AlsoLike cards={[...others.map(programCard), dietCard(dietPlans[0])]} />
    </PageShell>
  );
}
