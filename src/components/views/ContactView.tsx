"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "@/components/icons";
import { LiveChat, type Talk } from "@/components/LiveChat";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { isMobile, openWhatsApp, site, waLink } from "@/lib/site";

const topics = ["Doctor consult", "Diet plan", "Training", "Gym partnership", "Something else"];
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

/** Sample chat in the header. Keep the replies true to what the site offers. */
const talks: Talk[] = [
  ["How do I book a doctor?", "Tell us what’s wrong and a time that suits you. We’ll confirm it."],
  ["Do you have a diet plan for diabetes?", "Yes. Everyday Indian meals, planned around your sugar and medicines."],
  ["Do I have to pay first?", "No. We confirm your slot and the price with you before you pay."],
  ["I own a gym. Can we work together?", "Yes, in three ways. Tell us a little about your gym."],
];

export function ContactView() {
  const [topic, setTopic] = useState("Doctor consult");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const v = {
    topics: topics.map((label) => ({ label, ...pill(topic === label), pick: () => setTopic(label) })),
    submit: (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      if (!isMobile(String(f.get("phone")))) return setError("Enter a valid 10-digit mobile number.");
      setError("");
      const email = f.get("email") ? `\nEmail: ${f.get("email")}` : "";
      openWhatsApp(`Hi AddyFitness, I need help with: ${topic}\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")}${email}\n\n${f.get("message")}`);
      setSent(true);
    },
    reset: () => setSent(false),
    sent,
    notSent: !sent,
    topicLabel: topic === "Something else" ? "support" : topic.toLowerCase(),
  };

  return (
    <PageShell>
      <PageHero
        active="contact" bands="bands-default"
        title="Let’s talk."
        text="A question about doctors, diet, training or your gym? We’re one message away."
        main={{ label: "WhatsApp us", href: waLink() }} link={{ label: "Call us", href: site.phoneHref }}
      >
        <LiveChat talks={talks} className="h-72 md:h-full" edge="inset-x-1 bottom-1" reply="bg-mint" />
      </PageHero>
      <section id="message" className="max-w-310 w-full mx-auto pt-12 px-4 pb-14 flex flex-wrap gap-6 items-start">
        <div className="flex-[1_1_360px] min-w-0 flex flex-col gap-4">
          <h2 className="text-[clamp(34px,4vw,52px)] leading-[1.02] tracking-[-0.035em]">Send us a message</h2>
          <p className="text-[16px] leading-[1.55] text-muted">Tell us what you need and the right expert will get back to you.</p>
          <ul className="mt-2 border-t border-black/10">
            {[["WhatsApp", site.phoneLabel, waLink()], ["Call", site.phoneLabel, site.phoneHref], ["Email", site.email, `mailto:${site.email}`]].map(([label, value, href]) => (
              <li key={label} className="border-b border-black/10">
                <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="flex min-h-15 items-center gap-4 text-[17px] hover:text-moss"><span className="w-22 flex-none text-muted">{label}</span><strong className="min-w-0 [overflow-wrap:anywhere]">{value}</strong></a>
              </li>
            ))}
          </ul>
          <p className="text-[16px] text-muted">Want to book straight away? <Link href="/booking" className="inline-block py-2 font-semibold text-black underline underline-offset-4">Go to booking</Link></p>
        </div>
        <div className="flex-[2_1_520px] min-w-0 bg-white rounded-[28px] p-7">
          {v.notSent && (
            <form onSubmit={v.submit} className="flex flex-col gap-4.5">
              <div className="flex flex-col gap-2">
                <span className="text-[16px] font-semibold">I need help with</span>
                <div className="flex flex-wrap gap-1.5">
                  {v.topics.map((t, n) => (
                    <button key={n} type="button" onClick={t.pick} className="min-h-11 px-4 rounded-full border-[1.5px] border-pine text-[14px] font-semibold" style={{ background: t.bg, color: t.fg }}>{t.label}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
                <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">Full name<input type="text" name="name" required autoComplete="name" className="field" /></label>
                <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">Phone<input type="tel" name="phone" required autoComplete="tel" inputMode="tel" placeholder="10-digit number" className="field" /></label>
              </div>
              <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">Email (optional)<input type="email" name="email" autoComplete="email" className="field" /></label>
              <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">How can we help?<textarea name="message" required rows={5} className="field py-3.5 [resize:vertical]" /></label>
              {error && <p role="alert" className="text-[14px] font-semibold text-[#B3261E]">{error}</p>}
              <button type="submit" className="self-start min-h-14 px-8 rounded-full bg-pine text-white text-[16px] font-semibold">Send on WhatsApp</button>
            </form>
          )}
          {v.sent && (
            <div className="flex flex-col gap-3.5 items-start py-6">
              <span className="w-14 h-14 rounded-full bg-lime inline-flex items-center justify-center">
                <Check size={24} className="text-black" />
              </span>
              <strong className="text-[26px] tracking-[-0.02em]">Almost done</strong>
              <span className="text-[15px] text-muted">Press send in WhatsApp to finish, and our {v.topicLabel} team will reply there.</span>
              <button type="button" onClick={v.reset} className="min-h-11 px-4.5 rounded-full border-[1.5px] border-pine bg-transparent text-[14px] font-semibold text-black">Send another</button>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
