"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { ProductCard, dietCard } from "@/components/ProductCard";
import { Steps } from "@/components/Steps";
import { Faq, dietQuestions } from "@/components/home/Faq";
import { dietPlans } from "@/lib/catalog";
import { money } from "@/lib/site";

const filters = [["all", "All"], ["weight", "Weight"], ["condition", "Medical condition"], ["women", "Women"], ["age", "Kids & seniors"]];
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

const cheapest = dietPlans.reduce((a, b) => (b.price < a.price ? b : a));

/** On phones the long list opens with these many plans and a button for the rest. */
const firstOnPhones = 5;

export function NutritionView() {
  const [filter, setFilter] = useState("all");
  const [all, setAll] = useState(false);
  const shown = filter === "all" ? dietPlans : dietPlans.filter((p) => p.cat === filter);
  const short = !all && shown.length > firstOnPhones + 1;
  const v = {
    filters: filters.map(([id, label]) => ({ label, ...pill(filter === id), pick: () => setFilter(id) })),
    countLabel: `${shown.length} ${shown.length === 1 ? "plan" : "plans"} · workout plan available with each`,
  };

  return (
    <PageShell bookBar={{ label: "Start a diet plan", href: "/booking?v=nutrition" }}>
      <PageHero
        active="nutrition" bands="bands-nutrition"
        title="Eat for your body."
        text={`Diet plans from the food you already cook at home. From ${money(cheapest.price)} for ${cheapest.period}.`}
        main={{ label: "Find my plan", href: "#plans" }} link={{ label: "Free diet consult", href: "/booking?v=nutrition" }}
        cutout="thali"
      />
      <section id="plans" className="mx-auto flex w-full max-w-344 flex-col gap-6 px-2 pb-6 pt-8 sm:px-4 lg:pt-10">
        <div className="flex flex-wrap gap-5 justify-between items-end">
          <div className="flex flex-col gap-3">
            <h2 className="h2">What would you like help with?</h2>
            <p className="text-[16px] text-muted">{v.countLabel}</p>
          </div>
          <div role="group" aria-label="Filter plans" className="no-bar -mx-2 flex gap-1.5 overflow-x-auto px-2 py-1 sm:mx-0 sm:flex-wrap sm:px-0 max-sm:w-[calc(100%+1rem)]">
            {v.filters.map((f, n) => (
              <button key={n} type="button" onClick={f.pick} className="min-h-11 flex-none px-4.5 rounded-full border-[1.5px] border-pine text-[14px] font-semibold" style={{ background: f.bg, color: f.fg }}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map((p, i) => <ProductCard key={p.slug} {...dietCard(p)} className={short && i >= firstOnPhones ? "max-sm:hidden" : ""} />)}</div>
        {short && <button type="button" onClick={() => setAll(true)} className="min-h-14 rounded-full border-[1.5px] border-pine text-[17px] font-semibold active:bg-white sm:hidden">Show {shown.length - firstOnPhones} more plans</button>}
      </section>
      <Steps title="How your plan is made" items={[
        { title: "Share your details", text: "Goal, reports, food preferences, allergies and routine." },
        { title: "Consult a nutritionist", text: "A one-on-one call to understand what you eat today." },
        { title: "Get your plan", text: "Meals you can cook at home, plus a workout plan if you want it." },
        { title: "Adjust as you go", text: "Regular check-ins on WhatsApp keep the plan working." },
      ]} />
      <section className="mx-auto w-full max-w-344 px-2 pb-6 sm:px-4">
        <Link href="/healthcare" className="flex flex-wrap justify-between items-center gap-5 bg-mint rounded-[28px] p-5 sm:p-8 text-black">
          <span className="flex flex-col gap-2 max-w-180">
            <span className="text-[12px] font-bold tracking-[0.14em]">MEDICAL CONDITION?</span>
            <strong className="text-[clamp(26px,3vw,36px)] tracking-[-0.03em] leading-[1.1]">Pair your diet with a doctor consult for diabetes, thyroid or PCOS.</strong>
          </span>
          <span className="inline-flex items-center gap-2.5 px-5.5 min-h-13 rounded-full bg-pine text-white text-[15px] font-semibold">Find a doctor</span>
        </Link>
      </section>
      <Faq questions={dietQuestions} />
    </PageShell>
  );
}
