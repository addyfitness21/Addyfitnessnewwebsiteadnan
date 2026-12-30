import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { PageShell } from "@/components/PageShell";
import { site } from "@/lib/site";

/** Replace the placeholder text below with your final policies before launch. */
const pages: Record<string, string> = {
  terms: "Terms",
  privacy: "Privacy",
  refunds: "Refund & cancellation",
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: pages[slug] };
}

export default async function Page({ params }: PageProps<"/legal/[slug]">) {
  const { slug } = await params;
  const title = pages[slug];
  if (!title) notFound();

  return (
    <PageShell>
      <section className="overflow-hidden rounded-[28px] light-bands bands-default text-black">
        <Nav active="none" />
        <h1 className="mx-auto max-w-344 px-7 pb-8 pt-6 font-display text-[clamp(34px,4.6vw,64px)] leading-[1]">{title}</h1>
      </section>
      <p className="mx-auto w-full max-w-190 px-4 py-14 text-[18px] leading-[1.7] text-line">
        We’re finalising this policy. Until it is published here, please ask us for the current terms before you pay for anything: <a href={`mailto:${site.email}`} className="font-bold underline">{site.email}</a> or {site.phoneLabel}.
      </p>
    </PageShell>
  );
}
