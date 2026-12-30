import type { ImageKey } from "./images";

export type Post = {
  slug: string;
  title: string;
  desc: string;
  tags: string[];
  cats: string[];
  image: ImageKey;
  date: string;
  body: { heading: string; text: string }[];
  next: { label: string; href: string };
};

export const posts: Post[] = [
  {
    slug: "fitness-and-diabetes", title: "Fitness and Diabetes: A Health Revolution in India",
    desc: "Exercise, nutrition and lifestyle change against diabetes.", tags: ["Diabetes", "Fitness"], cats: ["health", "fitness"], image: "glucose", date: "15 Feb 2024",
    body: [
      { heading: "Why movement helps", text: "Working muscles use glucose for fuel, and regular activity helps the body respond better to insulin. That is why exercise sits alongside food and medicine in most diabetes care plans." },
      { heading: "Start with what you can repeat", text: "A common target for adults is at least 150 minutes of moderate activity a week, plus two days of strength work. A ten-minute walk after meals is a practical way to begin." },
      { heading: "Build a steadier plate", text: "Fill half the plate with vegetables, add a source of protein, and keep rice or roti to a measured portion. Small changes to familiar food are easier to keep than a brand-new diet." },
      { heading: "Stay safe", text: "Exercise can lower blood sugar, especially with insulin or certain tablets. Speak to your doctor before starting a new routine, and never change your medicine on your own." },
    ],
    next: { label: "See the diabetes diet plan", href: "/nutrition/diabetes" },
  },
  {
    slug: "understanding-cortisol", title: "Understanding Cortisol: The Key to Balanced Hormones",
    desc: "Cortisol’s role in stress, and tips for hormonal balance.", tags: ["Hormones", "Wellness"], cats: ["health"], image: "meditate", date: "15 Feb 2024",
    body: [
      { heading: "What cortisol does", text: "Cortisol helps you wake up, manage blood sugar and respond to stress. It normally rises in the morning and falls towards night, so having cortisol is not a problem in itself." },
      { heading: "When stress does not switch off", text: "Long periods of stress and poor sleep can leave you tired, hungry and irritable. Those feelings have many possible causes, so they are not proof of a hormone problem." },
      { heading: "Simple ways to support balance", text: "Keep a regular sleep time, get daylight in the morning, move most days and limit late caffeine. Five quiet minutes of slow breathing is a good place to start." },
      { heading: "When to ask for help", text: "If tiredness, weight change or low mood continues, speak to a doctor. True cortisol disorders are uncommon and need proper testing." },
    ],
    next: { label: "Explore yoga sessions", href: "/training/yoga" },
  },
  {
    slug: "probiotics-and-prebiotics", title: "The Need for Probiotics and Prebiotics in Daily Life",
    desc: "Why gut health matters and how to feed it well.", tags: ["Nutrition", "Gut health"], cats: ["nutrition"], image: "jar", date: "15 Feb 2024",
    body: [
      { heading: "Two words, two jobs", text: "Probiotics are live microorganisms that can benefit health. Prebiotics are types of fibre that feed the helpful bacteria already living in your gut." },
      { heading: "Look in your own kitchen", text: "Curd and some fermented foods can contain live cultures. Onion, garlic, banana, oats and pulses are everyday sources of prebiotic fibre." },
      { heading: "Go slowly", text: "Adding a lot of fibre at once can cause gas and bloating. Increase it over a couple of weeks and drink enough water." },
      { heading: "Know the limits", text: "Effects differ between products and people. If you have ongoing digestive symptoms or a weakened immune system, talk to a doctor before using supplements." },
    ],
    next: { label: "Talk to a doctor", href: "/healthcare/general-physician" },
  },
  {
    slug: "importance-of-physical-activity", title: "The Importance of Physical Activity",
    desc: "Why moving every day matters, with tips for busy lives.", tags: ["Fitness", "Exercise"], cats: ["fitness"], image: "runner", date: "15 Feb 2024",
    body: [
      { heading: "More than weight", text: "Regular activity supports your heart, muscles, bones, mood and sleep. You can gain many of these benefits even if the number on the scale does not move." },
      { heading: "Make it fit your day", text: "Activity adds up. Take calls while walking, use the stairs, or do ten minutes of bodyweight exercise before your shower." },
      { heading: "Mix it up", text: "Combine cardio with strength training at least twice a week. Add balance and mobility work as you get older." },
      { heading: "Keep it going", text: "Choose something you enjoy and put it in your calendar. Training with a coach or a group makes it harder to skip." },
    ],
    next: { label: "See training programs", href: "/training" },
  },
  {
    slug: "understanding-bmr", title: "Understanding BMR: The Foundation of Your Fitness Journey",
    desc: "What your resting burn means for weight management.", tags: ["Fitness", "BMR"], cats: ["fitness", "nutrition"], image: "class", date: "15 Feb 2024",
    body: [
      { heading: "What BMR means", text: "Basal metabolic rate is the energy your body uses at complete rest for basics such as breathing, circulation and temperature. It is usually the largest part of your daily burn." },
      { heading: "What changes it", text: "Body size, muscle, age and sex all play a part. Calculators use these details to make an estimate, so treat the result as a starting point." },
      { heading: "From BMR to daily calories", text: "Multiply BMR by an activity factor to estimate what you use in a day. Eating a little below that tends to reduce weight, and eating a little above it tends to add weight." },
      { heading: "Avoid extremes", text: "Very low calorie diets are hard to keep and can cost you muscle. Aim for steady change, with enough protein and strength training." },
    ],
    next: { label: "Calculate your BMR", href: "/#calc" },
  },
  {
    slug: "understanding-bmi", title: "Understanding BMI: A Key to Fitness in India",
    desc: "Body Mass Index and why it matters in the Indian context.", tags: ["Nutrition", "BMI"], cats: ["nutrition", "health"], image: "greens", date: "15 Feb 2024",
    body: [
      { heading: "A quick screening number", text: "BMI is your weight in kilograms divided by your height in metres squared. It is fast and free, which makes it useful as a first check." },
      { heading: "Why the Indian range differs", text: "South Asian adults can face diabetes and heart risk at a lower BMI. Indian guidance commonly treats 23 and above as overweight, and 25 and above as obese." },
      { heading: "What BMI cannot see", text: "It does not separate muscle from fat or show where fat is carried. Waist size, blood tests and fitness give a fuller picture." },
      { heading: "Use it well", text: "Check the trend every month or two and avoid daily worry. If your number is outside the range, ask an expert what it means for you." },
    ],
    next: { label: "Check your BMI", href: "/#calc" },
  },
];
