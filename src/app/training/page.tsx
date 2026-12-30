import type { Metadata } from "next";
import { TrainingView } from "@/components/views/TrainingView";

export const metadata: Metadata = {
  title: "Live online training",
  description: "Coach-led online workouts, yoga, HIIT, dance, Zumba and senior fitness from home.",
};

export default function Page() {
  return <TrainingView />;
}
