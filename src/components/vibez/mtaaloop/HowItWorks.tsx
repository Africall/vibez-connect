import React from 'react';
import { UserPlus, Shuffle, MessageCircle } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Your Profile',
    description: 'Sign up with your estate details, add your interests, and upload a photo. Takes less than 2 minutes.'
  },
  {
    icon: Shuffle,
    step: '02',
    title: 'Get Matched',
    description: 'Our algorithm connects you with verified neighbors who share your interests and live nearby.'
  },
  {
    icon: MessageCircle,
    step: '03',
    title: 'Start Connecting',
    description: 'Video chat, text, or join group rooms. Build real friendships with people in your community.'
  }
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">Three simple steps to meet your neighbors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal" />
              )}
              
              <div className="bg-card border border-border rounded-2xl p-8 text-center relative hover:shadow-lg transition-shadow">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white text-sm font-bold px-4 py-1 rounded-full">
                  Step {step.step}
                </div>
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-mtaaloop-coral/10 to-mtaaloop-teal/10 rounded-full flex items-center justify-center mb-6 mt-4">
                  <step.icon className="w-10 h-10 text-mtaaloop-coral" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
