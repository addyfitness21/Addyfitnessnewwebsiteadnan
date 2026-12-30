import Link from "next/link";
import type { DietPlan, PartnerModel, Program, Specialist } from "@/lib/catalog";
import type { ImageKey } from "@/lib/images";
import { money, waLink } from "@/lib/site";
import { CardPicture } from "./Gifs";
import { ArrowRight } from "./icons";
import { LiveChat, type Talk } from "./LiveChat";

type Props = { slug: string; href: string; image: ImageKey; title: string; text: string; see: string; price?: number | null; per?: string; soon?: boolean };

/* The main colour of each GIF. A light wash of it colours the card, so picture and words read as one piece. */
const washes: Record<string, string> = {
  "weight-loss": "#f6d183", "weight-gain": "#fe9a7c", diabetes: "#ffa400", thyroid: "#f3a9a4", "blood-pressure": "#ea8e54", "renal-function": "#a9a396", anaemia: "#ef2558", pcos: "#e0a08f", pregnancy: "#e06a6a", "post-pregnancy": "#ffb3a7", "child-nutrition": "#24aae0", "senior-nutrition": "#ffdc73",
  "live-workout-session": "#fdc866", yoga: "#7f84be", "hiit-liit": "#8a6bb0", dance: "#f0e36a", zumba: "#bd5a63", "senior-workout": "#ffdc73",
  endocrinologist: "#e0708a", gynaecologist: "#8fa6d8", "general-physician": "#25b7e1", "mental-health": "#b48af0", gastroenterologist: "#f59a6a", "medicine-specialist": "#d9b98c",
  "naming-partner": "#5b8b8b", "managing-partner": "#e3c355", franchise: "#85b73b",
};

/** One plan, class, doctor or gym model: a big picture (or its GIF from public/gifs), what it is, one plain sentence, the price and a button. */
export function ProductCard({ slug, href, image, title, text, see, price, per, soon, className = "" }: Props & { className?: string }) {
  const look = `group flex flex-col overflow-hidden rounded-[28px] text-black transition-[box-shadow,translate] duration-300 hover:shadow-[0_22px_44px_-26px_rgb(15_10_31/0.5)] motion-safe:hover:-translate-y-1 sm:h-full ${className}`;
  const style = { background: `color-mix(in srgb, ${washes[slug] ?? "#c7e7e8"} 24%, white)` };
  const inside = (
    <>
      <span className="relative aspect-[8/9] overflow-hidden sm:aspect-[4/5]"><CardPicture slug={slug} image={image} /></span>
      <span className="@container flex flex-1 flex-col gap-5 p-5">
        <span className="flex flex-col gap-1.5">
          <strong className="text-balance text-[24px] font-semibold leading-[1.1] tracking-[-0.035em]">{title}</strong>
          <span className="text-pretty text-[16px] leading-[1.4] text-line">{text}</span>
        </span>
        <span className="mt-auto flex items-center justify-between gap-3 @max-[225px]:flex-col @max-[225px]:items-stretch">
          {price && <span className="flex flex-col gap-1 text-[14px] leading-none text-line"><strong className="text-[24px] font-semibold leading-none tracking-[-0.04em] text-black">{money(price)}</strong>{per}</span>}
          {soon && <span className="text-[16px] font-semibold">Coming soon</span>}
          <span className={`inline-flex min-h-12 flex-none items-center justify-center gap-2 rounded-full px-5 text-[16px] font-semibold transition-colors ${price || soon ? "" : "flex-1"} ${soon ? "bg-white group-hover:bg-mint" : "bg-pine text-white group-hover:bg-coal"}`}>{see}{!soon && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}</span>
        </span>
      </span>
    </>
  );
  return href.startsWith("/") ? <Link href={href} className={look} style={style}>{inside}</Link> : <a href={href} target="_blank" rel="noreferrer" className={look} style={style}>{inside}</a>;
}

