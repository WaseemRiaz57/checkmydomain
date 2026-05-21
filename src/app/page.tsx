import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Steps />
      <FAQ />
      <CTA />
    </>
  );
}
