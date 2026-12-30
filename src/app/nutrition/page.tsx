import type { Metadata } from "next";
import { NutritionView } from "@/components/views/NutritionView";

export const metadata: Metadata = {
  title: "Diet and nutrition plans",
  description: "Diet plans for weight, diabetes, thyroid, PCOS, pregnancy and more.",
};

export default function Page() {
  return <NutritionView />;
}
