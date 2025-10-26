import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { PrivacySection } from "@/components/privacy-section";
import { PreferenceSelector } from "@/components/preference-selector";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <PrivacySection />
        <PreferenceSelector />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
