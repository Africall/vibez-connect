import React from 'react';
import { Video, MessageCircle, Users, MapPin, Heart, Bell } from 'lucide-react';

const AppPreview = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-muted/50 to-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              See What Awaits You
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              A beautiful, intuitive interface designed to help you connect with your community effortlessly.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-mtaaloop-coral/10 flex items-center justify-center">
                  <Video className="w-5 h-5 text-mtaaloop-coral" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">HD Video Calls</div>
                  <div className="text-sm text-muted-foreground">Crystal clear face-to-face conversations</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-mtaaloop-teal/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-mtaaloop-teal" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Neighbor Grid</div>
                  <div className="text-sm text-muted-foreground">See who's online in your estate</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-mtaaloop-online/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-mtaaloop-online" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Instant Chat</div>
                  <div className="text-sm text-muted-foreground">Text when video isn't convenient</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Phone Mockup */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-[280px] md:w-[320px] h-[580px] md:h-[640px] bg-card rounded-[3rem] border-4 border-foreground/20 shadow-2xl overflow-hidden relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/20 rounded-b-2xl z-10" />
                
                {/* Screen Content */}
                <div className="h-full bg-gradient-to-br from-mtaaloop-coral/5 to-mtaaloop-teal/5 p-4 pt-10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-lg font-bold text-foreground">MtaaLoop</div>
                      <div className="text-xs text-muted-foreground">Kilimani Estate</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-mtaaloop-coral/10 flex items-center justify-center">
                        <Bell className="w-4 h-4 text-mtaaloop-coral" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Neighbor Cards */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[
                      { name: 'Sarah M.', status: 'Online', color: 'bg-mtaaloop-online' },
                      { name: 'James K.', status: 'Away', color: 'bg-yellow-500' },
                      { name: 'Grace W.', status: 'Online', color: 'bg-mtaaloop-online' },
                      { name: 'Peter N.', status: 'Online', color: 'bg-mtaaloop-online' }
                    ].map((neighbor, i) => (
                      <div key={i} className="bg-card border border-border rounded-xl p-3">
                        <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-mtaaloop-coral/30 to-mtaaloop-teal/30 mb-2" />
                        <div className="text-center">
                          <div className="text-sm font-medium text-foreground">{neighbor.name}</div>
                          <div className="flex items-center justify-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${neighbor.color}`} />
                            <span className="text-xs text-muted-foreground">{neighbor.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal rounded-xl p-4 text-white text-center">
                    <Video className="w-8 h-8 mx-auto mb-2" />
                    <div className="font-semibold">Start Random Chat</div>
                    <div className="text-xs text-white/80">3 neighbors available</div>
                  </div>
                  
                  {/* Bottom Nav */}
                  <div className="absolute bottom-4 left-4 right-4 bg-card border border-border rounded-2xl p-3 flex justify-around">
                    <MapPin className="w-5 h-5 text-mtaaloop-coral" />
                    <Users className="w-5 h-5 text-muted-foreground" />
                    <Video className="w-5 h-5 text-muted-foreground" />
                    <Heart className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-mtaaloop-coral/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-mtaaloop-teal/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;
