import { specialists } from "@/lib/catalog";
import { money, site, waLink } from "@/lib/site";

const fee = (slug: string) => money(specialists.find((d) => d.slug === slug)!.fee);

const doctorQuestions = [
  ["How much does a consult cost?", `A consult with a physician, endocrinologist or gynaecologist is ${fee("general-physician")}. Mental health support is ${fee("mental-health")}. GST is included.`],
  ["Which doctor should I choose?", "Search for your problem on the Doctors page and we’ll show you the right one. If you’re still not sure, book a free health consult first."],
  ["Is it a video call or a phone call?", "Either one. You choose when you book, and we send the call details on WhatsApp."],
  ["When do I pay?", "No payment is taken on this website. Our team confirms your slot and the price with you first. You can pay by UPI or card."],
  ["What should I keep ready?", "Your recent test reports, the names of your medicines and a list of your questions."],
  ["Can I change my appointment?", "Yes. Message us on WhatsApp and we’ll find another time."],
];

/** Used on Nutrition and on every diet plan. */
export const dietQuestions = [
  ["Can I stay vegetarian?", "Yes. Tell us if you eat veg, egg or non-veg, and any allergies. Your plan is built on food you can cook at home."],
  ["Does a diet plan replace my medicine?", "No. It supports your treatment. Keep taking what your doctor prescribed, and check any change with them."],
  ["Can I add a workout plan?", "Yes, with every diet plan. We confirm the workout fee with you on your consult."],
  ["What happens after I book?", "You talk to a nutritionist first. Then you get your diet chart, with regular check-ins on WhatsApp."],
  ["When do I pay?", "No payment is taken on this website. Our team confirms your slot and the price with you first. You can pay by UPI or card."],
];

export function Faq({ questions = doctorQuestions }: { questions?: string[][] }) {
  return (
    <section aria-labelledby="faq" className="grid gap-5 rounded-[28px] bg-white p-5 pt-8 sm:p-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12 lg:p-10">
      <div className="flex flex-col items-start gap-3">
        <h2 id="faq" className="h2">Questions people ask</h2>
        <p className="max-w-90 text-[16px] leading-[1.5] text-muted">Something else? <a href={waLink()} target="_blank" rel="noreferrer" className="font-bold text-black underline">Ask us on WhatsApp</a>, {site.hours}.</p>
      </div>
      <div className="border-t border-black/15">
        {questions.map(([q, a]) => (
          <details key={q} name="faq" className="group border-b border-black/15">
            <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              {q}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className="flex-none text-moss"><path d="M5 12h14" /><path d="M12 5v14" className="group-open:hidden" /></svg>
            </summary>
            <p className="max-w-155 pb-5 text-[16px] leading-[1.55] text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
