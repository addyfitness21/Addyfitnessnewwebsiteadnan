"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bolt, Drop, Flame, Heart, Minus, Moon, Plus, Ruler, Scale } from "@/components/icons";

type Tool = "bmi" | "cal" | "water" | "sleep" | "fat" | "hr" | "bmr";
type Sex = "m" | "f";
type Goal = "lose" | "keep" | "gain";
type State = { tool: Tool; sex: Sex; age: number; h: number; w: number; act: number; goal: Goal; wake: number; exMin: number; hot: boolean; waist: number; neck: number; hip: number; rhr: number };
type Bar = { name: string; note?: string; value: string; width: number; color: string };
type Result = {
  /** The answer in one line, then the sentence that explains it. */
  verdict: string; big: string; unit: string; text: string; tint: string;
  visual: React.ReactNode;
  facts: [label: string, value: string][];
  next: { title: string; text: string; href: string };
  /** True when the first thing to do is to see a doctor. */
  doctor?: boolean;
  method: string;
};

const tools: { id: Tool; label: string; Icon: typeof Scale }[] = [
  { id: "bmi", label: "Weight check", Icon: Scale },
  { id: "cal", label: "Calories", Icon: Flame },
  { id: "water", label: "Water", Icon: Drop },
  { id: "sleep", label: "Sleep", Icon: Moon },
  { id: "fat", label: "Body fat", Icon: Ruler },
  { id: "hr", label: "Heart rate", Icon: Heart },
  { id: "bmr", label: "At rest", Icon: Bolt },
];

/** The basic details each check really uses. Nothing else is asked. */
const needs: Record<Tool, ("sex" | "age" | "h" | "w")[]> = { bmi: ["h", "w"], cal: ["sex", "age", "h", "w"], water: ["w"], sleep: ["age"], fat: ["sex", "h", "w"], hr: ["age"], bmr: ["sex", "age", "h", "w"] };

/* Result colours: good, low, a little high, high, and neutral */
const good = "#DDF3CC", low = "#FFE3D0", mild = "#FBF3B4", high = "#FFD2CA", calm = "#D3EFF0";

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const feet = (cm: number) => { const inches = Math.round(cm / 2.54); return `${Math.floor(inches / 12)} ft ${inches % 12} in`; };
const clock = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440, h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

/** Half-circle dial. `zones` end where the next begins, in percent; `at` is where the visitor stands. */
function Dial({ zones, at, value, label }: { zones: [end: number, color: string][]; at: number; value: string; label: string }) {
  return (
    <div className="relative mx-auto w-full max-w-85">
      <svg viewBox="0 0 200 112" aria-hidden="true" className="block w-full overflow-visible">
        {zones.map(([end, color], i) => {
          const start = i ? zones[i - 1][0] : 0;
          return <path key={end} d="M16 100 A84 84 0 0 1 184 100" pathLength={100} fill="none" stroke={color} strokeWidth="17" strokeDasharray={`${end - start - (i < zones.length - 1 ? 1.2 : 0)} 200`} strokeDashoffset={-start} />;
        })}
        <g style={{ transform: `rotate(${clamp(at, 1, 99) * 1.8}deg)`, transformOrigin: "100px 100px" }} className="transition-transform duration-500 motion-reduce:transition-none">
          <circle cx="16" cy="100" r="12.5" fill="#0b4b47" stroke="#fff" strokeWidth="5" />
        </g>
      </svg>
      <span className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center leading-[1.25]"><strong className="text-[clamp(22px,2.4vw,30px)] font-semibold tracking-[-0.04em]">{value}</strong><span className="text-[14px] text-line">{label}</span></span>
    </div>
  );
}

