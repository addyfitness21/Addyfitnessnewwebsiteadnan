"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Spark } from "@/components/icons";
import { PageShell } from "@/components/PageShell";
import { PageHero, askAbout } from "@/components/PageHero";
import { AlsoLike, dietCard } from "@/components/ProductCard";
import { Faq, dietQuestions } from "@/components/home/Faq";
import { dietPlans, type DietPlan } from "@/lib/catalog";
import { money } from "@/lib/site";

type Pref = "veg" | "egg" | "nonveg";
const prefs: [Pref, string][] = [["veg", "Veg"], ["egg", "Egg"], ["nonveg", "Non-veg"]];
const days: Record<Pref, [string, string][]> = {
  veg: [["Early morning", "Warm water, soaked almonds"], ["Breakfast", "Vegetable poha with peanuts, a bowl of curd"], ["Lunch", "2 rotis, dal, mixed sabzi, salad"], ["Evening", "Roasted chana, green tea"], ["Dinner", "Paneer bhurji, sautéed vegetables, 1 roti"]],
  egg: [["Early morning", "Warm water, soaked almonds"], ["Breakfast", "2-egg vegetable omelette, 1 multigrain toast"], ["Lunch", "2 rotis, dal, mixed sabzi, salad"], ["Evening", "Boiled egg, fruit"], ["Dinner", "Egg curry, sautéed vegetables, 1 roti"]],
  nonveg: [["Early morning", "Warm water, soaked almonds"], ["Breakfast", "Besan chilla with mint chutney"], ["Lunch", "Rice (small bowl), fish curry, salad"], ["Evening", "Sprouts chaat, green tea"], ["Dinner", "Grilled chicken, sautéed vegetables, 1 roti"]],
};
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

