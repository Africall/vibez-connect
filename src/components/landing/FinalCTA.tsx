import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const FinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary-hover to-primary">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8 text-primary-foreground">
          <h2 className="text-4xl md:text-6xl font-extrabold">
            Join Your Apartment's Digital Community
          </h2>

          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Sign up now and get access to your building's exclusive marketplace. 
            Free to join, instant access.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              onClick={() => navigate('/auth/signup')}
              className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 transition-all duration-300 shadow-xl"
            >
              Create Account
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/auth/login')}
              className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white/10 transition-all duration-300"
            >
              Sign In
            </Button>
          </div>

          <p className="text-sm opacity-75 mt-8">
            Questions? Email us at <a href="mailto:hello@mtaalopp.com" className="underline">hello@mtaalopp.com</a>
          </p>
        </div>
      </div>
    </section>
  );
};
