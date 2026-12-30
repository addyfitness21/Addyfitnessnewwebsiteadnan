import type { Metadata } from "next";
import { Suspense } from "react";
import { Nav } from "@/components/Nav";
import { PageShell } from "@/components/PageShell";
import { BookingView } from "@/components/views/BookingView";

export const metadata: Metadata = {
  title: "Book a consult",
  description: "Book an online doctor consult, diet plan or training program in four steps.",
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <PageShell footer={false}>
          <section className="min-h-dvh overflow-hidden rounded-[28px]"><Nav active="none" /></section>
        </PageShell>
      }
    >
      <BookingView />
    </Suspense>
  );
}
