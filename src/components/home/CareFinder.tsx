"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { dietPlans, specialists } from "@/lib/catalog";
import { money } from "@/lib/site";

const concerns = [
  { name: "Diabetes", text: "Review your sugar levels, medicines and daily meals.", doctor: "endocrinologist", diet: "diabetes", color: "bg-mint" },
  { name: "Thyroid", text: "Go through your reports, symptoms and dose.", doctor: "endocrinologist", diet: "thyroid", color: "bg-leaf" },
  { name: "PCOS & periods", text: "Talk privately about periods, weight and hormones.", doctor: "gynaecologist", diet: "pcos", color: "bg-lilac" },
  { name: "Pregnancy", text: "Ask your questions at each stage, from home.", doctor: "gynaecologist", diet: "pregnancy", color: "bg-peach" },
  { name: "Blood pressure", text: "Check your readings and medicines with a doctor.", doctor: "general-physician", diet: "blood-pressure", color: "bg-butter" },
  { name: "Anaemia", text: "Understand your blood report and what to do next.", doctor: "general-physician", diet: "anaemia", color: "bg-lime" },
  { name: "Fever & cold", text: "Get advice on fever, cold, body pain and everyday problems.", doctor: "general-physician", color: "bg-mint" },
  { name: "Acidity & gut", text: "Start with a general physician. A gut specialist is coming soon.", doctor: "general-physician", color: "bg-leaf" },
  { name: "Stress & sleep", text: "Talk to someone about stress, anxiety and sleep.", doctor: "mental-health", color: "bg-lilac" },
].map((c) => ({ ...c, doctor: specialists.find((d) => d.slug === c.doctor)!, diet: dietPlans.find((d) => d.slug === c.diet) }));

const row = "flex min-h-14 items-center justify-between gap-3 rounded-full px-5 text-[16px] font-semibold";

/** Pick a problem, see the doctor for it, the fee, and a diet plan that supports it. */
export function CareFinder() {
  const [picked, setPicked] = useState(0);
  const { name, text, doctor, diet, color } = concerns[picked];

  return (
    <section id="find" aria-labelledby="find-title" className="grid gap-6 rounded-[28px] bg-white p-5 pt-8 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:p-10">
      <div className="flex flex-col gap-5 lg:gap-8">
        <div className="flex flex-col gap-2.5">
          <h2 id="find-title" className="h2">What do you need help with?</h2>
          <p className="text-[17px] leading-[1.5] text-muted">Pick one and we’ll show you the right doctor.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {concerns.map((c, i) => (
            <button key={c.name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)} className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors lg:min-h-13 lg:px-5.5 lg:text-[17px] ${i === picked ? "bg-pine text-white" : "bg-paper hover:bg-lime"}`}>{c.name}</button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className={`flex min-h-80 flex-col justify-between gap-6 rounded-[22px] p-5 transition-colors sm:p-7 lg:min-h-95 ${color}`}>
        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-medium text-line">For {name.toLowerCase().replace("pcos", "PCOS")}, see a</span>
          <strong className="text-[clamp(32px,3.6vw,50px)] font-semibold leading-[1.02] tracking-[-0.045em]">{doctor.title}</strong>
          <p className="max-w-95 text-[16px] leading-[1.5] text-line">{text}</p>
          <p className="text-[15px] text-line">With {doctor.lead.name}, on video or phone</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href={`/healthcare/${doctor.slug}`} className={`${row} bg-pine text-white hover:bg-coal`}>Book this doctor<span className="inline-flex items-center gap-2.5">{money(doctor.fee)}<ArrowRight size={16} /></span></Link>
          {diet
            ? <Link href={`/nutrition/${diet.slug}`} className={`${row} bg-white`}>Add a diet plan<span className="inline-flex items-center gap-2.5">{money(diet.price)}<ArrowRight size={16} /></span></Link>
            : <Link href="/booking?v=healthcare" className={`${row} bg-white`}>Not sure? Ask us first<span className="inline-flex items-center gap-2.5">Free<ArrowRight size={16} /></span></Link>}
        </div>
      </div>
    </section>
  );
}
