import { useEffect } from "react";
import { SeoHead } from "@/components/SeoHead";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ParticleField from "@/components/ParticleField";

const Index = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-background relative">
      <SeoHead />
      <ParticleField />
      <main id="main-content" className="editorial-theme relative z-10">
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <IndustriesSection />
        <TestimonialsSection />
        <AboutSection />
        <ProcessSection />
        <BlogSection />
        <FAQSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
