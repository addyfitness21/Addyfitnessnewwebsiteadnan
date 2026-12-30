"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "@/components/icons";
import { Doctors } from "@/components/Doctors";
import { Faq } from "@/components/home/Faq";
import { HowItWorks } from "@/components/home/HowItWorks";
import type { Talk } from "@/components/LiveChat";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { cardGrid, doctorCard, HelpCard, ProductCard } from "@/components/ProductCard";
import { specialists } from "@/lib/catalog";
import { money } from "@/lib/site";

const chips = ["Diabetes", "Thyroid", "PCOS", "Anxiety", "Periods", "Stress", "Fever"];
/** What people actually type, matched to the right doctor. */
const everyday: Record<string, string> = {
  endocrinologist: "sugar weight gain tired",
  gynaecologist: "pcod pregnant women lady white discharge",
  "general-physician": "bp blood pressure headache cough stomach acidity gas vomiting infection weakness anaemia",
  "mental-health": "depression sad tension panic insomnia psychologist",
};
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

/** Sample chat on the last card. It only says who can help, never what is wrong. */
const talks: Talk[] = [
  ["I feel tired all the time. Which doctor do I need?", "Tell us what you feel. We’ll point you to the right one."],
  ["My periods are irregular.", "A gynaecologist can help. You can talk in private, by video or phone."],
  ["My sugar is high. Who should I talk to?", "An endocrinologist. Keep your reports ready for the call."],
  ["I can’t sleep. I feel stressed.", "A psychologist can help. We’ll find you a time."],
];

export function HealthcareView() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = specialists.filter((d) => `${d.title} ${d.plain} ${d.for} ${d.line} ${everyday[d.slug] ?? ""}`.toLowerCase().includes(q));
  const toList = () => document.getElementById("specialists")?.scrollIntoView();
  const v = {
    query,
    onQuery: (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
    chips: chips.map((label) => {
      const on = q === label.toLowerCase();
      return { label, ...pill(on), pick: () => setQuery(on ? "" : label) };
    }),
    empty: shown.length === 0,
  };

  return (
    <PageShell bookBar>
      <PageHero
        active="healthcare" bands="bands-health"
        title="Your doctor, on call."
        text={`See a specialist on video or phone, from ${money(Math.min(...specialists.flatMap((d) => d.fee ?? [])))}.`}
        field={
          <form role="search" onSubmit={(e) => { e.preventDefault(); toList(); }} className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-1.5 shadow-[0_16px_36px_-20px_rgb(11_75_71/0.7)] focus-within:outline-2 focus-within:outline-pine">
            <Search size={20} className="flex-none" />
            <label htmlFor="q" className="sr-only">What is troubling you?</label>
            <input id="q" type="search" enterKeyHint="search" value={v.query} onChange={v.onQuery} placeholder="e.g. sugar, stress" className="min-h-12 min-w-0 flex-1 bg-transparent text-[17px] text-black outline-none [&::-webkit-search-cancel-button]:hidden" />
            <button type="submit" className="min-h-12 flex-none rounded-full bg-pine px-5 text-[16px] font-semibold text-white hover:bg-coal sm:px-6">Find<span className="max-lg:hidden"> a doctor</span></button>
          </form>
        }
        link={{ label: "Not sure? Talk to us free", href: "/booking?v=healthcare" }}
        cutout="woman"
      />
      <section id="specialists" className="mx-auto flex w-full max-w-344 flex-col gap-6 px-2 pb-6 pt-8 sm:px-4 lg:pt-10">
        <h2 className="h2 max-w-190">Choose your specialist</h2>
        <div role="group" aria-label="Common problems" className="no-bar -mx-2 flex gap-1.5 overflow-x-auto px-2 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {v.chips.map((c, n) => (
            <button key={n} type="button" aria-pressed={q === c.label.toLowerCase()} onClick={c.pick} className="min-h-11 flex-none px-4 rounded-full border-[1.5px] border-pine text-[14px] font-semibold" style={{ background: c.bg, color: c.fg }}>{c.label}</button>
          ))}
        </div>
        <div className={q ? "flex flex-wrap items-center gap-3 text-[16px]" : "sr-only"}>
          <p role="status">{q && !v.empty ? <>Doctors who can help with <strong>{v.query.trim()}</strong></> : ""}</p>
          {q && <button type="button" onClick={() => setQuery("")} className="min-h-11 rounded-full bg-white px-4 text-[15px] font-semibold hover:bg-mint">Show all doctors</button>}
        </div>
        <div className={cardGrid}>
          {[...shown].sort((a, b) => Number(b.available) - Number(a.available)).map((d) => <ProductCard key={d.slug} {...doctorCard(d)} />)}
          {!v.empty && (
            <HelpCard after={shown.length} href="/booking?v=healthcare" title="Not sure who to see?" text="Talk to us first. We’ll guide you to the right doctor." talks={talks} />
          )}
        </div>
        {v.empty && (
          <div className="bg-white rounded-[24px] p-7 flex flex-wrap gap-4 justify-between items-center">
            <span className="text-[16px]">No match for “{v.query}”. Our free health consult will point you to the right doctor.</span>
            <Link href="/booking?v=healthcare" className="inline-flex items-center px-5 min-h-12 rounded-full bg-pine text-white text-[14px] font-semibold">Book free consult</Link>
          </div>
        )}
      </section>
      <Doctors />
      <HowItWorks />
      <Faq />
    </PageShell>
  );
}
