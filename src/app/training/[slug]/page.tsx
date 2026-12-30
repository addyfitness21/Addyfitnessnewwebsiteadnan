import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrainingDetailView } from "@/components/views/TrainingDetailView";
import { programs } from "@/lib/catalog";

const items = programs;

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/training/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = items.find((i) => i.slug === slug);
  return x ? { title: x.title + " online", description: x.desc } : {};
}

export default async function Page({ params }: PageProps<"/training/[slug]">) {
  const { slug } = await params;
  const program = items.find((i) => i.slug === slug);
  if (!program) notFound();
  return <TrainingDetailView program={program} />;
}
