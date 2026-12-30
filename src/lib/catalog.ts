import type { ImageKey } from "./images";

/* Prices are in rupees and match addyfitness.com (checked 16 Dec 2026). */

/* ---------- Training ---------- */

export type PlanLength = "1 month" | "3 months" | "6 months";

export type Program = {
  slug: string;
  /** Batch-training prices. A length that is left out is not sold. Empty means coming soon. */
  price: Partial<Record<PlanLength, number>>;
  title: string;
  freq: string;
  dur: string;
  badge: string;
  desc: string;
  tags: string[];
  tint: string;
  image: ImageKey;
  level: string;
  about: string;
  week: string[];
};

const alternate = (what: string) => [what, "Rest", what, "Rest", what, "Rest", "Rest"];

export const programs: Program[] = [
  {
    slug: "live-workout-session", price: { "1 month": 1399, "3 months": 3799, "6 months": 6899 }, title: "Live Workout Session", freq: "5× / week", dur: "60 min", badge: "POPULAR",
    desc: "Full-body strength and conditioning, coached live.", tags: ["weight", "strength"], tint: "#E3F48F", image: "workout", level: "All levels",
    about: "A coach-led, full-body program you join live from home. Each session mixes strength, mobility and conditioning, and your coach watches and corrects your form in real time. Sessions scale to your level, so beginners and regulars train side by side.",
    week: ["Strength", "Cardio", "Strength", "Mobility", "Full body", "Rest", "Rest"],
  },
  {
    slug: "yoga", price: { "1 month": 1399, "3 months": 3799, "6 months": 6899 }, title: "Yoga", freq: "3× / week", dur: "60 min", badge: "CALM",
    desc: "Flexibility, breath and posture for a calmer mind.", tags: ["yoga"], tint: "#FFFFFF", image: "yoga", level: "All levels",
    about: "Slow, guided sessions that bring together postures, breathing and relaxation. Your coach offers props and easier variations for every pose, so you can build flexibility and better posture at your own pace.",
    week: ["Flow", "Rest", "Posture", "Rest", "Breath", "Rest", "Rest"],
  },
  {
    slug: "hiit-liit", price: { "1 month": 1099 }, title: "HIIT & LIIT", freq: "3× / week", dur: "40–50 min", badge: "BURN",
    desc: "High- and low-intensity cardio for heart health and fat loss.", tags: ["weight", "cardio"], tint: "#FFFFFF", image: "hiit", level: "Easy and hard options",
    about: "Short bursts of effort, planned rest and steady low-impact work. Choose the high- or low-intensity version of each interval on the day, and let your coach keep you in a zone that is challenging but sustainable.",
    week: ["HIIT", "Rest", "LIIT", "Rest", "HIIT", "Rest", "Rest"],
  },
  {
    slug: "dance", price: {}, title: "Dance", freq: "3× / week", dur: "60 min", badge: "FUN",
    desc: "Move to music and burn calories without noticing.", tags: ["cardio"], tint: "#FFFFFF", image: "dance", level: "No experience needed",
    about: "Learn simple routines step by step and put them together by the end of class. It is a full hour of movement that improves stamina and coordination, and you do not need any dance background to join.",
    week: alternate("Dance"),
  },
  {
    slug: "zumba", price: {}, title: "Zumba", freq: "3× / week", dur: "60 min", badge: "FUN",
    desc: "High-energy Latin-inspired cardio party.", tags: ["weight", "cardio"], tint: "#FFFFFF", image: "zumba", level: "All levels",
    about: "A high-energy hour of Latin-inspired moves with easy-to-follow choreography. Low-impact versions are shown throughout, so you can keep moving whatever your fitness level.",
    week: alternate("Zumba"),
  },
  {
    slug: "senior-workout", price: { "1 month": 799 }, title: "Senior Workout", freq: "5× / week", dur: "60 min", badge: "60+",
    desc: "Safe, gentle sessions for mobility, balance and strength.", tags: ["senior"], tint: "#DFC9F8", image: "senior", level: "Chair options",
    about: "Gentle, steady sessions designed for people over 60. The focus is on joint mobility, balance and the everyday strength you need for stairs, chairs and shopping bags, with seated options for most exercises.",
    week: ["Mobility", "Balance", "Strength", "Mobility", "Balance", "Rest", "Rest"],
  },
];

