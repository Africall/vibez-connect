import React from 'react';
import MtaaLoopHeader from '../MtaaLoopHeader';
import MtaaLoopFooter from '../MtaaLoopFooter';
import HeroSection from '../HeroSection';
import TrustBadges from '../TrustBadges';
import StatsBar from '../StatsBar';
import HowItWorks from '../HowItWorks';
import AppPreview from '../AppPreview';
import EstatesCovered from '../EstatesCovered';
import Testimonials from '../Testimonials';
import FAQ from '../FAQ';
import CTASection from '../CTASection';

const MtaaLoopLanding = () => {
  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader showBackArrow={true} />
      
      {/* Main Content with padding for fixed header */}
      <main className="pt-16">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Trust Badges */}
        <TrustBadges />
        
        {/* Stats Bar */}
        <StatsBar />
        
        {/* How It Works */}
        <HowItWorks />
        
        {/* App Preview */}
        <AppPreview />
        
        {/* Estates Covered */}
        <EstatesCovered />
        
        {/* Testimonials */}
        <Testimonials />
        
        {/* FAQ */}
        <FAQ />
        
        {/* Call to Action */}
        <CTASection />
      </main>
      
      <MtaaLoopFooter />
    </div>
  );
};

export default MtaaLoopLanding;
