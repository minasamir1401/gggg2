import React from "react";
import { LenisProvider } from "./context/LenisContext";
import { GetInTouchModalProvider } from "./context/GetInTouchContext";
import SEO from "./components/seo/SEO";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import PortfolioSection from "./components/sections/PortfolioSection";
import WhyWorkWithMe from "./components/sections/WhyWorkWithMe";
import ServicesSection from "./components/sections/ServicesSection";
import AwardsSection from "./components/sections/AwardsSection";
import ClientBlurSection from "./components/sections/ClientBlurSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import FAQSection from "./components/sections/FAQSection";
import FooterSection from "./components/sections/FooterSection";
import GetInTouchModal from "./components/sections/GetInTouchModal";

export default function App() {
  return (
    <LenisProvider>
      <GetInTouchModalProvider>
        <div className="elenavoss-body bg-[#050505] text-white min-h-screen">
          <SEO
            title="Mina Samir | Creative Full-Stack Engineer & Automation Architect"
            description="Full-Stack Developer & Web Scraping Specialist crafting high-motion React/Next.js products, resilient backends, and automated data engines."
          />
          <Header />
          <main>
            <Hero />
            <PortfolioSection />
            <WhyWorkWithMe />
            <ServicesSection />
            <AwardsSection />
            <ClientBlurSection />
            <TestimonialsSection />
            <FAQSection />
          </main>
          <FooterSection />
          <GetInTouchModal />
        </div>
      </GetInTouchModalProvider>
    </LenisProvider>
  );
}
