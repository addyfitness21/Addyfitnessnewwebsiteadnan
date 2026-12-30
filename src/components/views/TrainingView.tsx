"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import type { Talk } from "@/components/LiveChat";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Photo } from "@/components/Photo";
import { cardGrid, HelpCard, ProductCard, programCard } from "@/components/ProductCard";
import { Steps } from "@/components/Steps";
import { batches, plansOf, programs, trainingPlans } from "@/lib/catalog";
import { money } from "@/lib/site";

const filters = [["all", "All"], ["weight", "Weight loss"], ["strength", "Strength"], ["yoga", "Yoga"], ["cardio", "Cardio"], ["senior", "Senior"]];
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

const lowest = Math.min(...programs.flatMap((p) => p.price["1 month"] ?? []));

/** Sample chat on the last card. Keep the replies true to the programs in the catalog. */
const talks: Talk[] = [
  ["I want to lose weight. Where do I start?", "Tell me your goal and any injuries. We’ll pick a class together."],
  ["Yoga or HIIT, which is better for me?", "Yoga for flexibility and calm. HIIT for heart health and fat loss."],
  ["Do I need gym equipment at home?", "No. A mat and some floor space are enough to begin."],
  ["I’m 62. Can I still work out?", "Yes. Senior Workout is gentle, with seated options."],
  ["What if I do an exercise wrong?", "I watch you live and correct your form as you move."],
];

export function TrainingView() {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? programs : programs.filter((p) => p.tags.includes(filter));
  const v = {
    filters: filters.map(([id, label]) => ({ label, ...pill(filter === id), pick: () => setFilter(id) })),
    countLabel: `${shown.length} ${shown.length === 1 ? "program" : "programs"} · all sessions live online`,
  };

  return (
    <PageShell bookBar={{ label: "Free fitness consult", href: "/booking?v=training" }}>
      <PageHero
        active="training" bands="bands-training"
        title="Train live. From home."
        text={`A real coach on your screen, from ${money(lowest)} a month.`}
        main={{ label: "Choose a class", href: "#programs" }} link={{ label: "Talk to a coach, free", href: "/booking?v=training" }}
        photo="workout"
      />
      <section id="programs" className="mx-auto flex w-full max-w-344 flex-col gap-6 px-2 pb-6 pt-8 sm:px-4 lg:pt-10">
        <div className="flex flex-wrap gap-5 justify-between items-end">
          <div className="flex flex-col gap-3">
            <h2 className="h2">Choose your program</h2>
            <p role="status" className="text-[16px] text-muted">{v.countLabel}</p>
          </div>
          <div role="group" aria-label="Filter programs" className="no-bar -mx-2 flex gap-1.5 overflow-x-auto px-2 py-1 sm:mx-0 sm:flex-wrap sm:px-0 max-sm:w-[calc(100%+1rem)]">
            {v.filters.map((f, n) => (
              <button key={n} type="button" onClick={f.pick} className="min-h-11 flex-none px-4.5 rounded-full border-[1.5px] border-pine text-[14px] font-semibold" style={{ background: f.bg, color: f.fg }}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className={cardGrid}>
          {[...shown].sort((a, b) => plansOf(b).length - plansOf(a).length).map((p) => <ProductCard key={p.slug} {...programCard(p)} />)}
          <HelpCard after={shown.length} href="/booking?v=training" title="Not sure which class?" text="Talk to a coach first, then decide." talks={talks} />
        </div>
      </section>
      <Steps title="How online training works" items={[
        { title: "Free fitness consult", text: "A coach learns your goal, history and any injuries." },
        { title: "Pick a batch", text: `Choose a program, plan length and a batch: ${batches.Morning} or ${batches.Evening}.` },
        { title: "Join live", text: "Get the session link on WhatsApp. Just tap and train." },
        { title: "Track progress", text: "Monthly check-ins on weight, strength and how you feel." },
      ]} />
      <section className="mx-auto grid w-full max-w-344 gap-3 px-2 pb-12 pt-6 sm:px-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-4 rounded-[28px] bg-white p-4 pt-6 sm:p-8">
          <h2 className="text-[28px] leading-[1.1] tracking-[-0.03em] sm:text-[34px]">Prices for every program</h2>
          <table className="w-full table-fixed border-collapse text-[14px] sm:text-[16px]">
            <thead>
              <tr className="text-[13px] text-muted sm:text-[14px]">
                <th scope="col" className="w-[37%] pb-3 text-left font-semibold">Program</th>
                {trainingPlans.map(([length]) => <th key={length} scope="col" className="pb-3 text-right font-semibold">{length}</th>)}
              </tr>
            </thead>
            <tbody>
              {programs.filter((p) => plansOf(p).length).map((p) => (
                <tr key={p.slug} className="border-t border-black/10">
                  <th scope="row" className="py-1 pr-2 text-left font-semibold leading-[1.25]"><Link href={`/training/${p.slug}`} className="flex min-h-12 items-center underline decoration-black/25 underline-offset-4 hover:decoration-black">{p.title}</Link></th>
                  {trainingPlans.map(([length]) => <td key={length} className="py-1 text-right font-semibold">{p.price[length] ? money(p.price[length]) : <span aria-label="Not sold" className="text-muted">–</span>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[13px] leading-[1.5] text-muted">Batch training, GST included. {programs.filter((p) => !plansOf(p).length).map((p) => p.title).join(" and ")} batches are coming soon.</p>
        </div>
        <Link href="/nutrition" className="group flex flex-col overflow-hidden rounded-[28px] bg-peach text-black">
          <span className="relative h-44 flex-none sm:h-56 lg:h-auto lg:min-h-44 lg:flex-1"><Photo name="thaliTable" sizes="(max-width: 1024px) 100vw, 520px" /></span>
          <span className="flex flex-col gap-2 p-5 sm:p-7">
            <strong className="text-[26px] leading-[1.08] tracking-[-0.03em]">Add a diet plan to your training</strong>
            <span className="text-[15px] leading-[1.5] text-line">Eat in a way that matches how you train. Add both in one booking.</span>
            <span className="mt-1 inline-flex items-center gap-2 font-bold">See diet plans<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
          </span>
        </Link>
      </section>
    </PageShell>
  );
}
