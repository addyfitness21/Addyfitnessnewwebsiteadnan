import type { Metadata } from "next";
import { HealthcareView } from "@/components/views/HealthcareView";

export const metadata: Metadata = {
  title: "Online doctor consultation",
  description: "Find the right specialist and request an online consult.",
};

export default function Page() {
  return <HealthcareView />;
}
