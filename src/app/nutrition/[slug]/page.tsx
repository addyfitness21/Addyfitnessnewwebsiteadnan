import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NutritionDetailView } from "@/components/views/NutritionDetailView";
import { dietPlans } from "@/lib/catalog";

const items = dietPlans;

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/nutrition/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = items.find((i) => i.slug === slug);
  return x ? { title: x.title + " diet plan", description: x.desc } : {};
}

export default async function Page({ params }: PageProps<"/nutrition/[slug]">) {
  const { slug } = await params;
  const plan = items.find((i) => i.slug === slug);
  if (!plan) notFound();
  return <NutritionDetailView plan={plan} />;
}
