import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Stats } from "@/components/landing/stats";
import { CTA } from "@/components/landing/cta";
import { Testimonials } from "@/components/landing/testimonials";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Features />
      <Stats />
      <Testimonials />
      <CTA />
    </div>
  );
}
