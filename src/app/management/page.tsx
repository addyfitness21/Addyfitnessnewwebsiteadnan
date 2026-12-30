import type { Metadata } from "next";
import { ManagementView } from "@/components/views/ManagementView";

export const metadata: Metadata = {
  title: "Gym management and software",
  description: "Gym software for members, renewals, attendance and payments, plus naming, managing and franchise partnerships.",
};

export default function Page() {
  return <ManagementView />;
}
