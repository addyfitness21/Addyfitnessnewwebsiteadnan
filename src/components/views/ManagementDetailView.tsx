"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "@/components/icons";
import { PageShell } from "@/components/PageShell";
import { PageHero, askAbout } from "@/components/PageHero";
import { partnerModels, type PartnerModel } from "@/lib/catalog";
import type { ImageKey } from "@/lib/images";
import { isMobile, openWhatsApp, site } from "@/lib/site";

const steps = [
  ["Enquiry", "Tell us about you, your city and your plans."],
  ["Discovery call", "Meet our team, understand the model and costs."],
  ["Site evaluation", "We help assess location, size and local demand."],
  ["Agreement & setup", "Agree the scope, then prepare the space, staff and systems."],
  ["Launch", "Go live with AddyFitness, with support after day one."],
];
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

const photos: Record<string, ImageKey> = { "naming-partner": "gymFloor", "managing-partner": "gymDark", franchise: "gymRack" };

export function ManagementDetailView({ model }: { model: PartnerModel }) {
  const [choice, setChoice] = useState(model.title);
  const [space, setSpace] = useState("Not yet");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const v = {
    steps: steps.map(([title, text], i) => ({ n: i + 1, title, text, bg: i === 0 ? "#DFC9F8" : "#FFFFFF", fg: "#0F0A1F" })),
    models: partnerModels.map(({ title }) => ({ label: title, ...pill(choice === title), pick: () => setChoice(title) })),
    space: ["Yes", "Not yet", "Looking"].map((label) => ({ label, ...pill(space === label), pick: () => setSpace(label) })),
    submit: (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      if (!isMobile(String(f.get("phone")))) return setError("Enter a valid 10-digit mobile number.");
      setError("");
      openWhatsApp(`Hi AddyFitness, I'd like to enquire about the ${choice} model.\n\nName: ${f.get("name")}\nMobile: ${f.get("phone")}\nCity: ${f.get("city")}\nDo I have a space: ${space}`);
      setSent(true);
    },
    reset: () => setSent(false),
    sent,
    notSent: !sent,
    modelLabel: choice,
  };

  return (
    <PageShell bookBar={{ label: "Send an enquiry", href: "#book" }}>
      <PageHero
        active="management" bands="bands-gym" crumbs={[["Management", "/management"], [model.title]]}
        title={model.headline.join(" ")} text={`For ${model.best[0].toLowerCase()}${model.best.slice(1)}`}
        main={{ label: "Send an enquiry", href: "#book" }} link={askAbout(model.title)}
        photo={photos[model.slug] ?? "gymFloor"}
      />
      <section className="mx-auto grid w-full max-w-344 items-start gap-6 px-2 pb-12 pt-6 sm:px-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 flex flex-col gap-10">
          <div className="flex flex-col gap-3.5">
            <h2 className="text-[32px] tracking-[-0.03em]">How it works</h2>
            <p className="text-[17px] leading-[1.65] text-line max-w-180">{model.pitch}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] tracking-[-0.02em]">What you get</h2>
            <ul className="grid gap-3.5 rounded-[24px] bg-white p-5 sm:p-6">
              {model.gets.map((g) => <li key={g} className="flex items-start gap-3 text-[16px] leading-[1.4]"><span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-lilac"><Check size={13} /></span>{g}</li>)}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] tracking-[-0.02em]">From enquiry to launch</h2>
            <div className="flex flex-col gap-0">
              {v.steps.map((s, n) => (
                <div key={n} className="flex gap-4.5">
                  <div className="flex flex-col items-center">
                    <span className="w-11 h-11 rounded-full inline-flex items-center justify-center font-bold text-[15px] flex-none" style={{ background: s.bg, color: s.fg }}>{s.n}</span>
                    <span className="flex-1 w-0.5 bg-[#DCDDD5] min-h-6" />
                  </div>
                  <div className="flex flex-col gap-1 pb-6 pt-2.5">
                    <strong className="text-[18px]">{s.title}</strong>
                    <span className="text-[15px] leading-[1.5] text-muted">{s.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link href="/management#compare" className="flex flex-wrap justify-between items-center gap-4 bg-pine text-white rounded-[24px] p-6">
            <span className="flex flex-col gap-1">
              <strong className="text-[20px]">Not sure which model fits?</strong>
              <span className="text-[14px] text-fog">Compare Naming Partner, Managing Partner and Franchise.</span>
            </span>
            <span className="inline-flex items-center px-5 min-h-12 rounded-full bg-lilac text-black text-[14px] font-bold">Compare models</span>
          </Link>
        </div>
        <aside data-book-box id="book" aria-label="Enquiry form" className="min-w-0 lg:sticky lg:top-3 bg-white rounded-[28px] p-6">
          {v.notSent && (
            <form onSubmit={v.submit} className="flex flex-col gap-4.5">
              <div className="flex flex-col gap-1">
                <strong className="text-[22px] tracking-[-0.02em]">Talk to our partnerships team</strong>
                <span className="text-[14px] text-muted">Your details open in WhatsApp, ready to send.</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-bold text-muted">I’m interested in</span>
                <div className="flex flex-wrap gap-1.5">
                  {v.models.map((m, n) => (
                    <button key={n} type="button" onClick={m.pick} className="min-h-11 px-3.5 rounded-full border-[1.5px] border-pine text-[13px] font-semibold" style={{ background: m.bg, color: m.fg }}>{m.label}</button>
                  ))}
                </div>
              </div>
              <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">Full name<input type="text" name="name" required autoComplete="name" className="field bg-white" /></label>
              <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">Mobile number<input type="tel" name="phone" required autoComplete="tel" placeholder="+91" className="field bg-white" /></label>
              <label className="flex flex-col gap-2 text-[16px] font-semibold text-black">City<input type="text" name="city" required autoComplete="address-level2" className="field bg-white" /></label>
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-bold text-muted">Do you have a space?</span>
                <div className="flex gap-1.5 bg-paper p-1 rounded-full">
                  {v.space.map((o, n) => (
                    <button key={n} type="button" onClick={o.pick} className="flex-1 min-h-11 rounded-full text-[13px] font-semibold" style={{ background: o.bg, color: o.fg }}>{o.label}</button>
                  ))}
                </div>
              </div>
              {error && <p role="alert" className="text-[14px] font-semibold text-[#B3261E]">{error}</p>}
              <button type="submit" className="min-h-14 rounded-full bg-pine text-white text-[16px] font-bold">Send on WhatsApp</button>
              <span className="text-[12px] text-muted">Prefer to talk? Call {site.phoneLabel}</span>
            </form>
          )}
          {v.sent && (
            <div className="flex flex-col gap-4 items-start py-3">
              <span className="w-14 h-14 rounded-full bg-lilac inline-flex items-center justify-center">
                <Check size={24} className="text-black" />
              </span>
              <strong className="text-[24px] tracking-[-0.02em]">Almost done</strong>
              <span className="text-[15px] leading-[1.55] text-muted">Press send in WhatsApp to finish. Our partnerships team will then get back to you about the {v.modelLabel} model.</span>
              <button type="button" onClick={v.reset} className="min-h-11 px-4.5 rounded-full border-[1.5px] border-pine bg-transparent text-[14px] font-semibold text-black">Send another</button>
            </div>
          )}
        </aside>
      </section>
    </PageShell>
  );
}
