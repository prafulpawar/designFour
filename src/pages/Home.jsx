import HeroSection from '../components/home/HeroSection';
import WaveSeparator from '../components/home/WaveSeparator';
import ProblemSection from '../components/home/ProblemSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import AudienceSection from '../components/home/AudienceSection';
import PricingSection from '../components/home/PricingSection';
import CtaSection from '../components/home/CtaSection';
import FAQ from './FAQ';
import Footer from '../components/home/Footer';
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full overflow-hidden">
      
      {/* 1. Interactive Blob Hero */}
      <HeroSection />

      {/* 2. Fluid SVG Divider */}
      <WaveSeparator />

      {/* 3. Problem Statement & "The River Flow" Solution */}
      <div className="max-w-6xl mx-auto px-6 py-20 w-full flex flex-col">
        <ProblemSection />
        <HowItWorksSection />
      </div>

      {/* 4. Target Audience Orbs */}
      <AudienceSection />

      {/* 5. Memberships / Pricing Map */}
      <PricingSection />

      {/* 6. Final Waitlist Call to Action */}
      <CtaSection />

      <FAQ />

      {/* 7. Footer with Socials & Legal Links */}
      <Footer />

    </div>
  );
}