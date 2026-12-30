"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { removeBooking, useBookings } from "@/lib/browser";
import { isMobile, waLink } from "@/lib/site";

/** Remove this note once an SMS/WhatsApp OTP service is connected. */
const DEMO = <p className="rounded-[14px] bg-butter px-4 py-3 text-[13px] leading-[1.5]"><strong>Demo login.</strong> Text messages aren’t connected yet, so no code is sent. Enter any 4 digits to look around.</p>;

export function LoginView() {
  const bookings = useBookings();
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const [stage, setStage] = useState(0);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState(["", "", "", ""]);
  const [error, setError] = useState("");

  function go(to: number, problem = "") {
    setError(problem);
    if (!problem) setStage(to);
  }

  function type(i: number, value: string) {
    const digits = value.replace(/\D/g, "");
    if (!digits) return setCode(code.map((d, n) => (n === i ? "" : d)));
    const entered = digits.length === 2 && code[i] ? digits.replace(code[i], "") || code[i] : digits;
    setCode(code.map((d, n) => entered[n - i] ?? d));
    boxes.current[Math.min(3, i + entered.length)]?.focus();
  }

  const v = {
    s0: stage === 0,
    s1: stage === 1,
    s2: stage === 2,
    toOtp: () => go(1, isMobile(phone) ? "" : "Enter a valid 10-digit mobile number."),
    toHome: () => go(2, code.every(Boolean) ? "" : "Enter all 4 digits."),
    toPhone: () => { setCode(["", "", "", ""]); go(0); },
  };

  return (
    <main className="flex min-h-dvh flex-wrap gap-3 bg-paper p-2 text-black sm:p-3">
      <section className="relative flex-[1_1_520px] min-w-0 overflow-hidden bg-pine text-white rounded-[28px] p-7 flex flex-col justify-between gap-10 min-h-140">
        <Photo name="homeYoga" sizes="(max-width: 1100px) 100vw, 900px" preload className="object-[50%_60%]" />
        <span className="absolute inset-0 bg-linear-to-t from-pine via-pine/75 to-pine/25" />
        <Link href="/" aria-label="AddyFitness home" className="relative self-start text-white"><Logo className="h-12" /></Link>
        <div className="relative mt-auto flex flex-col gap-5">
          <h1 className="font-display text-[clamp(47px,5.9vw,95px)] leading-[1]">Welcome<br /><span className="text-lime">back.</span></h1>
          <p className="max-w-105 text-[17px] leading-[1.55] text-fog">Keep track of the sessions, diet plans and doctor consults you’ve asked for.</p>
        </div>
        <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-2">
          <span className="p-4 rounded-[18px] bg-coal text-[14px]">Training requests</span>
          <span className="p-4 rounded-[18px] bg-coal text-[14px]">Diet plan requests</span>
          <span className="p-4 rounded-[18px] bg-coal text-[14px]">Doctor requests</span>
        </div>
      </section>
      <section className="flex-[1_1_480px] min-w-0 bg-white rounded-[28px] py-10 px-7 flex items-center justify-center">
        <div className="w-full max-w-105 flex flex-col gap-5.5">
          {v.s0 && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[32px] tracking-[-0.03em]">Log in or sign up</h2>
                <span className="text-[15px] text-muted">We’ll send a one-time code to your phone.</span>
              </div>
              <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">Mobile number <span className="flex gap-2">
                  <span className="inline-flex items-center px-3.5 rounded-[14px] bg-paper text-[16px] text-black">+91</span>
                  <input type="tel" inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="98XXXXXXXX" className="flex-1 min-w-0 field" />
                </span></label>
              <button type="button" onClick={v.toOtp} className="min-h-14 rounded-full bg-pine text-white text-[16px] font-semibold">Get OTP</button>
              {error && <p role="alert" className="text-[14px] font-semibold text-[#B3261E]">{error}</p>}
              {DEMO}
              <span className="text-[12px] leading-[1.5] text-muted">By continuing you agree to our <Link href="/legal/terms" className="underline">Terms</Link> and <Link href="/legal/privacy" className="underline">Privacy Policy</Link>.</span>
            </div>
          )}
          {v.s1 && (
            <div className="flex flex-col gap-5">
              <button type="button" onClick={v.toPhone} className="self-start min-h-11 px-3.5 rounded-full bg-paper text-[14px] font-semibold text-black">← Change number</button>
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[32px] tracking-[-0.03em]">Enter the code</h2>
                <span className="text-[15px] text-muted">For +91 {phone}</span>
              </div>
              <div className="flex gap-2.5">
                {code.map((digit, i) => (
                  <input key={i} ref={(el) => { boxes.current[i] = el; }} aria-label={`Digit ${i + 1}`} inputMode="numeric" autoComplete="off" value={digit} onChange={(e) => type(i, e.target.value)} onKeyDown={(e) => { if (e.key === "Backspace" && !digit) boxes.current[i - 1]?.focus(); }} className="h-16 min-w-0 flex-1 rounded-[16px] border-[1.5px] border-[#DCDDD5] text-center text-[26px] font-bold focus:border-pine" />
                ))}
              </div>
              {error && <p role="alert" className="text-[14px] font-semibold text-[#B3261E]">{error}</p>}
              <button type="button" onClick={v.toHome} className="min-h-14 rounded-full bg-pine text-white text-[16px] font-bold">Verify & continue</button>
              {DEMO}
            </div>
          )}
          {v.s2 && (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center gap-3">
                <h2 className="text-[28px] tracking-[-0.03em]">Your Addy</h2>
                <button type="button" onClick={v.toPhone} className="min-h-11 px-3.5 rounded-full bg-paper text-[13px] font-semibold text-black">Log out</button>
              </div>
              <span className="text-[13px] font-bold tracking-[0.12em] text-muted">REQUESTS FROM THIS DEVICE</span>
              {bookings.length === 0 && <p className="rounded-[20px] bg-paper p-5 text-[15px] leading-[1.5] text-muted">Nothing here yet. When you book a session, diet plan or doctor on this device, it shows up here.</p>}
              {bookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between gap-3 rounded-[20px] p-4.5" style={{ background: b.tint }}>
                  <span className="flex flex-col gap-0.5">
                    <strong className="text-[17px]">{b.service}</strong>
                    <span className="text-[13px] text-[#2B2D25]">{b.when} · {b.plan}</span>
                    <span className="text-[12px] font-semibold text-[#2B2D25]">Confirmed when our team replies</span>
                  </span>
                  <span className="flex flex-none flex-wrap justify-end gap-1.5">
                    <a href={waLink(`Hi AddyFitness, I'd like to change my booking request: ${b.service}, ${b.when}.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-pine px-4 text-[13px] font-semibold text-white">Change</a>
                    <button type="button" onClick={() => removeBooking(b.id)} aria-label={`Remove ${b.service} from this list`} className="min-h-11 rounded-full bg-white px-4 text-[13px] font-semibold">Remove</button>
                  </span>
                </div>
              ))}
              <Link href="/booking" className="flex justify-center items-center min-h-13 rounded-full border-[1.5px] border-pine text-black text-[15px] font-semibold">+ Book something new</Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