export const trainingPlans: [PlanLength, string][] = [
  ["1 month", "Try it out"],
  ["3 months", "Time to build a habit"],
  ["6 months", "For long-term goals"],
];

/** The plan lengths a program is actually sold in. */
export const plansOf = (p: Program) => trainingPlans.filter(([length]) => p.price[length] !== undefined);

export const batches = { Morning: "6:00 – 7:30 AM", Evening: "7:00 – 8:30 PM" } as const;

/* ---------- Nutrition ---------- */

export type DietPlan = {
  slug: string;
  title: string;
  group: string;
  cat: "weight" | "condition" | "women" | "age";
  desc: string;
  tint: string;
  image: ImageKey;
  intro: string;
  focus: string[];
  medical: boolean;
  price: number;
  /** Price before the current offer. */
  was: number;
  period: string;
};

const P = "#FFE7D3", W = "#FFFFFF", G = "#E4F5F5", L = "#F3EAFD";

const twoMonths = { price: 1999, was: 2499, period: "2 months" };
const year = { price: 9999, was: 12499, period: "12 months" };

export const dietPlans: DietPlan[] = [
  { slug: "weight-loss", title: "Weight Loss", group: "Weight", cat: "weight", desc: "Lose fat steadily without crash diets.", tint: P, image: "bowl", intro: "Lose fat steadily on food you already like — no crash diets, no expensive powders.", focus: ["Portions and meal timing", "Enough protein to protect muscle", "Snacks and eating out", "Habits that last"], medical: false, ...twoMonths },
  { slug: "weight-gain", title: "Weight Gain", group: "Weight", cat: "weight", desc: "Healthy, steady gain in muscle and weight.", tint: P, image: "plate", intro: "Add healthy weight with bigger, better meals and training that turns them into strength.", focus: ["Energy-dense home food", "Protein across the day", "Meals around training", "Steady weekly progress"], medical: false, ...twoMonths },
  { slug: "diabetes", title: "Diabetes", group: "Condition", cat: "condition", desc: "Meals that keep blood sugar in check.", tint: G, image: "salad", intro: "Everyday Indian meals planned around your blood sugar, medicines and routine.", focus: ["Carbohydrate portions", "Fibre at every meal", "Regular meal timing", "Reading your own patterns"], medical: true, ...twoMonths },
  { slug: "thyroid", title: "Thyroid", group: "Condition", cat: "condition", desc: "Eating to support thyroid and energy.", tint: G, image: "grain", intro: "Balanced meals that support your treatment, your energy and a healthy weight.", focus: ["Timing around medicine", "Balanced micronutrients", "Weight management", "Energy through the day"], medical: true, ...twoMonths },
  { slug: "blood-pressure", title: "Blood Pressure", group: "Condition", cat: "condition", desc: "Heart-friendly, lower-salt eating.", tint: G, image: "greens", intro: "Lower the salt, keep the flavour. Heart-friendly food for the whole family.", focus: ["Hidden salt in daily food", "Fruit, vegetables and fibre", "Healthier cooking fats", "Flavour without salt"], medical: true, ...twoMonths },
  { slug: "renal-function", title: "Renal Function (Kidney)", group: "Condition", cat: "condition", desc: "Kidney-safe portions and nutrients.", tint: G, image: "prep", intro: "Carefully measured meals, planned from your reports and your doctor’s advice.", focus: ["Plans based on your reports", "Protein set for your stage", "Salt and fluid guidance", "Review with your doctor"], medical: true, ...twoMonths },
  { slug: "anaemia", title: "Anaemia", group: "Condition", cat: "condition", desc: "Iron-rich meals to rebuild your levels.", tint: G, image: "jar", intro: "Iron-rich meals, combined the right way so your body can use them.", focus: ["Iron-rich everyday foods", "Vitamin C pairings", "Tea and coffee timing", "Follow-up on your reports"], medical: true, ...twoMonths },
  { slug: "pcos", title: "PCOS", group: "Women", cat: "women", desc: "Hormone-friendly eating for PCOS.", tint: L, image: "salad", intro: "Steady energy, satisfying meals and a plan that works alongside your treatment.", focus: ["Balanced blood sugar", "Protein and fibre", "Movement you enjoy", "Sleep and stress"], medical: true, ...twoMonths },
  { slug: "pregnancy", title: "Gestation (Pregnancy)", group: "Women", cat: "women", desc: "Week-by-week nutrition for you and baby.", tint: L, image: "plate", intro: "Nutrition that changes with each stage, planned alongside your own doctor’s care.", focus: ["Needs in each trimester", "Managing nausea", "Food safety", "Review with your doctor"], medical: true, ...year, period: "39 weeks" },
  { slug: "post-pregnancy", title: "Post Pregnancy", group: "Women", cat: "women", desc: "Recovery and feeding-friendly meals.", tint: L, image: "grain", intro: "Nourishing, quick meals for recovery, feeding and very short nights.", focus: ["Recovery foods", "Feeding-friendly energy", "Quick family meals", "Gentle return to fitness"], medical: true, ...year },
  { slug: "child-nutrition", title: "Child Nutrition", group: "Age", cat: "age", desc: "Growing-up meals kids will actually eat.", tint: W, image: "jar", intro: "Tiffins, snacks and dinners that help children grow, including the fussy ones.", focus: ["Tiffin ideas", "Fussy eating", "Healthy snacks", "Growth check-ins"], medical: false, ...year },
  { slug: "senior-nutrition", title: "Senior Nutrition", group: "Age", cat: "age", desc: "Strength, digestion and bone health after 60.", tint: W, image: "prep", intro: "Easy-to-digest meals that help protect muscle, bones and independence.", focus: ["Protein for strength", "Calcium and vitamin D", "Softer, simpler meals", "Plans around medicines"], medical: true, ...twoMonths },
];

