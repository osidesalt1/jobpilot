import { Hero } from "@/components/homepage/Hero";
import { HowItWorks } from "@/components/homepage/HowItWorks";
import { Features } from "@/components/homepage/Features";
import { TestimonialSection } from "@/components/homepage/TestimonialSection";
import { BottomCTA } from "@/components/homepage/BottomCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <Features />
      <TestimonialSection />
      <BottomCTA />
    </main>
  );
}
