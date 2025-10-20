import { Button } from "@/components/ui/button";
import { MapPin, ArrowDown } from "lucide-react";

interface FinalCTAProps {
  onGetStarted: () => void;
}

export const FinalCTA = ({ onGetStarted }: FinalCTAProps) => {
  return (
    <section className="py-32 bg-gradient-to-br from-primary via-primary-hover to-accent relative overflow-hidden">
      {/* Animated particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8 text-white">
          <h2 className="text-5xl md:text-6xl font-extrabold">
            Ready to Join the Future?
          </h2>
          
          <p className="text-xl md:text-2xl opacity-90">
            Your neighborhood is waiting.
          </p>

          <Button 
            size="lg"
            onClick={onGetStarted}
            className="group bg-white text-primary hover:bg-white/90 text-xl px-12 py-8 animate-pulse-glow"
          >
            <MapPin className="mr-2 h-6 w-6 group-hover:scale-110 transition-transform" />
            Enter Your Location
          </Button>

          <div className="pt-8 flex flex-col items-center gap-2 opacity-70">
            <ArrowDown className="w-6 h-6 animate-bounce" />
            <span className="text-sm">Or scroll to learn more</span>
          </div>
        </div>
      </div>
    </section>
  );
};
