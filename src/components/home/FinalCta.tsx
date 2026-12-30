import Link from "next/link";

export function FinalCta() {
  return (
    <section className="light-bands bands-health rounded-[28px] px-5 py-14 sm:py-20 flex flex-col items-center gap-5 text-center">
      <h2 className="font-display text-[clamp(36px,5.2vw,80px)] leading-[1] max-w-250">Your doctor is one call away</h2>
      <p className="max-w-130 text-[17px] leading-[1.55] text-line">Not sure who to see? Start with a free health consult and we’ll point you to the right doctor.</p>
      <div className="flex flex-wrap gap-2.5 justify-center max-sm:w-full max-sm:flex-col [&>a]:justify-center">
        <Link href="/booking?v=healthcare" className="inline-flex items-center px-6.5 min-h-13 rounded-full bg-pine text-white text-[16px] font-semibold">Book a consult</Link>
        <a href="https://wa.me/919861787335" className="inline-flex items-center gap-2 px-6.5 min-h-13 rounded-full bg-white text-black text-[16px] font-semibold" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
    </section>
  );
}
