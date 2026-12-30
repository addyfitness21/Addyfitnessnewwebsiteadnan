"use client";

import { useEffect, useRef, useState } from "react";

/** A visitor's question and our reply. */
export type Talk = [ask: string, answer: string];

/* What happens in each turn, and how long it stays before the next thing. */
const waits = { ask: 1500, typing: 1500, answer: 3400 };
const phases = ["answer", "ask", "typing"] as const;

/** The words of a message, fading in one after another. */
function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => <span key={i} className="chat-word" style={{ animationDelay: `${180 + i * 70}ms` }}>{word} </span>);
}

/** A sample chat that plays by itself while it is on screen: a question, typing dots, a reply, then the next question. With motion turned off it shows the first question and reply. */
export function LiveChat({ talks, className = "min-h-80 flex-1 bg-mint", edge = "inset-x-5 bottom-6 sm:inset-x-8 sm:bottom-8", reply = "bg-white" }: { talks: Talk[]; className?: string; edge?: string; reply?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const phase = phases[step % 3];
  const turn = Math.floor((step + 2) / 3); // the question being asked right now

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setTimeout(() => setStep((s) => s + 1), waits[phase]);
    return () => clearTimeout(next);
  }, [seen, step, phase]);

  const bubble = "block w-fit max-w-[88%] text-pretty rounded-[22px] px-4.5 py-3.5 text-[17px] leading-[1.35] sm:max-w-90 sm:text-[18px] xl:max-w-105 xl:text-[20px]";
  return (
    <span ref={box} aria-hidden="true" className={`relative block ${className}`}>
      <span className="chat-fade absolute inset-0 overflow-hidden">
      <span className={`absolute flex flex-col ${edge}`}>
        {[turn - 2, turn - 1, turn].filter((t) => t >= 0).map((t) => {
          const [ask, answer] = talks[t % talks.length];
          const now = t === turn;
          return (
            <span key={t} className="flex flex-col">
              <span className="chat-in"><span><span className={`${bubble} ml-auto mt-3 rounded-br-md bg-pine text-white`}><Words text={ask} /></span></span></span>
              {now && phase === "typing" && (
                <span className="chat-in"><span><span className={`${bubble} mt-3 rounded-bl-md ${reply}`}><span className="flex h-[1.35em] items-center gap-1.5">{[0, 1, 2].map((dot) => <span key={dot} className="chat-dot h-2 w-2 rounded-full bg-moss" style={{ animationDelay: `${dot * 160}ms` }} />)}</span></span></span></span>
              )}
              {!(now && phase !== "answer") && <span className="block"><span className={`${bubble} mt-3 rounded-bl-md ${reply}`}><Words text={answer} /></span></span>}
            </span>
          );
        })}
      </span>
      </span>
    </span>
  );
}
