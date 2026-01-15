import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Meet Your Neighbors?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join hundreds of Nairobi residents who are already connecting with their neighbors. 
            It's free, safe, and takes less than 2 minutes to get started.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/vibez/mtaaloop/register">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-white text-mtaaloop-coral hover:bg-white/90 px-8 py-6 text-lg font-semibold group"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/vibez/mtaaloop/login">
              <Button 
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold"
              >
                I Already Have an Account
              </Button>
            </Link>
          </div>

          <p className="text-white/70 text-sm mt-6">
            🔒 No credit card required • 100% Free • Verified neighbors only
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
