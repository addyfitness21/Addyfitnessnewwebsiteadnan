import Image from "next/image";
import Link from "next/link";
import type { ImageKey } from "@/lib/images";
import { waLink } from "@/lib/site";
import { ArrowRight } from "./icons";
import { Nav } from "./Nav";
import { Photo } from "./Photo";

type Action = { label: string; href: string };

type Props = {
  active: string;
  bands: string;
  /** The way back, for pages inside a section. The last one is this page. */
  crumbs?: [label: string, href?: string][];
  title: React.ReactNode;
  /** One short sentence. */
  text: string;
  /** Two or three short facts on one quiet line, such as the price. */
  facts?: string[];
  /** The one thing to do here: a button, or your own field in its place. */
  main?: Action;
  field?: React.ReactNode;
  /** A quieter second choice. */
  link: Action;
  /** One picture: a cut-out, a photo, or your own panel as children. */
  cutout?: keyof typeof cutouts;
  photo?: ImageKey;
  photoClass?: string;
  children?: React.ReactNode;
};

/* Cut-outs standing in the header's own light, cropped by its bottom edge. */
const doctor = "h-[88vw] top-[2vw] md:left-[58%] md:top-[88px] md:h-[500px]";
const cutouts = {
  woman: { src: "/people/indian-doctor-woman.webp", alt: "Smiling doctor in a white coat", width: 987, height: 1500, pic: doctor },
  man: { src: "/people/indian-doctor-man.webp", alt: "Doctor in a white coat with a stethoscope", width: 1072, height: 1500, pic: doctor },
  call: { src: "/people/indian-doctor-call.webp", alt: "Doctor in a white coat talking on the phone", width: 899, height: 1200, pic: doctor },
  thali: { src: "/people/thali.webp", alt: "Indian thali with dal, vegetables, curd and pickle", width: 1165, height: 1200, pic: "top-[4vw] h-[84vw] md:left-[84%] md:top-[96px] md:h-[440px] lg:left-[58%] lg:h-[500px]" },
};

/* Which part of a wide header photo to keep, so no face sits behind the menu. People: the top. Everything else: the middle. */
const keepTop: ImageKey[] = ["pushup", "dance", "yoga", "senior", "zumba", "workout", "class"];

/* The picture sits under the words on phones and fills the right side from 768px. */
const side = "pointer-events-none relative h-[60vw] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[54%]";

/** A link to a page of the site, a place on this page, or an outside app. */
function Go({ href, ...rest }: { href: string } & Omit<React.ComponentProps<"a">, "href">) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  return <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} {...rest} />;
}

/** Ready-made second choice for pages about one thing. */
export const askAbout = (name: string): Action => ({ label: "Ask us a question", href: waLink(`Hi AddyFitness, I have a question about ${name}.`) });

/** Header of every page except home, blog and booking: a title, one sentence, one thing to do and one picture. */
export function PageHero({ active, bands, crumbs, title, text, facts, main, field, link, cutout, photo, photoClass = "", children }: Props) {
  const cut = cutout && cutouts[cutout];

  return (
    <section className={`light-bands ${bands} relative flex flex-col overflow-hidden rounded-[28px] text-black md:min-h-[430px]`}>
      <div className="relative z-30"><Nav active={active} /></div>

      <div className="relative z-20 flex flex-col items-start px-5 pb-7 pt-4 md:my-auto md:w-[52%] md:pb-12 md:pl-7 md:pr-0 md:pt-6 lg:pl-[4%]">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-3 text-[14px] text-muted">
            {crumbs.map(([name, href], i) => <span key={name}>{i > 0 && " / "}{href ? <Link href={href} className="inline-block py-1 hover:text-black">{name}</Link> : <span className="text-black">{name}</span>}</span>)}
          </nav>
        )}
        <h1 className="font-display text-balance text-[clamp(38px,11vw,48px)] leading-[1.02] lg:text-[clamp(52px,4.8vw,70px)]">{title}</h1>
        <p className="mt-4 max-w-115 text-pretty text-[17px] leading-[1.45] text-line lg:text-[19px]">{text}</p>
        {facts && (
          <ul className="mt-4 flex flex-wrap gap-y-1 text-[16px] font-semibold leading-[1.4]">
            {facts.map((fact, i) => <li key={fact}>{fact}{i < facts.length - 1 && <span aria-hidden="true" className="mx-2 text-moss sm:mx-2.5">·</span>}</li>)}
          </ul>
        )}
        {field && <div className="mt-7 w-full max-w-125">{field}</div>}
        <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${field ? "mt-3" : "mt-7"}`}>
          {main && <Go href={main.href} className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-pine px-7 text-[17px] font-semibold text-white transition-colors hover:bg-coal">{main.label}<ArrowRight size={18} className="flex-none transition-transform group-hover:translate-x-1" /></Go>}
          <Go href={link.href} className="inline-flex min-h-11 items-center text-[16px] font-semibold underline decoration-black/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-black">{link.label}</Go>
        </div>
      </div>

      {cut && (
        <div className={`person-glow ${side}`}>
          <Image src={cut.src} alt={cut.alt} width={cut.width} height={cut.height} preload decoding="sync" sizes="(max-width: 768px) 80vw, 480px" className={`absolute left-1/2 w-auto max-w-none -translate-x-1/2 ${cut.pic}`} />
        </div>
      )}
      {photo && (
        <div className={`photo-fade ${side}`}>
          <Photo name={photo} sizes="(max-width: 768px) 100vw, 60vw" preload className={`${keepTop.includes(photo) ? "md:object-top" : ""} ${photoClass}`} />
        </div>
      )}
      {children && <div className="relative mx-4 mb-4 md:absolute md:bottom-7 md:right-7 md:top-[100px] md:m-0 md:w-[40%]">{children}</div>}
    </section>
  );
}
