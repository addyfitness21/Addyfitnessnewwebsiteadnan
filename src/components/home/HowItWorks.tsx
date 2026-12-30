"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";

const steps = [
  ["Pick a doctor", "Choose by your health problem."],
  ["Choose a time", "Video or phone, on a day that suits you."],
  ["Get your slot", "Send your request. We confirm on WhatsApp."],
  ["Talk from home", "Your advice and follow-up come on WhatsApp."],
];

const STEP_MS = 1400;
/** Beats in one round: each step in turn, then a rest with all four filled in. */
const ROUND = steps.length + 2;

/** One small card with four joined-up steps: down the side on a phone, across on a laptop. The line fills in step by step while on screen. */
export function HowItWorks() {
  const list = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState(false);
  const [now, setNow] = useState(ROUND - 1); // the last beat, with every step filled in

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    watch.observe(list.current!);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setInterval(() => setNow((n) => (n + 1) % ROUND), STEP_MS);
    return () => clearInterval(next);
  }, [seen]);

  return (
    <section aria-labelledby="how" className="py-6 lg:py-8">
      <div className="flex flex-col gap-6 rounded-[28px] bg-mint p-5 pt-6 sm:p-8 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <h2 id="how" className="text-balance text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[32px]">How your online consult works</h2>
          <Link href="/healthcare#specialists" className="inline-flex min-h-12 flex-none items-center gap-2 rounded-full bg-pine px-5 text-[16px] font-semibold text-white hover:bg-coal max-sm:hidden">Pick a doctor<ArrowRight size={16} /></Link>
        </div>
        <ol ref={list} className="grid lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="relative grid grid-cols-[40px_1fr] gap-x-3.5 pb-5 last:pb-0 lg:block lg:pb-0 lg:pr-6">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-0 left-[19px] top-10 w-0.5 bg-white lg:bottom-auto lg:left-10 lg:right-0 lg:top-[19px] lg:h-0.5 lg:w-auto">
                  <span className={`absolute inset-0 origin-top bg-pine transition-transform lg:origin-left ${now > i ? "duration-700" : "duration-200 max-lg:scale-y-0 lg:scale-x-0"}`} />
                </span>
              )}
              <span className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[17px] font-semibold transition-colors duration-300 ${now >= i ? "bg-pine text-white" : "bg-white text-pine"}`}>{i + 1}</span>
              <div className="flex flex-col gap-0.5 pt-1.5 lg:pt-3.5">
                <h3 className="text-[19px] font-semibold leading-[1.25] tracking-[-0.02em]">{title}</h3>
                <p className="text-pretty text-[16px] leading-[1.4] text-line">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
