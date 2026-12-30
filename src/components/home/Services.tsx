import Link from "next/link";
import { CardRow, dietCard, programCard } from "@/components/ProductCard";
import { dietPlans, programs } from "@/lib/catalog";

const diets = ["weight-loss", "diabetes"].map((slug) => dietCard(dietPlans.find((p) => p.slug === slug)!));
const classes = ["live-workout-session", "yoga"].map((slug) => programCard(programs.find((p) => p.slug === slug)!));

/** Diet and fitness, as support for the doctor consult. */
export function Services() {
  return (
    <section className="light-bands relative overflow-hidden rounded-[28px] p-3 pt-8 sm:p-8 lg:p-10">
      <div className="relative z-10 flex flex-col gap-6 lg:gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5 max-sm:px-2">
          <div className="flex flex-col items-start gap-4">
            <h2 className="h2 max-w-160">Diet and fitness to back up your treatment</h2>
            <p className="max-w-120 text-[16px] leading-[1.5] text-line">Add a diet plan made for your condition, or train live with a coach from home.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/nutrition" className="inline-flex min-h-12 items-center rounded-full bg-pine px-5.5 text-[15px] font-semibold text-white">All diet plans</Link>
            <Link href="/training" className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-pine px-5.5 text-[15px] font-semibold">All training</Link>
          </div>
        </div>
        <CardRow cards={[...diets, ...classes]} className="sm:grid-cols-2 lg:grid-cols-4" />
      </div>
    </section>
  );
}
