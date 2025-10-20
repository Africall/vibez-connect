import { Button } from "@/components/ui/button";
import { MapPin, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { FloatingIcons } from "./FloatingIcons";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <FloatingIcons />
      
      <div className="container px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
            <div className="w-2 h-2 rounded-full bg-live animate-pulse" />
            <span>1,247 orders delivered today in Nairobi</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="block text-gradient">Your Entire Neighborhood</span>
            <span className="block mt-2">In One App</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Everything You Need. 5-15 Minutes.
            <br />
            <span className="font-semibold text-foreground">It's Not Magic. It's MtaaLoop.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="group text-lg px-8 py-6 bg-primary hover:bg-primary-hover transition-all duration-300 shadow-lg hover:shadow-glow"
            >
              <MapPin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Enter Your Location
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              onClick={onGetStarted}
              className="text-lg px-8 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Rocket className="mr-2 h-5 w-5" />
              Get Started
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-primary">5-15</div>
              <div className="text-sm text-muted-foreground">Minutes Delivery</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Active Vendors</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-primary">30+</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