/* ---------- Healthcare ---------- */

export type Specialist = {
  slug: string;
  title: string;
  /** What this doctor is for, in everyday words. The heading of the card. */
  plain: string;
  line: string;
  for: string;
  topics: string;
  about: string;
  tint: string;
  available: boolean;
  /** Consultation fee. */
  fee: number | null;
  lead: { name: string; initials: string; role: string };
};

const pattnaik = { name: "Dr. Swastik Pattnaik", initials: "SP", role: "MBBS (Utkal), DGO, CPCDM · 15 years’ experience" };
const meraj = { name: "Aaliyah Meraj", initials: "AM", role: "Psychologist · 12 years’ experience" };

export const specialists: Specialist[] = [
  { slug: "endocrinologist", title: "Endocrinologist", plain: "Diabetes & thyroid", line: "Get your diabetes and thyroid treatment at home.", for: "diabetes, thyroid, hormones", topics: "Diabetes · Thyroid · Hormones", about: "Get your diabetes and thyroid treatment at home. Consult on video or phone, and get your prescription and diet advice on WhatsApp.", tint: "#BFE7E8", available: true, fee: 699, lead: pattnaik },
  { slug: "gynaecologist", title: "Gynaecologist", plain: "Women’s health", line: "Consult on women’s health issues, confidentially.", for: "PCOS, periods, pregnancy", topics: "PCOS · Periods · Pregnancy", about: "Talk privately about periods, PCOS, pregnancy or any other women’s health question, from a place where you feel comfortable.", tint: "#DFC9F8", available: true, fee: 699, lead: pattnaik },
  { slug: "general-physician", title: "General Physician", plain: "Fever & everyday illness", line: "Consult about any everyday problem.", for: "fever, cold, body pain", topics: "Fever · Cold · Body pain", about: "For fever, cold, body pain or anything you are unsure about. Start here and we will guide you to a specialist if you need one.", tint: "#E3F48F", available: true, fee: 699, lead: pattnaik },
  { slug: "mental-health", title: "Mental Health", plain: "Stress, anxiety & sleep", line: "A friend to help you through it.", for: "stress, anxiety, sleep", topics: "Stress · Anxiety · Sleep", about: "Talk privately with a psychologist about stress, anxiety, low mood or sleep, at a pace that suits you.", tint: "#FFB3A7", available: true, fee: 799, lead: meraj },
  { slug: "gastroenterologist", title: "Gastroenterologist", plain: "Stomach & digestion", line: "Gut health is the key to overall health.", for: "acidity, bloating, IBS", topics: "Acidity · Bloating · IBS", about: "Get advice on acidity, bloating, IBS and other digestive trouble, with diet guidance that fits what you eat at home.", tint: "#FFD9C2", available: false, fee: null, lead: pattnaik },
  { slug: "medicine-specialist", title: "Medicine Specialist", plain: "BP & long-term illness", line: "Consult for a specific long-term disorder.", for: "blood pressure, chronic illness", topics: "Blood pressure · Long-term care", about: "Ongoing care for blood pressure and other long-term conditions, with regular reviews so your treatment stays on track.", tint: "#FDF296", available: false, fee: null, lead: pattnaik },
];