function Bars({ bars }: { bars: Bar[] }) {
  return (
    <ul className="flex flex-col gap-3.5">
      {bars.map((b) => (
        <li key={b.name} className="flex flex-col gap-1.5">
          <span className="flex items-baseline justify-between gap-3 text-[15px]"><span><strong className="font-semibold">{b.name}</strong>{b.note && <span className="text-line"> · {b.note}</span>}</span><strong className="whitespace-nowrap font-semibold">{b.value}</strong></span>
          <span aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-white/75"><span className="block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${clamp(b.width, 3, 100)}%`, background: b.color }} /></span>
        </li>
      ))}
    </ul>
  );
}

/** Drag, or tap minus and plus for an exact number. */
function Slider({ id, label, value, unit, min, max, step = 1, hint, onChange }: { id: string; label: string; value: number; unit: string; min: number; max: number; step?: number; hint?: string; onChange: (n: number) => void }) {
  const move = (by: number) => onChange(clamp(value + by, min, max));
  const round = "inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper hover:bg-mint disabled:opacity-40";
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="flex flex-col text-[16px] font-semibold leading-[1.25]">{label}{hint && <span className="text-[14px] font-normal text-muted">{hint}</span>}</label>
        <span className="flex flex-none items-center gap-1">
          <button type="button" aria-label={`Less: ${label}`} disabled={value <= min} onClick={() => move(-step)} className={round}><Minus size={16} /></button>
          <span className="min-w-19 text-center text-[21px] font-semibold tracking-[-0.03em]">{value}<span className="text-[14px] font-medium tracking-normal text-muted"> {unit}</span></span>
          <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => move(step)} className={round}><Plus size={16} /></button>
        </span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={`${value} ${unit}`} onChange={(e) => onChange(+e.target.value)} className="slider" style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} />
    </div>
  );
}

function Choices<T extends string | number | boolean>({ label, options, value, onPick, columns = "grid-cols-2" }: { label: string; options: [T, string][]; value: T; onPick: (v: T) => void; columns?: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2">
      <span className="text-[16px] font-semibold">{label}</span>
      <div className={`grid gap-1.5 ${columns}`}>
        {options.map(([v, name]) => (
          <button key={name} type="button" aria-pressed={value === v} onClick={() => onPick(v)} className={`min-h-12 rounded-full px-2 text-[15px] font-semibold leading-[1.15] ${value === v ? "bg-pine text-white" : "bg-paper hover:bg-mint"}`}>{name}</button>
        ))}
      </div>
    </div>
  );
}

function calculate(s: State): Result {
  // Weight. BMI uses the Asian-Indian limits.
  const m2 = (s.h / 100) ** 2;
  const bmi = s.w / m2;
  const healthy = [Math.ceil(18.5 * m2), Math.floor(22.9 * m2)];
  const under = bmi < 18.5;

  // Calories. Nobody who is already underweight gets a weight-loss target.
  const goal = under && s.goal === "lose" ? "keep" : s.goal;
  const rest = 10 * s.w + 6.25 * s.h - 5 * s.age + (s.sex === "m" ? 5 : -161);
  const burn = rest * [1.2, 1.375, 1.55, 1.725, 1.9][s.act];
  const target = Math.max(s.sex === "m" ? 1500 : 1200, burn + { lose: -500, keep: 0, gain: 300 }[goal]);

  const plans = {
    workout: { title: "Live Workout Session", text: "Five coach-led classes a week to stay fit.", href: "/training/live-workout-session" },
    lose: { title: "Weight Loss diet", text: `A 2-month plan around ${fmt(target)} calories a day.`, href: "/nutrition/weight-loss" },
    gain: { title: "Weight Gain diet", text: `A 2-month plan around ${fmt(target)} calories a day.`, href: "/nutrition/weight-gain" },
  };
  const forWeight = under || goal === "gain" ? plans.gain : bmi >= 23 || goal === "lose" ? plans.lose : plans.workout;

  switch (s.tool) {
    case "bmi": {
      const over = s.w - healthy[1], short = healthy[0] - s.w;
      const [verdict, tint] = under ? ["Below the healthy range", low] : bmi < 23 ? ["In the healthy range", good] : bmi < 25 ? ["A little above the healthy range", mild] : ["Well above the healthy range", high];
      return {
        verdict, tint, big: bmi.toFixed(1), unit: "BMI",
        text: over > 0 ? `Losing about ${over} kg would bring you into the healthy range. Go slowly, around half a kilo a week.` : short > 0 ? `Gaining about ${short} kg would bring you into the healthy range.` : "Your weight suits your height. Regular exercise will help you stay here.",
        visual: <Dial at={((bmi - 15) / 20) * 100} zones={[[17.5, "#FFB98F"], [40, "#7CC36A"], [50, "#F2CF3B"], [100, "#F08573"]]} value={`${healthy[0]}–${healthy[1]} kg`} label="healthy for your height" />,
        facts: [["Your weight", `${s.w} kg`], ["Healthy BMI", "18.5 to 22.9"], [over > 0 ? "To lose" : short > 0 ? "To gain" : "To change", over > 0 ? `${over} kg` : short > 0 ? `${short} kg` : "Nothing"]],
        next: forWeight, doctor: under || bmi >= 25, method: "Uses BMI limits for Indian adults.",
      };
    }
    case "cal": {
      const protein = Math.round(s.w * (goal === "keep" ? 1.4 : 1.6));
      const fat = Math.round((target * 0.25) / 9);
      const carbs = Math.max(0, Math.round((target - protein * 4 - fat * 9) / 4));
      const total = protein * 4 + carbs * 4 + fat * 9;
      return {
        verdict: { lose: "To lose weight slowly", keep: "To stay at this weight", gain: "To gain weight slowly" }[goal], tint: calm, big: fmt(target), unit: "calories a day",
        text: under && s.goal === "lose" ? "You are already below the healthy range, so we show the calories to stay steady. Please speak to a doctor before losing weight." : `You use about ${fmt(burn)} calories on a normal day.`,
        visual: <Bars bars={[
          { name: "Carbs", note: "roti, rice, fruit", value: `${carbs} g`, width: (carbs * 400) / total, color: "#F2B632" },
          { name: "Protein", note: "dal, paneer, eggs", value: `${protein} g`, width: (protein * 400) / total, color: "#1D8A7E" },
          { name: "Fat", note: "oil, ghee, nuts", value: `${fat} g`, width: (fat * 900) / total, color: "#A46BE0" },
        ]} />,
        facts: [["Each main meal", `${fmt(target * 0.27)}`], ["Each snack", `${fmt(target * 0.095)}`], ["Change in a week", { lose: "About −0.5 kg", keep: "None", gain: "About +0.25 kg" }[goal]]],
        next: forWeight, doctor: under, method: "Mifflin–St Jeor formula with your activity. Three meals and two snacks.",
      };
    }
    case "water": {
      const base = s.w * 0.033, extra = (s.exMin / 30) * 0.35 + (s.hot ? 0.5 : 0);
      const glasses = Math.ceil((base + extra) * 4);
      return {
        verdict: `${glasses} glasses a day`, tint: calm, big: (base + extra).toFixed(1), unit: "litres a day",
        text: "Sip it through the day. Drink less only if your doctor has told you to limit fluids.",
        visual: (
          <div className="flex flex-col gap-3">
            <div aria-hidden="true" className="flex flex-wrap gap-2.5">{Array.from({ length: glasses }, (_, i) => <span key={i} className="pop h-11 w-8 rounded-[4px_4px_11px_11px] border-2 border-[#2C8F96] bg-[linear-gradient(to_top,#5DBEC4_72%,#ffffff_72%)]" />)}</div>
            <span className="text-[14px] text-line">One glass is 250 ml</span>
          </div>
        ),
        facts: [["For your body", `${base.toFixed(1)} L`], ["Exercise and heat", `+${extra.toFixed(1)} L`]],
        next: { title: "A personal diet plan", text: "Meals, water and timing planned around your day.", href: "/nutrition" }, method: "About 33 ml for each kg, plus exercise and heat.",
      };
    }
    case "sleep": {
      const need = s.age >= 65 ? [7, 8] : [7, 9];
      const beds = [6, 5, 4].map((cycles) => ({ hours: cycles * 1.5, time: clock(s.wake - 15 - cycles * 90) }));
      return {
        verdict: "Best time to go to bed", tint: "#E7DAFB", big: beds[1].time.split(" ")[0], unit: beds[1].time.split(" ")[1],
        text: `You wake at ${clock(s.wake)} after 7.5 hours of sleep.`,
        visual: <Bars bars={beds.map((b) => ({ name: b.time, note: b.hours < need[0] ? "too short" : b.hours > need[1] ? "longer than needed" : "good", value: `${b.hours} hours`, width: (b.hours / 9) * 100, color: b.hours < need[0] ? "#F08573" : "#8A5AD6" }))} />,
        facts: [["You need", `${need[0]}–${need[1]} hours`], ["Wake up", clock(s.wake)], ["To fall asleep", "15 min added"]],
        next: { title: "Yoga for better sleep", text: "Three calm classes a week to help you wind down.", href: "/training/yoga" }, method: "Based on 90-minute sleep cycles.",
      };
    }
    case "fat": {
      const waist = Math.max(s.waist, s.neck + 5);
      const raw = s.sex === "m"
        ? 495 / (1.0324 - 0.19077 * Math.log10(waist - s.neck) + 0.15456 * Math.log10(s.h)) - 450
        : 495 / (1.29579 - 0.35004 * Math.log10(waist + s.hip - s.neck) + 0.221 * Math.log10(s.h)) - 450;
      const fat = clamp(raw, 3, 60);
      const cuts = s.sex === "m" ? [6, 14, 18, 25] : [14, 21, 25, 32];
      const found = cuts.findIndex((c) => fat < c), level = found === -1 ? 4 : found;
      const [from, to] = s.sex === "m" ? [2, 35] : [10, 45];
      const at = (n: number) => ((n - from) / (to - from)) * 100;
      return {
        verdict: ["Very low", "Lean, like an athlete", "Fit", "Average", "High"][level], tint: [low, good, good, mild, high][level], big: fat.toFixed(1), unit: "% body fat",
        text: ["This is very low. Please check with a doctor.", "You carry very little extra fat.", "A healthy level for most people.", "Common for adults. Some exercise will help.", "Bringing this down slowly can help your heart, sugar and joints."][level],
        visual: <Dial at={at(fat)} zones={[[at(cuts[0]), "#FFB98F"], [at(cuts[2]), "#7CC36A"], [at(cuts[3]), "#F2CF3B"], [100, "#F08573"]]} value={`${cuts[0]}–${cuts[2]}%`} label={`fit range for ${s.sex === "m" ? "men" : "women"}`} />,
        facts: [["Fat in your body", `${((s.w * fat) / 100).toFixed(1)} kg`], ["Muscle, bone, water", `${(s.w * (1 - fat / 100)).toFixed(1)} kg`]],
        next: level >= 3 && !under ? plans.lose : plans.workout, doctor: level === 0 || level === 4, method: "US Navy tape method.",
      };
    }
    case "hr": {
      const max = Math.round(208 - 0.7 * s.age);
      const at = (p: number) => Math.round(s.rhr + (max - s.rhr) * p);
      const zones: [string, string, number, string][] = [["Very easy", "warm up", 0.5, "#6EC5CB"], ["Easy", "burns fat", 0.6, "#7CC36A"], ["Medium", "builds stamina", 0.7, "#F2CF3B"], ["Hard", "short bursts", 0.8, "#F6A15F"], ["Very hard", "trained people only", 0.9, "#F08573"]];
      return {
        verdict: "Good for fat burning", tint: good, big: `${at(0.6)}–${at(0.7)}`, unit: "beats a minute",
        text: "Walk fast or cycle until your heart beats at this speed. You should still be able to talk.",
        visual: <Bars bars={zones.map(([name, note, p, color]) => ({ name, note, value: `${at(p)}–${at(p + 0.1)}`, width: (at(p + 0.1) / max) * 100, color }))} />,
        facts: [["Your resting rate", `${s.rhr}`], ["Highest for your age", `${max}`]],
        next: { title: "HIIT & LIIT classes", text: "A coach moves you through easy and hard effort.", href: "/training/hiit-liit" }, method: "Karvonen method. Stop and see a doctor if you feel chest pain or dizziness.",
      };
    }
    case "bmr":
      return {
        verdict: "What your body uses at rest", tint: calm, big: fmt(rest), unit: "calories a day",
        text: "Your body needs this much just to breathe, pump blood and stay warm. Eating less than this for long is not a good idea.",
        visual: <Bars bars={[
          { name: "Resting all day", value: fmt(rest), width: 100 / 1.725, color: "#6EC5CB" },
          { name: "Desk day", value: fmt(rest * 1.2), width: 120 / 1.725, color: "#1D8A7E" },
          { name: "Day with exercise", value: fmt(rest * 1.725), width: 100, color: "#0B4B47" },
        ]} />,
        facts: [["Every hour", `${fmt(rest / 24)} calories`], ["Also called", "BMR"]],
        next: forWeight, method: "Mifflin–St Jeor formula.",
      };
  }
}

export function BodyDashboard() {
  const [s, setState] = useState<State>({ tool: "bmi", sex: "m", age: 28, h: 170, w: 64, act: 2, goal: "keep", wake: 390, exMin: 30, hot: true, waist: 86, neck: 38, hip: 98, rhr: 68 });
  const [touched, setTouched] = useState(false);
  const set = (patch: Partial<State>) => { setTouched(true); setState((prev) => ({ ...prev, ...patch })); };
  const r = calculate(s);
  const asks = (k: "sex" | "age" | "h" | "w") => needs[s.tool].includes(k);
  const plan = <Link href={r.next.href} className={`group flex min-h-13 flex-1 max-[359px]:flex-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-3 text-[16px] sm:px-5 font-semibold ${r.doctor ? "border-[1.5px] border-pine hover:bg-white" : "bg-pine text-white hover:bg-coal"}`}>See this plan{!r.doctor && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}</Link>;
  const doctor = <Link href="/healthcare#specialists" className={`flex min-h-13 flex-1 max-[359px]:flex-none items-center justify-center whitespace-nowrap rounded-full px-3 text-[16px] sm:px-5 font-semibold ${r.doctor ? "bg-pine text-white hover:bg-coal" : "border-[1.5px] border-pine hover:bg-white"}`}>Ask a doctor</Link>;

  return (
    <section id="calc" aria-labelledby="calc-title" className="flex flex-col gap-6 rounded-[28px] bg-white p-4 pt-8 sm:p-8 lg:gap-8 lg:p-10">
      <div className="flex flex-col gap-2.5 px-1 sm:px-0">
        <h2 id="calc-title" className="h2">Check your health numbers</h2>
        <p className="text-[17px] leading-[1.5] text-muted">Pick a check, set your details and see the answer straight away. Free, and nothing is saved.</p>
      </div>

      <div role="group" aria-label="Choose a check" className="grid grid-cols-4 gap-1.5 sm:gap-2 lg:grid-cols-7">
        {tools.map(({ id, label, Icon }, i) => {
          const on = s.tool === id;
          return (
            <button key={id} type="button" aria-pressed={on} onClick={() => setState((prev) => ({ ...prev, tool: id }))} className={`flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-[20px] px-1 text-center text-[14px] font-semibold leading-[1.15] sm:min-h-24 sm:text-[16px] ${i === 0 ? "max-lg:col-span-2" : ""} ${on ? "bg-pine text-white" : "bg-paper hover:bg-mint"}`}>
              <Icon size={26} className={on ? "text-lime" : "text-pine"} />{label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(320px,390px)_minmax(0,1fr)] lg:gap-10">
        <div className="flex flex-col gap-5 px-1 sm:px-0">
          {asks("sex") && <Choices label="You are" value={s.sex} onPick={(sex) => set({ sex })} options={[["m", "Male"], ["f", "Female"]]} />}
          {asks("age") && <Slider id="age" label="Age" unit="yrs" min={18} max={80} value={s.age} onChange={(age) => set({ age })} />}
          {asks("h") && <Slider id="ht" label="Height" hint={feet(s.h)} unit="cm" min={135} max={210} value={s.h} onChange={(h) => set({ h })} />}
          {asks("w") && <Slider id="wt" label="Weight" unit="kg" min={35} max={160} value={s.w} onChange={(w) => set({ w })} />}
          {s.tool === "cal" && (
            <>
              <Choices label="I want to" value={s.goal} columns="grid-cols-3" onPick={(goal) => set({ goal })} options={[["lose", "Lose weight"], ["keep", "Stay same"], ["gain", "Gain weight"]]} />
              <Choices label="My week" value={s.act} onPick={(act) => set({ act })} options={[[0, "Mostly sitting"], [1, "Some walking"], [2, "Exercise 3–5 days"], [3, "Exercise daily"], [4, "Sports training"]]} />
            </>
          )}
          {s.tool === "sleep" && <Choices label="I want to wake up at" value={s.wake} columns="grid-cols-3" onPick={(wake) => set({ wake })} options={[330, 360, 390, 420, 450, 480].map((m) => [m, clock(m)])} />}
          {s.tool === "water" && (
            <>
              <Slider id="ex" label="Exercise a day" unit="min" min={0} max={180} step={10} value={s.exMin} onChange={(exMin) => set({ exMin })} />
              <Choices label="Weather today" value={s.hot} onPick={(hot) => set({ hot })} options={[[false, "Mild"], [true, "Hot or humid"]]} />
            </>
          )}
          {s.tool === "fat" && (
            <>
              <Slider id="waist" label="Waist" hint="Around the belly button" unit="cm" min={50} max={150} value={s.waist} onChange={(waist) => set({ waist })} />
              <Slider id="neck" label="Neck" hint="Just below the throat" unit="cm" min={25} max={55} value={s.neck} onChange={(neck) => set({ neck })} />
              {s.sex === "f" && <Slider id="hip" label="Hips" hint="At the widest point" unit="cm" min={60} max={160} value={s.hip} onChange={(hip) => set({ hip })} />}
            </>
          )}
          {s.tool === "hr" && <Slider id="rhr" label="Resting heart rate" hint="Beats in one minute, after waking" unit="bpm" min={40} max={100} value={s.rhr} onChange={(rhr) => set({ rhr })} />}
        </div>

        <div className="flex flex-col gap-6 self-start rounded-[26px] p-5 transition-colors duration-500 sm:p-8" style={{ background: r.tint }}>
          <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
            <div aria-live="polite" className="flex flex-col gap-2.5">
              <span className="text-[14px] font-semibold text-line">{touched ? "Your result" : "Example result. Set your details to see yours."}</span>
              <strong className="text-balance text-[clamp(24px,2.3vw,32px)] font-semibold leading-[1.08] tracking-[-0.04em]">{r.verdict}</strong>
              <span className="flex flex-wrap items-baseline gap-x-2"><span className="text-[clamp(56px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.06em]">{r.big}</span><span className="text-[18px] font-semibold">{r.unit}</span></span>
              <p className="text-[16px] leading-[1.5] text-line">{r.text}</p>
            </div>
            {r.visual}
          </div>
          <dl className={`grid gap-x-5 gap-y-3 border-t border-black/12 pt-5 ${r.facts.length === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
            {r.facts.map(([label, value]) => <div key={label} className="flex flex-col"><dt className="text-[14px] text-line">{label}</dt><dd className="m-0 text-[18px] font-semibold tracking-[-0.02em] sm:text-[20px]">{value}</dd></div>)}
          </dl>
          <div className="flex flex-col gap-4 border-t border-black/12 pt-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-0.5">
              <strong className="text-[18px] font-semibold tracking-[-0.02em]">{r.doctor ? "Talk to a doctor first" : `What helps: ${r.next.title}`}</strong>
              <span className="text-[15px] leading-[1.4] text-line">{r.doctor ? `They can check the cause. ${r.next.title} can support you after that.` : r.next.text}</span>
            </div>
            <div className="flex flex-none gap-2 max-[359px]:flex-col">{r.doctor ? <>{doctor}{plan}</> : <>{plan}{doctor}</>}</div>
          </div>
        </div>
      </div>
      <p className="px-1 text-[14px] leading-[1.5] text-muted sm:px-0">{r.method} A guide for adults, not a diagnosis. Not for use during pregnancy.</p>
    </section>
  );
}