export function NutritionDetailView({ plan }: { plan: DietPlan }) {
  const [pref, setPref] = useState<Pref>("veg");
  const [mode, setMode] = useState("Video call");
  const [workout, setWorkout] = useState(false);

  const twoMonths = plan.period === "2 months";
  const bookingHref = `/booking?${new URLSearchParams({ v: "nutrition", svc: plan.title, plan: workout ? "Diet + workout" : "Diet only", extra: mode })}`;
  /* Same group first, then the rest. */
  const others = dietPlans.filter((p) => p.slug !== plan.slug).sort((a, b) => Number(b.cat === plan.cat) - Number(a.cat === plan.cat)).slice(0, 3);
  const v = {
    included: ["Nutritionist consultation to start", "Personal diet chart", "Indian, home-cooked meal options", "Regular check-ins on WhatsApp", "Plan updates as you progress", "Optional home workout plan"],
    prefs: prefs.map(([id, label]) => ({ label, ...pill(pref === id), pick: () => setPref(id) })),
    meals: days[pref].map(([time, food]) => ({ time, food })),
    modes: ["Video call", "Phone call"].map((label) => ({ label, ...pill(mode === label), pick: () => setMode(label) })),
    toggleWorkout: () => setWorkout(!workout),
    workout,
    wBg: workout ? "#F5FBD8" : "#FFFFFF",
    wBox: workout ? "#0F0A1F" : "#FFFFFF",
  };

  return (
    <PageShell bookBar={{ label: "Start my plan", href: bookingHref, price: money(plan.price), note: plan.period }}>
      <PageHero
        active="nutrition" bands="bands-nutrition" crumbs={[["Nutrition", "/nutrition"], [plan.title]]}
        title={`${plan.title} diet plan`} text={plan.intro}
        facts={[`${money(plan.price)} for ${plan.period}`, "Veg, egg or non-veg"]}
        main={{ label: "Start my plan", href: "#book" }} link={askAbout(plan.title)}
        photo={plan.image}
      />
      <section className="mx-auto grid w-full max-w-344 items-start gap-6 px-2 pb-12 pt-6 sm:px-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] tracking-[-0.03em]">What’s included</h2>
            <ul className="grid gap-x-8 gap-y-3.5 rounded-[24px] bg-white p-5 sm:grid-cols-2 sm:p-6">
              {v.included.map((i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-[1.45]"><span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-peach"><Check size={13} /></span>{i}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] tracking-[-0.03em]">What we focus on</h2>
            <div className="flex flex-wrap gap-2">
              {plan.focus.map((f) => (
                <span key={f} className="inline-flex items-center gap-2.5 rounded-full bg-white px-4.5 py-3 text-[15px] font-semibold"><Spark size={14} />{f}</span>
              ))}
            </div>
            {plan.medical && <p className="rounded-[18px] bg-mint p-4.5 text-[15px] leading-[1.5]">This plan supports your medical care; it does not replace it. Share your reports on the consult, keep taking prescribed medicine and check changes with your doctor.</p>}
          </div>
          {plan.slug === "weight-loss" && <div className="flex flex-col gap-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-[28px] tracking-[-0.03em]">A sample day</h2>
              <div role="group" aria-label="Food preference" className="flex gap-1 bg-white p-1 rounded-full">
                {v.prefs.map((p, n) => (
                  <button key={n} type="button" onClick={p.pick} className="min-h-10 px-4 rounded-full text-[14px] font-semibold" style={{ background: p.bg, color: p.fg }}>{p.label}</button>
                ))}
              </div>
            </div>
            <div className="bg-pine text-white rounded-[24px] p-2">
              {v.meals.map((m, n) => (
                <div key={n} className="flex flex-wrap gap-y-2 gap-x-5 items-center py-4.5 px-4.5 border-b border-moss">
                  <span className="w-23 text-[13px] font-bold text-peach">{m.time}</span>
                  <span className="flex-[1_1_240px] text-[16px]">{m.food}</span>
                </div>
              ))}
              <p className="pt-4 px-4.5 pb-3 text-[13px] text-ash">Illustration only — your nutritionist sets portions and calories for you.</p>
            </div>
          </div>}
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] tracking-[-0.03em]">{twoMonths ? "Your 8 weeks" : "How your plan moves"}</h2>
            <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
              <div className="bg-white rounded-[20px] p-5 flex flex-col gap-2.5">
                <span className="text-[12px] font-bold tracking-[0.12em] text-muted">{twoMonths ? "WEEKS 1–2" : "STEP 1"}</span>
                <strong className="text-[18px]">Reset</strong>
                <span className="text-[14px] leading-[1.5] text-muted">Fix meal timing, water and portions.</span>
              </div>
              <div className="bg-white rounded-[20px] p-5 flex flex-col gap-2.5">
                <span className="text-[12px] font-bold tracking-[0.12em] text-muted">{twoMonths ? "WEEKS 3–4" : "STEP 2"}</span>
                <strong className="text-[18px]">Build</strong>
                <span className="text-[14px] leading-[1.5] text-muted">Add the right foods, and training if you want it.</span>
              </div>
              <div className="bg-white rounded-[20px] p-5 flex flex-col gap-2.5">
                <span className="text-[12px] font-bold tracking-[0.12em] text-muted">{twoMonths ? "WEEKS 5–6" : "STEP 3"}</span>
                <strong className="text-[18px]">Adjust</strong>
                <span className="text-[14px] leading-[1.5] text-muted">Tune the plan from your progress.</span>
              </div>
              <div className="bg-peach rounded-[20px] p-5 flex flex-col gap-2.5">
                <span className="text-[12px] font-bold tracking-[0.12em] text-line">{twoMonths ? "WEEKS 7–8" : "STEP 4"}</span>
                <strong className="text-[18px]">Sustain</strong>
                <span className="text-[14px] leading-[1.5] text-[#2B2D25]">Habits you can keep for good.</span>
              </div>
            </div>
          </div>
        </div>
        <aside data-book-box id="book" aria-label="Start this plan" className="max-lg:order-first min-w-0 lg:sticky lg:top-3 bg-white rounded-[28px] p-6 flex flex-col gap-5.5">
          <strong className="text-[22px] tracking-[-0.02em]">Start your plan</strong>
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-bold text-muted">Consultation by</span>
            <div className="flex gap-1.5 bg-paper p-1 rounded-full">
              {v.modes.map((o, n) => (
                <button key={n} type="button" onClick={o.pick} className="flex-1 min-h-11 rounded-full text-[14px] font-semibold" style={{ background: o.bg, color: o.fg }}>{o.label}</button>
              ))}
            </div>
          </div>
          <button type="button" onClick={v.toggleWorkout} className="flex items-center gap-3.5 min-h-16 py-3 px-4 rounded-[16px] border-[2px] border-dashed border-[#9CB833] text-left text-black" style={{ background: v.wBg }}>
            <span className="flex-none w-6 h-6 rounded-[6px] border-[2px] border-pine inline-flex items-center justify-center" style={{ background: v.wBox }}>
              <Check size={12} className="text-white" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-bold">Add the workout plan</span>
              <span className="text-[13px] text-muted">Home workouts matched to your diet</span>
            </span>
          </button>
          <div className="flex flex-col gap-2 bg-paper rounded-[16px] p-4">
            <div className="flex justify-between text-[14px]">
              <span>{plan.title} · {plan.period}</span>
              <span><s className="mr-1.5 text-muted">{money(plan.was)}</s>{money(plan.price)}</span>
            </div>
            {v.workout && (
              <div className="flex justify-between text-[14px]">
                <span>Workout plan</span>
                <span>On consult</span>
              </div>
            )}
            <div className="flex justify-between text-[16px] font-bold border-t border-[#DCDDD5] pt-2.5">
              <span>Total</span>
              <span>{money(plan.price)}{workout && " + workout"}</span>
            </div>
          </div>
          <Link href={bookingHref} className="flex justify-center items-center gap-2.5 min-h-14 rounded-full bg-pine text-white text-[16px] font-bold">Continue to booking<ArrowRight size={16} /></Link>
          <Link href="/#calc" className="flex justify-center items-center min-h-12 rounded-full bg-paper text-black text-[14px] font-semibold">Check my calorie target first</Link>
        </aside>
      </section>
      <AlsoLike title="Other plans people look at" cards={others.map(dietCard)} />
      <Faq questions={dietQuestions} />
    </PageShell>
  );
}
