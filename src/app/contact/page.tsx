import type { Metadata } from "next";
import { ContactView } from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach AddyFitness on WhatsApp, phone or email.",
};

export default function Page() {
  return <ContactView />;
}
