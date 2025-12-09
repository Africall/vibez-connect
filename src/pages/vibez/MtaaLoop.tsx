import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Video, Shield, Users, MapPin, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MtaaLoop = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-mtaaloop-coral via-mtaaloop-teal to-mtaaloop-coral">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span className="text-white font-semibold">✨ Now in Beta</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Meet Your Neighbors<br />
              <span className="text-yellow-300">Before You Meet Them</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Random video chats with verified neighbors in your estate.<br />
              Build real community connections, discover local events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/mtaaloop/register">
                <Button size="lg" className="bg-white text-mtaaloop-coral hover:bg-white/90 text-lg px-8 py-6 rounded-full font-bold shadow-xl animate-pulse-slow">
                  Get Started - It's Free
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-mtaaloop-coral text-lg px-8 py-6 rounded-full font-bold"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">How MtaaLoop Connect Works</h2>
          <p className="text-xl text-muted-foreground text-center mb-12">Simple, safe, and designed for your neighborhood</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-mtaaloop-coral/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-mtaaloop-coral" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Hyperlocal Matching</h3>
              <p className="text-muted-foreground leading-relaxed">
                Only connect with verified neighbors in your estate or within 2km radius. No strangers from across town.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-mtaaloop-teal/10 rounded-full flex items-center justify-center mb-6">
                <Video className="w-8 h-8 text-mtaaloop-teal" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Random Video Chats</h3>
              <p className="text-muted-foreground leading-relaxed">
                10-minute video or text chats with neighbors who share your interests. Skip or connect - your choice!
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-mtaaloop-online/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-mtaaloop-online" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Safety First</h3>
              <p className="text-muted-foreground leading-relaxed">
                Location verification, instant report button, and three-strike moderation system keep the community safe.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-mtaaloop-notification/10 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-mtaaloop-notification" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Interest-Based Rooms</h3>
              <p className="text-muted-foreground leading-relaxed">
                Join group video rooms: Sports Talk, Parents Corner, Business Network, and more. Max 8 people.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-mtaaloop-coral/10 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-mtaaloop-coral" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Events Integration</h3>
              <p className="text-muted-foreground leading-relaxed">
                See who's attending local events. Meet attendees before the event. Make plans together!
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-mtaaloop-teal/10 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-mtaaloop-teal" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Build Connections</h3>
              <p className="text-muted-foreground leading-relaxed">
                Send friend requests after great chats. Create your neighbor network. Real community, real friendships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Perfect For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">New Residents</h3>
              <p className="text-muted-foreground">Just moved in? Meet your neighbors instantly without awkward hallway encounters.</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-4xl mb-4">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Parents</h3>
              <p className="text-muted-foreground">Find other parents in your estate. Arrange playdates and share parenting tips.</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Remote Workers</h3>
              <p className="text-muted-foreground">Connect with professionals working from home. Build your local network.</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Event Organizers</h3>
              <p className="text-muted-foreground">Promote estate events and meet attendees before the big day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Neighbors Are Waiting
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join MtaaLoop Connect today. Free forever for residents.
            </p>
            <Link to="/mtaaloop/register">
              <Button size="lg" className="bg-white text-mtaaloop-coral hover:bg-white/90 text-xl px-12 py-7 rounded-full font-bold shadow-xl">
                Create Your Profile
              </Button>
            </Link>
            <p className="text-white/80 mt-6">
              Currently available in Nairobi estates • More cities coming soon
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MtaaLoop;