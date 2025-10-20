import { useState } from "react";
import { Link } from "react-router-dom";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { CategoryShowcase } from "@/components/landing/CategoryShowcase";
import { SocialProof } from "@/components/landing/SocialProof";
import { GuaranteeSection } from "@/components/landing/GuaranteeSection";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { LocationModal } from "@/components/LocationModal";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [showLocationModal, setShowLocationModal] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onGetStarted={() => setShowLocationModal(true)} />
      <ProblemSection />
      <HowItWorksSection />
      <CategoryShowcase />
      <SocialProof />
      <GuaranteeSection />
      <FinalCTA onGetStarted={() => setShowLocationModal(true)} />
      <Footer />
      
      <LiveActivityFeed />
      <LocationModal open={showLocationModal} onOpenChange={setShowLocationModal} />
    </div>
  );
};

export default Index;
