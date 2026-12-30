import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { specialists } from "@/lib/catalog";
import { money } from "@/lib/site";

const doctor = (slug: string) => specialists.find((d) => d.slug === slug)!;

/** Each bar comes out from behind the doctor, opens one speciality and shows its fee. */
const bars = [
  { ...doctor("general-physician"), color: "bg-butter", start: "ml-3 lg:ml-[8%]" },
  { ...doctor("endocrinologist"), color: "bg-mint", start: "ml-6 lg:ml-[11%]" },
  { ...doctor("gynaecologist"), color: "bg-[#D7B8F5]", start: "ml-3 lg:ml-[8%]" },
  { ...doctor("mental-health"), color: "bg-leaf", start: "ml-6 lg:ml-[11%]" },
];

const button = "inline-flex min-h-12 items-center rounded-full text-[15px] font-semibold sm:min-h-13 sm:px-7 sm:text-[16px]";

/**
 * The header always fills one screen: sizes follow the height of the window (svh).
 * On phones the price sits beside the doctor and the buttons move to the bottom, within thumb's reach.
 */
export function Hero() {
  return (
    <section className="light-bands bands-health relative [--doc-h:max(15rem,min(calc(100svh-18.5rem),103vw))] [--doc-r:-17%] sm:[--doc-h:max(15rem,min(calc(100svh-23.5rem),96vw))] sm:[--doc-r:-3%] lg:[--doc-h:min(85svh,53vw)] lg:[--doc-r:7%] flex h-[calc(100svh-1rem)] min-h-138 flex-col sm:min-h-160 overflow-hidden rounded-[28px] sm:h-[calc(100svh-1.5rem)]">
      <Nav active="home" />

      <div className="relative z-20 flex flex-col items-start gap-[clamp(10px,2.2svh,24px)] px-4 sm:px-10 sm:pt-[clamp(4px,2.4svh,40px)] lg:max-w-[56%] lg:pl-[4%]">
        <span className="hidden items-center gap-2 rounded-full bg-lime px-3.5 py-2 text-[14px] font-semibold sm:inline-flex"><Stethoscope size={15} />Online doctor consultation</span>
        <h1 className="text-[clamp(44px,15.2vw,66px)] sm:text-[clamp(44px,min(6.2vw,11.5svh),100px)] font-semibold leading-[0.96] sm:leading-[0.99] tracking-[-0.055em]">See a doctor<br />from home.</h1>
        <p className="flex flex-col text-[16px] leading-[1.3] text-line sm:hidden">
          <span>Video or phone<br />consult from</span>
          <strong className="mt-0.5 text-[38px] font-semibold leading-none tracking-[-0.05em] text-black">{money(doctor("general-physician").fee)}</strong>
        </p>
        <p className="hidden max-w-110 text-[clamp(16px,2.2svh,19px)] leading-[1.45] text-line sm:block">Talk to a specialist on video or phone from {money(doctor("general-physician").fee)}.</p>
        <div className="hidden flex-wrap gap-2 sm:flex">
          <Link href="/healthcare#specialists" className={`${button} bg-pine px-4.5 text-white shadow-[0_12px_24px_-10px_rgb(11_75_71/0.7)] hover:bg-coal`}>Book a doctor</Link>
          <Link href="/booking?v=healthcare" className={`${button} border-[1.5px] border-pine px-4 hover:bg-white`}>Free health consult</Link>
        </div>
      </div>

      <Image src="/people/indian-doctor-woman.webp" alt="Smiling doctor in a white coat with a stethoscope" width={987} height={1500} preload decoding="sync" sizes="(max-width: 1024px) 75vw, 560px" className="pointer-events-none absolute bottom-18 right-(--doc-r) z-10 h-(--doc-h) w-auto max-w-none sm:bottom-0" />

      {/* The bars stop at the middle of the doctor: half her width is 0.329 of her height. */}
      <nav aria-label="Popular specialities" className="pr-[calc(var(--doc-r)+var(--doc-h)*0.329)] relative mt-auto flex flex-col pt-2 sm:pt-4 gap-[clamp(6px,1.3svh,14px)] pb-3 sm:pb-[clamp(14px,3svh,36px)]">
        {bars.map(({ slug, title, for: helps, fee, color, start }, i) => (
          <Link key={slug} href={`/healthcare/${slug}`} aria-label={`${title}, for ${helps}, ${money(fee)}. See details and book`} className={`stat-bar group flex h-[clamp(46px,6.6svh,64px)] items-center gap-2.5 whitespace-nowrap rounded-full pl-4 transition-[padding,filter] hover:brightness-95 sm:gap-3 sm:pl-2 lg:hover:pl-5 ${color} ${start}`} style={{ animationDelay: `${i * 90}ms` }}>
            <span className="hidden aspect-square h-[74%] flex-none items-center justify-center rounded-full bg-black text-white sm:inline-flex"><Stethoscope size={19} /></span>
            <span className="flex flex-col text-[14px] leading-[1.15] sm:text-[17px] lg:flex-row lg:items-baseline lg:gap-2 lg:text-[18px]">{title}
              <span className="flex items-baseline gap-1.5"><span className="text-[13px] text-line sm:text-[15px]"><span className="inline-block first-letter:uppercase">{helps.split(", ")[0]}</span><span className="max-lg:hidden">, {helps.split(", ")[1]}</span></span><strong>{money(fee)}</strong></span>
            </span>
            <ArrowRight size={17} className="flex-none transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </nav>

      <div className="relative z-20 flex h-18 flex-none gap-2 bg-white p-2.5 sm:hidden">
        <Link href="/healthcare#specialists" className="flex flex-[1.35] items-center justify-center rounded-full bg-pine text-[17px] font-semibold text-white active:bg-coal">Book a doctor</Link>
        <Link href="/booking?v=healthcare" className="flex flex-1 items-center justify-center rounded-full bg-lime text-[17px] font-semibold active:brightness-95">Free consult</Link>
      </div>
    </section>
  );
}
