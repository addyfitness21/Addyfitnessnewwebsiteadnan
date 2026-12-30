import { Check } from "@/components/icons";

const online = ["Diabetes, thyroid, PCOS and blood pressure", "Reading your test reports", "Reviewing your medicines", "Fever, cold and everyday problems", "Periods and pregnancy questions", "Stress, anxiety and sleep"];
const urgent = ["Chest pain or pressure", "Trouble breathing", "Fainting, a fit or sudden confusion", "Sudden weakness on one side, or slurred speech", "Heavy bleeding or a serious injury"];

/** Says plainly what an online consult can and can't do. */
export function OnlineOrHospital() {
  return (
    <section aria-label="Is an online consult right for you?" className="grid gap-3 lg:grid-cols-[1.35fr_1fr]">
      <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-mint p-5 pt-8 sm:p-8 lg:p-10">
        <h2 className="h2 max-w-150">What you can sort out online</h2>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:gap-y-0">
          {online.map((x) => <li key={x} className="flex gap-3 text-[17px] leading-[1.4] lg:border-t lg:border-black/15 lg:py-4 lg:text-[19px]"><Check size={18} className="mt-0.75 flex-none text-pine" />{x}</li>)}
        </ul>
      </div>
      <div className="flex flex-col gap-5 rounded-[28px] bg-peach p-5 pt-8 sm:p-8 lg:p-10">
        <h2 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.04em]">Go to a hospital right away for</h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-[17px] leading-[1.4]">
          {urgent.map((x) => <li key={x}>{x}</li>)}
        </ul>
        <a href="tel:112" className="inline-flex min-h-13 items-center self-start rounded-full bg-black px-6 text-[16px] font-semibold text-white max-sm:w-full max-sm:justify-center">Call 112 for an emergency</a>
        <p className="text-[15px] leading-[1.5] text-line">Thinking of harming yourself? Call Tele-MANAS on <a href="tel:14416" className="inline-block py-1 font-bold underline">14416</a>, free at any hour.</p>
      </div>
    </section>
  );
}
