import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About us",
  description: "Our mission, our vision and the people behind AddyFitness.",
};

export default function Page() {
  return <AboutView />;
}