type Member = Specialist["lead"] & { tint: string; /** Speciality page to book on. Without one, the card asks on WhatsApp. */ slug?: string; fee?: number };

/** Everyone a visitor can talk to. */
export const team: Member[] = [
  { ...pattnaik, slug: "endocrinologist", fee: 699, tint: "#BFE7E8" },
  { name: "Dr. Anup Kumar Sarkar", initials: "AS", role: "General Physician · 15 years’ experience", slug: "general-physician", fee: 699, tint: "#E3F48F" },
  // Speciality, experience and fee still to come from the owner.
  { name: "Dr. Kavya Prakash", initials: "KP", role: "Video or phone consult", tint: "#FFB3A7" },
  { ...meraj, slug: "mental-health", fee: 799, tint: "#DFC9F8" },
  { name: "Dipika Das", initials: "DD", role: "Psychologist · 2 years’ experience", slug: "mental-health", fee: 799, tint: "#FFD9C2" },
];

/* ---------- Management ---------- */

export type PartnerModel = {
  slug: string;
  title: string;
  tag: string;
  best: string;
  gets: string[];
  headline: [string, string];
  pitch: string;
};

export const partnerModels: PartnerModel[] = [
  { slug: "naming-partner", title: "Naming Partner", tag: "We help you grow", best: "Running gyms that want a stronger brand and more walk-ins without changing how they operate.", gets: ["AddyFitness name and signage", "Listing on addyfitness.com", "Access to Addy nutrition and doctor services for members"], headline: ["Become a", "naming partner"], pitch: "Keep running your gym your way, with the AddyFitness name on the door. Your members also get access to our nutrition plans and online doctor consults." },
  { slug: "managing-partner", title: "Managing Partner", tag: "Let’s grow together", best: "Owners who want to invest in a gym but hand day-to-day running to an expert team.", gets: ["Operations run by AddyFitness", "Hiring and training of staff", "Gym software, programs and reporting"], headline: ["Let us run", "your gym"], pitch: "You own the gym; we run it. Our team looks after operations, staff, programs and software, and reports back to you on how the business is doing." },
  { slug: "franchise", title: "Franchise", tag: "Let’s make a community together", best: "Entrepreneurs opening a new fitness centre who want a proven model from day one.", gets: ["Full brand, setup and launch support", "Operations playbook and trainer certification", "Gym software, marketing and ongoing audits"], headline: ["Open an Addy", "franchise"], pitch: "Open a fitness centre under the AddyFitness name with our programs, nutrition services, doctor tie-ups and gym software built in. You own the business; we give you the playbook and stay with you after launch." },
];
