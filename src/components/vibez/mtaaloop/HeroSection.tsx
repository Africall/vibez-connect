import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Users, Shield, Sparkles, ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-mtaaloop-coral/5 to-mtaaloop-teal/5">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-mtaaloop-coral/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-mtaaloop-teal/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-mtaaloop-coral/10 to-mtaaloop-teal/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-mtaaloop-coral/10 text-mtaaloop-coral px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Now Live in Nairobi
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Meet Your{' '}
              <span className="bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal bg-clip-text text-transparent">
                Neighbors
              </span>
              <br />
              Build Real{' '}
              <span className="bg-gradient-to-r from-mtaaloop-teal to-mtaaloop-coral bg-clip-text text-transparent">
                Connections
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
              MtaaLoop connects you with verified neighbors in your estate through video chat. 
              Discover who lives next door and build meaningful friendships.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/vibez/mtaaloop/register">
                <Button 
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white hover:opacity-90 px-8 py-6 text-lg font-semibold group"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-mtaaloop-teal/30 hover:border-mtaaloop-teal px-8 py-6 text-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 mt-10 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-mtaaloop-teal" />
                Verified Neighbors
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-mtaaloop-teal" />
                50+ Active Users
              </div>
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-mtaaloop-teal" />
                HD Video Chat
              </div>
            </div>
          </div>

          {/* Phone Mockup / Visual */}
          <div className="relative flex justify-center">
            <div className="relative">
              {/* Floating Cards */}
              <div className="absolute -top-4 -left-8 md:-left-16 bg-card border border-border rounded-xl p-4 shadow-lg animate-float z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal flex items-center justify-center text-white font-bold">
                    SM
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">Sarah M.</div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-mtaaloop-online animate-pulse" />
                      <span className="text-xs text-mtaaloop-online">Online now</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-8 md:-right-16 bg-card border border-border rounded-xl p-4 shadow-lg animate-float-delayed z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mtaaloop-teal to-blue-500 flex items-center justify-center text-white font-bold">
                    JK
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">James K.</div>
                    <div className="text-xs text-muted-foreground">Kilimani Estate</div>
                  </div>
                </div>
              </div>

              {/* Main Phone Frame */}
              <div className="w-[280px] md:w-[320px] h-[560px] md:h-[620px] bg-card rounded-[3rem] border-4 border-foreground/20 shadow-2xl overflow-hidden relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/20 rounded-b-2xl z-10" />
                
                {/* Screen Content */}
                <div className="h-full bg-gradient-to-br from-mtaaloop-coral/5 to-mtaaloop-teal/5 pt-10 px-4 pb-4">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-lg font-bold text-foreground">🏘️ MtaaLoop</div>
                      <div className="text-xs text-muted-foreground">Kilimani Estate</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-mtaaloop-coral/10 flex items-center justify-center">
                      <span className="text-xs">🔔</span>
                    </div>
                  </div>
                  
                  {/* Neighbor Grid Preview */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { name: 'Sarah M.', online: true },
                      { name: 'James K.', online: false },
                      { name: 'Grace W.', online: true },
                      { name: 'Peter N.', online: true }
                    ].map((neighbor, i) => (
                      <div key={i} className="bg-card border border-border rounded-xl p-3 text-center">
                        <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-br from-mtaaloop-coral/30 to-mtaaloop-teal/30 mb-2" />
                        <div className="text-xs font-medium text-foreground">{neighbor.name}</div>
                        <div className="flex items-center justify-center gap-1">
                          <div className={`w-1.5 h-1.5 rounded-full ${neighbor.online ? 'bg-mtaaloop-online' : 'bg-yellow-500'}`} />
                          <span className="text-[10px] text-muted-foreground">{neighbor.online ? 'Online' : 'Away'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <div className="bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal rounded-xl p-4 text-white text-center mb-4">
                    <Video className="w-6 h-6 mx-auto mb-1" />
                    <div className="font-semibold text-sm">Start Random Chat</div>
                    <div className="text-xs text-white/80">3 neighbors available</div>
                  </div>

                  {/* Chat Preview */}
                  <div className="bg-card border border-border rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-mtaaloop-teal/30" />
                      <span className="text-xs font-medium text-foreground">Recent Chat</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Hey neighbor! Want to grab coffee sometime?</div>
                  </div>
                </div>
              </div>

              {/* Glow Effects */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-mtaaloop-coral/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-mtaaloop-teal/30 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
