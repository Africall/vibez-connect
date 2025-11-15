import { Button } from "@/components/ui/button";
import { Building2, LogIn, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { FloatingIcons } from "./FloatingIcons";
import { DarkModeToggle } from "@/components/DarkModeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-red-50 via-background to-red-50">
      <FloatingIcons />

      {/* Top Navigation */}
      <nav className="absolute top-0 w-full py-4 px-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">Mtaalopp</span>
        </div>
        <div className="flex gap-3 items-center">
          <DarkModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1">
                For Partners <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-background border shadow-lg z-50">
              <DropdownMenuItem onClick={() => navigate('/auth/vendor-signup')}>
                 Join as Vendor
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/auth/estate-signup')}>
                 Register Estate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/auth/rider-signup')}>
                 Become a Rider
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" onClick={() => navigate('/auth/login')}>
            Log In
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white" onClick={() => navigate('/auth/signup')}>
            Get Started
          </Button>
        </div>
      </nav>

      <div className="container px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span> Live in Royal Suburbs by Tsavo</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            <span className="block">Your Apartment Building.</span>
            <span className="block mt-2 bg-gradient-to-r from-primary to-red-600 bg-clip-text text-transparent">Your Marketplace.</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Every apartment complex gets its own Mtaalopp. Shop from vendors inside your building
            and nearby businesses that serve your community. Delivered in 5-15 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              onClick={() => navigate('/auth/signup')}
              className="group text-lg px-8 py-6 bg-primary hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-glow"
            >
              Create Account - It's Free
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/auth/login')}
              className="text-lg px-8 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <LogIn className="mr-2 h-5 w-5" />
              Already Have Account?
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold">5-15min</div>
              <div className="text-sm font-medium">Delivery Time</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold">2,000+</div>
              <div className="text-sm font-medium">Apartment Units</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold">40+</div>
              <div className="text-sm font-medium">Vendors</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
