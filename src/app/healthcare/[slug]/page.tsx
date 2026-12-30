import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HealthcareDetailView } from "@/components/views/HealthcareDetailView";
import { specialists } from "@/lib/catalog";

const items = specialists.filter((x) => x.available);

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/healthcare/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = items.find((i) => i.slug === slug);
  return x ? { title: x.title + " online", description: x.about } : {};
}

export default async function Page({ params }: PageProps<"/healthcare/[slug]">) {
  const { slug } = await params;
  const doctor = items.find((i) => i.slug === slug);
  if (!doctor) notFound();
  return <HealthcareDetailView doctor={doctor} />;
}
