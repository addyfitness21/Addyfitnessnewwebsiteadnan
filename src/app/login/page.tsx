import type { Metadata } from "next";
import { LoginView } from "@/components/views/LoginView";

export const metadata: Metadata = {
  title: "Log in",
  description: "See your booking requests.",
};

export default function Page() {
  return <LoginView />;
}
