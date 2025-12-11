import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
//import { CategoryShowcase } from "@/components/landing/CategoryShowcase";
import { SocialProof } from "@/components/landing/SocialProof";
import { GuaranteeSection } from "@/components/landing/GuaranteeSection";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { SectionSeparator } from "@/components/landing/SectionSeparator";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Vibez Connect CTA Section */}
      <section className="py-16 bg-gradient-to-br from-orange-500 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Vibez Connect Kenya
              </h2>
              <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
            </div>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Experience unforgettable events, speed dating, movie nights, and adventure escapes curated for modern Kenya!
            </p>

            <Link to="/vibez/mtaaloop">
              <button className="bg-white text-purple-600 px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:bg-yellow-300">
                Connect with Neighbors →
              </button>
            </Link>
          </div>
        </div>
      </section>
      
      <ProblemSection />
      <HowItWorksSection />
      {/*<CategoryShowcase />*/}
      <SocialProof />
      <GuaranteeSection />
      <FinalCTA />
      <Footer />
      
      {/*<LiveActivityFeed />*/}
    </div>
  );
};

export default Index;
