import { Photo } from "./Photo";

const promises = [
  ["Easy to reach", "Talk to a doctor, nutritionist or coach from home."],
  ["Quick to act on", "Start with a free consult and book in four steps."],
  ["Part of every day", "Food, movement and habits that fit your routine for life."],
];

const aims = [
  ["For you", "Doctor, diet and training in one place, simple enough for a busy life."],
  ["For professionals", "Better tools and clear data, so experts can give each person more personal care."],
];

const heading = "text-balance font-display text-[clamp(36px,4.6vw,66px)] leading-[1]";

/** Mission and vision, reworded from addyfitness.com/about. */
export function MissionVision() {
  return (
    <div className="flex flex-col gap-3">
      <section aria-labelledby="mission" className="grid overflow-hidden rounded-[28px] bg-pine text-white lg:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col justify-between gap-9 p-6 sm:p-10">
          <div className="flex flex-col gap-4">
            <p className="text-[16px] font-semibold text-lime">Our mission</p>
            <h2 id="mission" className={heading}>Building better lives</h2>
            <p className="max-w-150 text-[18px] leading-[1.55] text-fog">We make good health accessible, efficient and part of everyday living, so you can reach your fitness goals, eat well for the long run and put your whole health first.</p>
          </div>
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
            {promises.map(([title, text]) => (
              <li key={title} className="flex flex-col gap-1.5 border-t-2 border-lime pt-3.5">
                <strong className="text-[18px] leading-[1.2] tracking-[-0.02em]">{title}</strong>
                <span className="text-[15px] leading-[1.45] text-fog">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative m-2 min-h-70 overflow-hidden rounded-[22px] lg:ml-0">
          <Photo name="homeYoga" alt="Woman exercising on a mat in her living room" sizes="(max-width: 1024px) 100vw, 620px" className="object-[50%_60%]" />
        </div>
      </section>
      <section aria-labelledby="vision" className="relative grid overflow-hidden rounded-[28px] bg-mint lg:grid-cols-[1fr_1.35fr]">
        <div className="relative m-2 min-h-70 overflow-hidden rounded-[22px] max-lg:order-last lg:mr-0">
          <Photo name="doctorConsult" alt="Doctor talking with a patient at her desk" sizes="(max-width: 1024px) 100vw, 620px" className="object-[85%_50%]" />
        </div>
        <div className="flex flex-col justify-between gap-9 p-6 sm:p-10">
          <div className="flex flex-col gap-4">
            <p className="text-[16px] font-semibold text-pine">Our vision</p>
            <h2 id="vision" className={heading}>A world where health meets simplicity</h2>
            <p className="max-w-150 text-[18px] leading-[1.55] text-line">We want technology to bring fitness, nutrition and medical care together on one platform, and make lifelong wellness feel simple.</p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {aims.map(([title, text]) => (
              <li key={title} className="flex flex-col gap-1.5 rounded-[20px] bg-white p-5">
                <strong className="text-[18px] leading-[1.2] tracking-[-0.02em]">{title}</strong>
                <span className="text-[15px] leading-[1.45] text-line">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
