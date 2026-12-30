import { MissionVision } from "@/components/MissionVision";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";

const people = [
  { name: "Adnan Ali", initials: "AA", job: "Founder", about: "Biotechnologist, Nutritionist, CPT", color: "bg-lime" },
  { name: "Dr. Swastik Pattnaik", initials: "SP", job: "Lead Physician", about: "MBBS (Utkal), DGO, CPCDM", color: "bg-mint" },
  { name: "Ayush Jhunjhunwala", initials: "AJ", job: "CTO", about: "Software Developer", color: "bg-peach" },
  { name: "Shreemantha Tripathy", initials: "ST", job: "Advisor", about: "Asst. Professor of Mathematics, OUTR", color: "bg-lilac" },
];

export function AboutView() {
  return (
    <PageShell bookBar>
      <PageHero
        active="about" bands="bands-default"
        title={<>Better lives, one plan at&nbsp;a&nbsp;time.</>}
        text="Doctors, diet and training, from one team."
        main={{ label: "See our doctors", href: "/healthcare" }} link={{ label: "Contact us", href: "/contact" }}
        photo="class"
      />
      <MissionVision />
      <section className="max-w-344 w-full mx-auto pt-14 px-4 pb-6 flex flex-col gap-7">
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div className="flex flex-col gap-3">
            <span className="self-start py-2 px-4 rounded-full border-[1.5px] border-pine text-[14px] font-semibold">Our core values</span>
            <h2 className="text-[clamp(34px,4vw,54px)] leading-[1.02] tracking-[-0.035em] font-bold">What A·D·D·Y stands for</h2>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3">
          <div className="bg-lime rounded-[24px] p-6 flex flex-col gap-5 min-h-80 justify-between">
            <span className="font-display text-[140px] leading-[1]">A</span>
            <span className="flex flex-col gap-2">
              <strong className="text-[26px] tracking-[-0.02em]">Addressing</strong>
              <span className="text-[15px] leading-[1.5] text-[#2B2D25]">Recognising each person’s needs and meeting them with a personal solution.</span>
            </span>
          </div>
          <div className="bg-white rounded-[24px] p-6 flex flex-col gap-5 min-h-80 justify-between">
            <span className="font-display text-[140px] leading-[1]">D</span>
            <span className="flex flex-col gap-2">
              <strong className="text-[26px] tracking-[-0.02em]">Dream</strong>
              <span className="text-[15px] leading-[1.5] text-muted">Inspiring high, achievable goals and a vision that unites.</span>
            </span>
          </div>
          <div className="bg-white rounded-[24px] p-6 flex flex-col gap-5 min-h-80 justify-between">
            <span className="font-display text-[140px] leading-[1]">D</span>
            <span className="flex flex-col gap-2">
              <strong className="text-[26px] tracking-[-0.02em]">Discipline</strong>
              <span className="text-[15px] leading-[1.5] text-muted">Consistency and dedication that turn dreams into reality.</span>
            </span>
          </div>
          <div className="bg-pine text-white rounded-[24px] p-6 flex flex-col gap-5 min-h-80 justify-between">
            <span className="font-display text-[140px] leading-[1] text-lime">Y</span>
            <span className="flex flex-col gap-2">
              <strong className="text-[26px] tracking-[-0.02em]">Yourself</strong>
              <span className="text-[15px] leading-[1.5] text-fog">Owning your journey and building confidence along the way.</span>
            </span>
          </div>
        </div>
      </section>
      <section className="max-w-344 w-full mx-auto pt-12 px-4 pb-14 flex flex-col gap-6">
        <h2 className="text-[clamp(34px,4vw,54px)] leading-[1.02] tracking-[-0.035em] font-bold">The people behind Addy</h2>
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {people.map((p) => (
            <li key={p.name} className="flex flex-col overflow-hidden rounded-[22px] bg-white text-center sm:rounded-[28px]">
              <span className={`flex aspect-square items-center justify-center font-display text-[clamp(52px,7vw,96px)] ${p.color}`}>{p.initials}</span>
              <span className="flex flex-col gap-1 p-3 py-4 sm:p-5">
                <strong className="text-[17px] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[21px]">{p.name}</strong>
                <span className="text-[14px] font-semibold sm:text-[15px]">{p.job}</span>
                <span className="text-[14px] leading-[1.4] text-muted">{p.about}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
