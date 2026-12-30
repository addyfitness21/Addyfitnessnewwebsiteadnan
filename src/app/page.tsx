import { Doctors } from "@/components/Doctors";
import { BlogPreview } from "@/components/home/BlogPreview";
import { BodyDashboard } from "@/components/home/BodyDashboard";
import { CareFinder } from "@/components/home/CareFinder";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { OnlineOrHospital } from "@/components/home/OnlineOrHospital";
import { Services } from "@/components/home/Services";
import { PageShell } from "@/components/PageShell";

/** In the order a patient asks: who do I see, how does it work, who are they, is it right for me, what else helps. */
export default function Home() {
  return (
    <PageShell bookBar>
      <Hero />
      <CareFinder />
      <HowItWorks />
      <Doctors />
      <OnlineOrHospital />
      <BodyDashboard />
      <Services />
      <Faq />
      <BlogPreview />
      <FinalCta />
    </PageShell>
  );
}
