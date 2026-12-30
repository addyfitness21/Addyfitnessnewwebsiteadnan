import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="[&_a]:transition-colors [&_a:not([aria-label]):hover]:text-lime text-white bg-pine rounded-[28px] w-full pt-9 px-5 pb-5 sm:px-8 flex flex-col gap-7">
      <div className="flex flex-wrap gap-y-7 gap-x-12 justify-between">
        <div className="flex-[1_1_280px] max-w-85 flex flex-col gap-3.5">
          <Link href="/" aria-label="AddyFitness home" className="self-start text-white"><Logo className="h-14" /></Link>
          <p className="text-[14px] leading-[1.55] text-ash">AddyFitness offers online doctor consultations in India, with personal diet plans and live fitness training to support your treatment.</p>
          <address className="not-italic flex flex-col gap-1.5 text-[15px] leading-[1.45] text-[#D4D6CD] [&>a]:py-1">
            {site.address && <span>{site.address}</span>}
            <a href="tel:+919861787335">{site.phoneLabel}</a>
            <a href="mailto:help@addyfitness.com">help@addyfitness.com</a>
            <span className="text-ash">Mon–Fri, 8am–5pm IST</span>
            <span className="pt-1 text-ash">Not for emergencies. If it’s urgent, call 112 or go to your nearest hospital.</span>
          </address>
        </div>
        <nav aria-label="Footer" className="flex-[3_1_300px] md:flex-[3_1_560px] grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4">
          <div className="flex flex-col gap-1 text-[15px] [&>a]:py-1.5">
            <Link href="/healthcare" className="py-1 text-[16px] font-bold text-white">Doctors</Link>
            <Link href="/healthcare/endocrinologist">Online endocrinologist</Link>
            <Link href="/healthcare/gynaecologist">Gynaecologist consultation</Link>
            <Link href="/healthcare/general-physician">General physician</Link>
            <Link href="/healthcare/mental-health">Mental health support</Link>
            <Link href="/#calc">BMI & BMR calculator</Link>
          </div>
          <div className="flex flex-col gap-1 text-[15px] [&>a]:py-1.5">
            <Link href="/nutrition" className="py-1 text-[16px] font-bold text-white">Diet plans</Link>
            <Link href="/nutrition/weight-loss">Weight loss diet plan</Link>
            <Link href="/nutrition/diabetes">Diabetes diet plan</Link>
            <Link href="/nutrition/pcos">PCOS diet plan</Link>
            <Link href="/nutrition/thyroid">Thyroid diet plan</Link>
            <Link href="/nutrition/pregnancy">Pregnancy diet plan</Link>
          </div>
          <div className="flex flex-col gap-1 text-[15px] [&>a]:py-1.5">
            <Link href="/training" className="py-1 text-[16px] font-bold text-white">Training</Link>
            <Link href="/training/live-workout-session">Online personal training</Link>
            <Link href="/training/yoga">Online yoga classes</Link>
            <Link href="/training/hiit-liit">HIIT & cardio workouts</Link>
            <Link href="/training/zumba">Zumba & dance fitness</Link>
            <Link href="/training/senior-workout">Senior citizen workouts</Link>
          </div>
          <div className="flex flex-col gap-1 text-[15px] [&>a]:py-1.5">
            <Link href="/management" className="py-1 text-[16px] font-bold text-white">Company</Link>
            <Link href="/management/franchise">Gym franchise</Link>
            <Link href="/about">About us</Link>
            <Link href="/blog">Health blog</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/login">Log in</Link>
          </div>
        </nav>
      </div>
      <div className="flex flex-wrap gap-y-2.5 gap-x-5 justify-between items-center text-[13px] text-ash border-t border-moss pt-4">
        <span>© 2026 AddyFitness. All rights reserved.</span>
        <div className="flex flex-wrap gap-y-1.5 gap-x-4.5 items-center">
          <Link href="/legal/terms" className="text-ash">Terms</Link>
          <Link href="/legal/privacy" className="text-ash">Privacy</Link>
          <Link href="/legal/refunds" className="text-ash">Refund & cancellation</Link>
          <a href="https://www.linkedin.com/company/addy-fitness/" aria-label="AddyFitness on LinkedIn" className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-coal text-white" target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
            </svg>
          </a>
          <a href="https://wa.me/919861787335" aria-label="Chat with AddyFitness on WhatsApp" className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-lime text-black" target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
