import Link from "next/link";
import { ArrowRight } from "./icons";
import { team } from "@/lib/catalog";
import { money, waLink } from "@/lib/site";

/** Five people: three then two on a tablet, all in one row on a computer. */
const span = (n: number) => (n < 3 ? "sm:col-span-2" : "sm:col-span-3");

export function Doctors() {
  return (
    <section aria-labelledby="doctors" className="flex flex-col gap-5 rounded-[28px] bg-white p-5 pt-8 sm:gap-8 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-2.5">
        <h2 id="doctors" className="h2">Meet who you’ll talk to</h2>
        <p className="text-[17px] leading-[1.5] text-muted">Know the name and experience before you book.</p>
      </div>
      <ul className="grid sm:grid-cols-6 sm:gap-2.5 lg:grid-cols-5">
        {team.map((d, n) => (
          <li key={d.name} className={`max-sm:border-t max-sm:border-black/10 lg:col-span-1 ${span(n)}`}>
            <Link
              href={d.slug ? `/healthcare/${d.slug}` : waLink(`Hi AddyFitness, I would like to talk to ${d.name}.`)}
              {...(d.slug ? {} : { target: "_blank", rel: "noreferrer" })}
              className="group flex h-full items-center gap-4 rounded-[22px] py-4 sm:min-h-64 sm:flex-col sm:items-start sm:bg-paper sm:p-5 lg:p-4 xl:p-5"
            >
              <span className="inline-flex h-15 w-15 flex-none items-center justify-center rounded-full text-[20px] font-semibold sm:h-20 sm:w-20 sm:text-[26px]" style={{ background: d.tint }}>{d.initials}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <strong className="text-[18px] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[20px]">{d.name}</strong>
                <span className="text-[14px] leading-[1.4] text-muted">{d.role}</span>
              </span>
              <span className="flex flex-none items-center gap-2 text-[16px] font-semibold sm:w-full sm:justify-between">
                <span className={d.slug ? "max-sm:sr-only" : ""}>{d.slug ? "Book" : "Ask us"}</span>
                <span className="inline-flex items-center gap-2">{d.fee && money(d.fee)}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
