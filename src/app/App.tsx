import { NavigationBar } from "./components/NavigationBar";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { VehiclesSection } from "./components/VehiclesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FAQSection } from "./components/FAQSection";
import { QuoteFormSection } from "./components/QuoteFormSection";
import { CTABanner } from "./components/CTABanner";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
// @ts-ignore: side-effect import of CSS without module declaration
import "../styles/animations.css";

export default function App() {
  const scrollToForm = () => {
    const formSection = document.getElementById("quote-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen relative">
      <ScrollProgress />
      <NavigationBar onGetQuoteClick={scrollToForm} />
      <HeroSection />
      <QuoteFormSection />
      <StatsSection />
      <HowItWorksSection />
      <BenefitsSection />
      <VehiclesSection />
      <TestimonialsSection />
      <FAQSection />
      <CTABanner onGetQuoteClick={scrollToForm} />
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}