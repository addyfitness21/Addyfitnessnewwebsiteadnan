import Link from "next/link";
import { Nav } from "@/components/Nav";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="overflow-hidden rounded-[28px] light-bands bands-default text-black">
        <Nav active="none" />
        <div className="mx-auto flex max-w-344 flex-col items-start gap-6 px-7 pb-14 pt-12">
          <h1 className="font-display text-[clamp(41px,6.7vw,98px)] leading-[1]">Page not found.</h1>
          <Link href="/" className="inline-flex min-h-13 items-center rounded-full bg-lime px-6 text-[16px] font-bold text-black">Back to home</Link>
        </div>
      </section>
    </PageShell>
  );
}
