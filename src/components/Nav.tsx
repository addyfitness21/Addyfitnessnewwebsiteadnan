"use client";

import Link from "next/link";
import { useRef } from "react";
import { site, waLink } from "@/lib/site";
import { ArrowRight, ArrowUpRight } from "./icons";
import { Logo, LogoMark, LogoWords } from "./Logo";

const links = [
  ["training", "Training", "Live classes from home"],
  ["nutrition", "Nutrition", "Diet plans for your condition"],
  ["healthcare", "Doctors", "Video or phone consult"],
  ["management", "Management", "Software and support for gyms"],
  ["about", "About", "Who we are"],
  ["contact", "Contact", "WhatsApp, call or email"],
] as const;

const line = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", "aria-hidden": true } as const;

export function Nav({ active }: { active: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const link = (id: string) =>
    `rounded-full px-3.5 py-2.5 text-[14px] font-medium no-underline transition-colors ${id === active ? "bg-lime text-black" : "text-white hover:bg-moss"}`;

  return (
    // Phones: words, lifter in the centre, menu button. Wider screens: full logo, menu, buttons.
    <nav aria-label="Main" className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 px-4 py-4 text-black sm:flex sm:justify-between sm:gap-x-4 sm:px-7">
      <Link href="/" aria-label="AddyFitness home" className="flex min-h-11 items-center justify-self-start">
        <LogoWords className="h-8 text-pine sm:hidden" />
        <Logo className="h-12 max-sm:hidden" />
      </Link>

      <Link href="/" aria-hidden="true" tabIndex={-1} className="sm:hidden"><LogoMark className="h-11" /></Link>

      <div className="hidden items-center gap-0.5 rounded-full bg-pine p-1 xl:flex">
        {links.map(([id, label]) => (
          <Link key={id} href={`/${id}`} aria-current={id === active ? "page" : undefined} className={link(id)}>{label}</Link>
        ))}
      </div>

      <div className="flex items-center justify-end gap-2">
        <Link href="/login" className="rounded-full bg-white/85 px-4 py-3 text-[14px] font-medium text-black no-underline hover:bg-white max-xl:hidden">Log in</Link>
        {/* On phones, Book is in the menu, and at the bottom of the screen on pages that sell something */}
        <Link href="/booking?v=healthcare" className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-pine py-2 pl-4 pr-2 text-[14px] font-bold text-white no-underline max-sm:hidden">
          Book a doctor
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-lime text-black"><ArrowUpRight size={14} /></span>
        </Link>
        <button type="button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog" aria-label="Open menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-pine text-white xl:hidden">
          <svg {...line}><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </div>

      {/* Full-screen menu for phones and tablets. The browser handles Escape and keeps focus inside. */}
      <dialog ref={menu} aria-label="Menu" className="h-dvh max-h-none w-full max-w-none bg-pine text-white">
        <div className="flex min-h-full flex-col gap-6 px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-6 sm:px-10">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={close} aria-label="AddyFitness home" className="text-white"><Logo /></Link>
            <button type="button" onClick={close} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
              <svg {...line}><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center">
            {links.map(([id, label, hint]) => (
              <li key={id} className="border-b border-white/15">
                <Link href={`/${id}`} onClick={close} aria-current={id === active ? "page" : undefined} className={`flex min-h-[clamp(52px,9.4svh,76px)] items-center justify-between gap-4 ${id === active ? "text-lime" : ""}`}>
                  <span className="flex flex-col"><span className="text-[clamp(21px,3.4svh,28px)] font-semibold leading-[1.15] tracking-[-0.035em]">{label}</span><span className="text-[14px] text-fog">{hint}</span></span>
                  <ArrowRight size={18} className="flex-none" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 text-[16px] font-semibold">
            <Link href="/healthcare#specialists" onClick={close} className="flex min-h-13 items-center justify-center rounded-full bg-lime text-black">Book a doctor</Link>
            <div className="grid grid-cols-3 text-center text-[15px]">
              <a href={waLink()} target="_blank" rel="noreferrer" className="py-3">WhatsApp</a>
              <a href={site.phoneHref} className="py-3">Call us</a>
              <Link href="/login" onClick={close} className="py-3">Log in</Link>
            </div>
          </div>
        </div>
      </dialog>
    </nav>
  );
}
