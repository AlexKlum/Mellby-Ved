import { useEffect, useState } from 'react';
import AboutSection from './components/site/AboutSection';
import BenefitsSection from './components/site/BenefitsSection';
import ContactSection from './components/site/ContactSection';
import EnvironmentSection from './components/site/EnvironmentSection';
import FooterSection from './components/site/FooterSection';
import GallerySection from './components/site/GallerySection';
import HeroSection from './components/site/HeroSection';
import LogoBar from './components/site/LogoBar';
import Navbar from './components/site/Navbar';
import PricingSection from './components/site/PricingSection';
import TreeFellingSection from './components/site/TreeFellingSection';
import WoodFactsSection from './components/site/WoodFactsSection';
import { heroImages } from './content/siteContent';

export default function App() {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-green selection:text-contrast-white">
      <Navbar />
      <LogoBar />
      <main>
        {/* The page is built as a single-page landing experience with separate sections. */}
        <HeroSection currentHeroImage={currentHeroImage} onSelectImage={setCurrentHeroImage} />
        <AboutSection />
        <BenefitsSection />
        <PricingSection />
        <TreeFellingSection />
        <WoodFactsSection />
        <GallerySection />
        <EnvironmentSection />
        <ContactSection />
        <FooterSection />
      </main>
    </div>
  );
}


