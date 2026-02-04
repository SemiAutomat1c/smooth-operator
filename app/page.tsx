import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { CustomSolutions } from "@/components/sections/CustomSolutions";
import { Partners } from "@/components/sections/Partners";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main>
        <Hero />
        <WhyUs />
        <Portfolio />
        <Services />
        <CustomSolutions />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
