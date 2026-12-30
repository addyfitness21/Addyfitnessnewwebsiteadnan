import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { GifProvider } from "@/components/Gifs";
import { findGifs } from "@/lib/gifs";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AddyFitness — Online doctor consultation, diet plans and fitness",
    template: "%s | AddyFitness",
  },
  description:
    "Consult a doctor online by video or phone from ₹699. Diet plans and live fitness training to support your treatment, from one team in India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body><GifProvider files={findGifs()}>{children}</GifProvider></body>
    </html>
  );
}
