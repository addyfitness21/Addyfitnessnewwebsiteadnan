"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { PageShell } from "@/components/PageShell";
import { Photo } from "@/components/Photo";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/posts";
import { waLink } from "@/lib/site";

const filters = [["all", "All"], ["fitness", "Fitness"], ["nutrition", "Nutrition"], ["health", "Health"]];
const pill = (on: boolean) => ({ bg: on ? "#0B4B47" : "transparent", fg: on ? "#FFFFFF" : "#0F0A1F" });

export function BlogView() {
  const [filter, setFilter] = useState("all");
  const v = {
    filters: filters.map(([id, label]) => ({ label, ...pill(filter === id), pick: () => setFilter(id) })),
    posts: filter === "all" ? posts : posts.filter((p) => p.cats.includes(filter)),
  };

  return (
    <PageShell bookBar>
      <section className="light-bands bands-default text-black rounded-[28px] overflow-hidden">
        <Nav active="blog" />
        <div className="max-w-344 mx-auto pt-3 px-4 pb-4 sm:px-7 sm:pb-6 flex flex-col gap-5">
          <div className="flex flex-wrap justify-between items-end gap-5">
            <h1 className="font-display text-[clamp(40px,5vw,76px)] leading-[1]">The Addy journal</h1>
            <p className="max-w-95 text-[17px] leading-[1.55] text-muted">Expert insights on fitness, nutrition and health — written for everyday Indian life.</p>
          </div>
          <Link href={`/blog/${posts[0].slug}`} className="flex flex-wrap gap-3 text-black">
            <span className="flex-[1_1_520px] min-w-0 relative min-h-60 bg-mint rounded-[24px] overflow-hidden">
              <Photo name="glucose" alt="Healthy plate of food beside a blood sugar meter" sizes="(max-width: 1024px) 100vw, 860px" preload />
            </span>
            <span className="flex-[1_1_380px] min-w-0 bg-white rounded-[24px] p-6 flex flex-col justify-between gap-5">
              <span className="flex flex-wrap gap-1.5">
                <span className="py-1.5 px-3 rounded-full bg-lime text-black text-[12px] font-bold">Featured</span>
                <span className="py-1.5 px-3 rounded-full bg-paper text-[12px] font-semibold">Diabetes</span>
              </span>
              <span className="flex flex-col gap-3">
                <strong className="text-[clamp(24px,2.2vw,32px)] leading-[1.1] tracking-[-0.03em]">Fitness and Diabetes: A Health Revolution in India</strong>
                <span className="text-[15px] leading-[1.55] text-muted">How a fitness-first lifestyle — exercise, nutrition and small daily changes — can help fight diabetes.</span>
              </span>
              <span className="flex justify-between items-center text-[13px] text-muted">{posts[0].date}<span className="inline-flex items-center gap-2 text-black font-bold text-[14px]">Read article<ArrowRight size={16} /></span></span>
            </span>
          </Link>
        </div>
      </section>
      <section className="max-w-344 w-full mx-auto pt-12 px-4 pb-6 flex flex-col gap-6">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h2 className="text-[clamp(30px,3.4vw,44px)] tracking-[-0.03em]">All articles</h2>
          <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-1.5">
            {v.filters.map((f, n) => (
              <button key={n} type="button" onClick={f.pick} className="min-h-11 px-4 rounded-full border-[1.5px] border-pine text-[14px] font-semibold" style={{ background: f.bg, color: f.fg }}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">{v.posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
      <section className="max-w-344 w-full mx-auto pt-8 px-4 pb-14">
        <div className="bg-lime rounded-[28px] py-9 px-7 flex flex-wrap justify-between items-center gap-6">
          <div className="flex flex-col gap-2 max-w-140">
            <h2 className="font-display text-[clamp(27px,3.0vw,41px)] leading-[1]">One health tip a week</h2>
            <span className="text-[16px] text-[#2B2D25]">Short and practical, on WhatsApp. Ask us to stop anytime.</span>
          </div>
          <a href={waLink("Hi AddyFitness, please send me the weekly health tip.")} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center rounded-full bg-pine px-6.5 text-[15px] font-bold text-white">Subscribe on WhatsApp</a>
        </div>
      </section>
    </PageShell>
  );
}