/** The rows a grid of cards fills: 2, 3 or 4 across. */
export const cardGrid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
/** Ends a `cardGrid` for people who can't choose. Built like the other cards: a picture on top (here a sample chat that plays by itself), then the name, the price and a button. It stretches over whatever `after` cards leave free in the last row. */
export function HelpCard({ after, href, title, text, talks }: { after: number; href: string; title: string; text: string; talks: Talk[] }) {
  const span = [["sm:col-span-2", ""][after % 2], ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][after % 3], ["xl:col-span-4", "xl:col-span-3", "xl:col-span-2", "xl:col-span-1"][after % 4]].join(" ");
  return (
    <Link href={href} className={`group flex flex-col overflow-hidden rounded-[28px] bg-white text-black transition-[box-shadow,translate] duration-300 hover:shadow-[0_22px_44px_-26px_rgb(15_10_31/0.5)] motion-safe:hover:-translate-y-1 ${span}`}>
      <LiveChat talks={talks} />
      <span className="@container flex flex-col gap-5 p-5">
        <span className="flex flex-col gap-1.5">
          <strong className="text-balance text-[24px] font-semibold leading-[1.1] tracking-[-0.035em]">{title}</strong>
          <span className="text-pretty text-[16px] leading-[1.4] text-line">{text}</span>
        </span>
        <span className="flex items-center justify-between gap-3 @max-[225px]:flex-col @max-[225px]:items-stretch">
          <span className="flex flex-col gap-1 text-[14px] leading-none text-line"><strong className="text-[24px] font-semibold leading-none tracking-[-0.04em] text-black">Free</strong>first consult</span>
          <span className="inline-flex min-h-12 flex-none items-center justify-center gap-2 rounded-full bg-pine px-5 text-[16px] font-semibold text-white transition-colors group-hover:bg-coal">Book<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
        </span>
      </span>
    </Link>
  );
}

/** Phones: a row to swipe, with the next card peeking in. Wider screens: a grid, with the columns you pass. */
export function CardRow({ cards, className }: { cards: Props[]; className: string }) {
  return (
    <div className={`no-bar flex gap-3 max-sm:-mx-3 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-3 max-sm:overflow-x-auto max-sm:px-3 sm:grid sm:gap-4 ${className}`}>
      {cards.map((c) => <ProductCard key={c.href} {...c} className="max-sm:w-[82%] max-sm:flex-none max-sm:snap-start" />)}
    </div>
  );
}

const notify = (name: string) => waLink(`Hi AddyFitness, please tell me when ${name} opens.`);

export const programCard = (p: Program): Props => {
  const price = p.price["1 month"];
  return { slug: p.slug, href: `/training/${p.slug}`, image: p.image, title: p.title, text: p.desc, ...(price ? { price, per: "a month", see: "See class" } : { soon: true, see: "Details" }) };
};
export const dietCard = (p: DietPlan): Props => ({ slug: p.slug, href: `/nutrition/${p.slug}`, image: p.image, title: p.title, text: p.desc, price: p.price, per: `for ${p.period}`, see: "See plan" });
/** Named by the problem, because most people don't know which specialist treats it. Doctors who are not open yet have no page, so their card opens WhatsApp. */
export const doctorCard = (d: Specialist): Props => ({
  slug: d.slug, image: d.slug === "mental-health" ? "meditate" : "doctorConsult", title: d.plain, text: d.slug === "mental-health" ? "Talk to a psychologist" : `Talk to a${/^[aeiou]/i.test(d.title) ? "n" : ""} ${d.title.toLowerCase()}`,
  ...(d.available ? { href: `/healthcare/${d.slug}`, price: d.fee, per: "a consult", see: "Book" } : { href: notify(`the ${d.title.toLowerCase()} consult`), soon: true, see: "Notify me" }),
});
const gyms: Record<string, ImageKey> = { "naming-partner": "gymFloor", "managing-partner": "gymRack", franchise: "gymDark" };
export const partnerCard = (m: PartnerModel): Props => ({ slug: m.slug, href: `/management/${m.slug}`, image: gyms[m.slug] ?? "gymFloor", title: m.title, text: `Best for ${m.best[0].toLowerCase()}${m.best.slice(1)}`, see: "See details" });

/** Three suggestions at the end of a product page. */
export function AlsoLike({ title = "You may also like", cards }: { title?: string; cards: Props[] }) {
  return (
    <section className="mx-auto flex w-full max-w-344 flex-col gap-5 px-2 pb-10 sm:px-4">
      <h2 className="text-[28px] tracking-[-0.03em]">{title}</h2>
      <CardRow cards={cards} className="sm:grid-cols-3" />
    </section>
  );
}
