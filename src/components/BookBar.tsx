"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";
import { WhatsApp } from "./icons";

export type Booking = { label: string; href: string; price?: string; note?: string };

/** Phones only: keeps booking within thumb's reach once the header has scrolled away. Hides while the page's own booking box is on screen. */
export function BookBar({ label, href, price, note }: Booking) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const update = () => {
      const box = document.querySelector("[data-book-box]")?.getBoundingClientRect();
      const boxOnScreen = box && box.top < window.innerHeight - 80 && box.bottom > 80;
      setShown(window.scrollY > window.innerHeight * 0.6 && !boxOnScreen);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div inert={!shown} className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-black/10 bg-white px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-300 motion-reduce:transition-none md:hidden ${shown ? "" : "translate-y-full"}`}>
      {price && <span className="flex min-w-24 flex-col pl-1 leading-[1.2]"><strong className="text-[19px]">{price}</strong><span className="text-[12px] text-muted">{note}</span></span>}
      <Link href={href} className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-pine text-[16px] font-semibold text-white">{label}</Link>
      <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-full bg-lime"><WhatsApp size={22} /></a>
    </div>
  );
}
