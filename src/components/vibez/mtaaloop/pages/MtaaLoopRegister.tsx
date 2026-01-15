import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MtaaLoopHeader from '../MtaaLoopHeader';
import MtaaLoopFooter from '../MtaaLoopFooter';
import RegistrationSteps from '../RegistrationSteps';

const MtaaLoopRegister = () => {
  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader showBackArrow={true} />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Back Link */}
          <Link 
            to="/vibez/mtaaloop"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to MtaaLoop
          </Link>

          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Join{' '}
              <span className="bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal bg-clip-text text-transparent">
                MtaaLoop
              </span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Create your profile and start connecting with verified neighbors in your estate
            </p>
          </div>

          {/* Registration Form */}
          <RegistrationSteps />
        </div>
      </main>

      <MtaaLoopFooter />
    </div>
  );
};

export default MtaaLoopRegister;
