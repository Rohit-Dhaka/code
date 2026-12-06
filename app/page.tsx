
import HeroSection from "../src/components/home/HeroSection";
import BrandMarquee from "../src/components/home/BrandMarquee";
import AboutSection from "../src/components/home/AboutSection";
import ServicesSection from "../src/components/home/ServicesSection";
import SolutionsSection from "../src/components/home/SolutionsSection";
import WhyChooseUs from "../src/components/home/WhyChooseUs";
import TechnologiesSection from "../src/components/home/TechnologiesSection";
import PortfolioSection from "../src/components/home/PortfolioSection";
import ProcessSection from "../src/components/home/ProcessSection";
import TestimonialsSection from "../src/components/home/TestimonialsSection";
import ContactSection from "../src/components/home/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandMarquee />
      <AboutSection />
      <ServicesSection />
      <SolutionsSection />
      <WhyChooseUs />
      <TechnologiesSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
