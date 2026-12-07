import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/logo-design/HeroSection";
import ServicesSection from "../components/logo-design/ServicesSection";
import AboutLogoSection from "../components/logo-design/AboutLogoSection";
import WhyChooseUsSection from "../components/logo-design/WhyChooseUsSection";
import ProcessSection from "../components/logo-design/ProcessSection";
import FeaturesSection from "../components/logo-design/FeaturesSection";
import CaseStudiesSection from "../components/logo-design/CaseStudiesSection";
import SolutionsGridSection from "../components/logo-design/SolutionsGridSection";
import EndorsementsSection from "../components/logo-design/EndorsementsSection";

export default function LogoDesignPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <AboutLogoSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <FeaturesSection />
        <CaseStudiesSection />
        <SolutionsGridSection />
        <EndorsementsSection />
      </main>

      <Footer />
    </div>
  );
}