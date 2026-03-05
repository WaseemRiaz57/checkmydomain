import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
//import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Steps />
      {/* <Pricing /> */}
      <FAQ />
      <CTA />
    </main>
  );
}
