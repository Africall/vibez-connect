import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MtaaLoopHeader from '../../components/vibez/mtaaloop/MtaaLoopHeader';
import { ArrowLeft } from 'lucide-react';
import RegistrationSteps from '../../components/vibez/mtaaloop/RegistrationSteps';

const MtaaLoopRegister = () => {
  const navigate = useNavigate();

  const handleRegistrationComplete = () => {
    // TODO: Save user data and authenticate
    navigate('/vibez/mtaaloop/dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader showBackArrow={false} />
      
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4">

          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Join Your Neighborhood
              </h1>
              <p className="text-xl text-muted-foreground">
                Create your profile to start connecting with neighbors
              </p>
            </div>

            <RegistrationSteps onComplete={handleRegistrationComplete} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MtaaLoopRegister;
