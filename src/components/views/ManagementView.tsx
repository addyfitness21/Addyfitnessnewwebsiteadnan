import { Apple, Building, Dumbbell, Spark, Stethoscope } from "@/components/icons";
import { GymSoftware } from "@/components/GymSoftware";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { ProductCard, partnerCard } from "@/components/ProductCard";
import { Steps } from "@/components/Steps";
import { partnerModels } from "@/lib/catalog";
import { site, waLink } from "@/lib/site";

export function ManagementView() {
  return (
    <PageShell>
      <PageHero
        active="management" bands="bands-gym"
        title="Run your gym from one screen."
        text="Members, renewals, attendance and payments, all in one place."
        main={{ label: "See how it works", href: "#models" }} link={{ label: "WhatsApp us", href: waLink("Hi AddyFitness, I want to know more about your gym software and partner models.") }}
      >
        <GymSoftware />
      </PageHero>
      <section id="models" className="mx-auto flex w-full max-w-344 flex-col gap-6 px-2 pb-6 pt-8 sm:px-4 lg:pt-10">
        <div className="flex flex-col gap-2">
          <h2 className="h2">Three ways to work with us</h2>
          <p className="text-[16px] text-muted">Pick the one that fits your gym.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">{partnerModels.map((m) => <ProductCard key={m.slug} {...partnerCard(m)} />)}</div>
      </section>
      <Steps title="What Addy brings to your gym" note="The exact scope depends on the model you choose." items={[
        { title: "Gym software", text: "Members, renewals, attendance and payments in one dashboard.", icon: <Building size={34} /> },
        { title: "Programs and trainers", text: "Proven workout programs and trainer standards.", icon: <Dumbbell size={34} /> },
        { title: "Nutrition for members", text: "Offer Addy diet plans at your front desk.", icon: <Apple size={34} /> },
        { title: "Doctor tie-up", text: "Members can book Addy specialists in a tap.", icon: <Stethoscope size={34} /> },
        { title: "Brand and marketing", text: "Our name, signage and launch campaigns for your location.", icon: <Spark size={32} /> },
      ]} />
      <section id="compare" className="mx-auto w-full max-w-344 px-2 pt-6 pb-6 sm:px-4 flex flex-col gap-5">
        <h2 className="h2">Compare at a glance</h2>
        <div className="overflow-hidden bg-white rounded-[24px]">
          <table className="w-full table-fixed border-collapse text-[13px] leading-[1.35] max-[359px]:text-[11px] sm:text-[15px]">
            <thead>
              <tr className="text-left">
                <td className="px-2 py-4 sm:px-5" />
                <th scope="col" className="px-2 py-4 sm:px-5 sm:text-[16px]">Naming Partner</th>
                <th scope="col" className="px-2 py-4 sm:px-5 sm:text-[16px]">Managing Partner</th>
                <th scope="col" className="px-2 py-4 sm:px-5 sm:text-[16px] bg-lilac">Franchise</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[#E7E8E1]">
                <th scope="row" className="px-2 py-3.5 sm:px-5 text-left font-semibold">Who runs daily operations</th>
                <td className="px-2 py-3.5 sm:px-5">You</td>
                <td className="px-2 py-3.5 sm:px-5">AddyFitness</td>
                <td className="px-2 py-3.5 sm:px-5 bg-[#F3F1FF]">You, with our playbook</td>
              </tr>
              <tr className="border-t border-[#E7E8E1]">
                <th scope="row" className="px-2 py-3.5 sm:px-5 text-left font-semibold">Addy brand & signage</th>
                <td className="px-2 py-3.5 sm:px-5">Yes</td>
                <td className="px-2 py-3.5 sm:px-5">Yes</td>
                <td className="px-2 py-3.5 sm:px-5 bg-[#F3F1FF]">Yes</td>
              </tr>
              <tr className="border-t border-[#E7E8E1]">
                <th scope="row" className="px-2 py-3.5 sm:px-5 text-left font-semibold">Programs & trainer standards</th>
                <td className="px-2 py-3.5 sm:px-5">Optional</td>
                <td className="px-2 py-3.5 sm:px-5">Included</td>
                <td className="px-2 py-3.5 sm:px-5 bg-[#F3F1FF]">Included</td>
              </tr>
              <tr className="border-t border-[#E7E8E1]">
                <th scope="row" className="px-2 py-3.5 sm:px-5 text-left font-semibold">Gym software</th>
                <td className="px-2 py-3.5 sm:px-5">Optional</td>
                <td className="px-2 py-3.5 sm:px-5">Included</td>
                <td className="px-2 py-3.5 sm:px-5 bg-[#F3F1FF]">Included</td>
              </tr>
              <tr className="border-t border-[#E7E8E1]">
                <th scope="row" className="px-2 py-3.5 sm:px-5 text-left font-semibold">Investment</th>
                <td className="px-2 py-3.5 sm:px-5">Discussed on call</td>
                <td className="px-2 py-3.5 sm:px-5">Discussed on call</td>
                <td className="px-2 py-3.5 sm:px-5 bg-[#F3F1FF]">Discussed on call</td>
              </tr>
            </tbody>
          </table>
        </div>
        <span className="text-[13px] text-muted">A quick guide. Final terms are set out in your partnership agreement.</span>
      </section>
      <section className="mx-auto w-full max-w-344 px-2 pb-12 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-lime p-5 sm:p-8">
          <div className="flex max-w-160 flex-col gap-1.5">
            <h2 className="text-[clamp(26px,3vw,36px)] leading-[1.08] tracking-[-0.03em]">Not sure which one fits?</h2>
            <p className="text-[16px] leading-[1.5] text-line">Tell us about your gym and we’ll talk you through it. {site.hours}.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-[16px] font-semibold max-sm:w-full">
            <a href={waLink("Hi AddyFitness, I have a gym and want to know which partner model fits.")} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-pine px-6 text-white hover:bg-coal max-sm:flex-1">WhatsApp us</a>
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-pine px-6 hover:bg-white max-sm:flex-1">Call us</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
