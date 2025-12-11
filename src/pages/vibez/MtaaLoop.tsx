import React from 'react';
import { Link } from 'react-router-dom';
import MtaaLoopHeader from '../../components/vibez/mtaaloop/MtaaLoopHeader';
import Footer from '../../components/vibez/Footer';
import { Video, Shield, Users, MapPin, Heart, Sparkles, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatsBar from '../../components/vibez/mtaaloop/StatsBar';
import TrustBadges from '../../components/vibez/mtaaloop/TrustBadges';
import HowItWorks from '../../components/vibez/mtaaloop/HowItWorks';
import AppPreview from '../../components/vibez/mtaaloop/AppPreview';
import FAQ from '../../components/vibez/mtaaloop/FAQ';
import Testimonials from '../../components/vibez/mtaaloop/Testimonials';
import EstatesCovered from '../../components/vibez/mtaaloop/EstatesCovered';

const MtaaLoop = () => {
  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-mtaaloop-coral via-mtaaloop-teal to-mtaaloop-coral relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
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
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Link to="/vibez/mtaaloop/register">
                <Button size="lg" className="bg-white text-mtaaloop-coral hover:bg-white/90 text-lg px-8 py-6 rounded-full font-bold shadow-xl hover:scale-105 transition-transform">
                  Get Started - It's Free
                </Button>
              </Link>
              <Button 
                size="lg" 
                className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 text-lg px-8 py-6 rounded-full font-bold border border-white/30"
              >
                <Play className="w-5 h-5 mr-2 fill-white" />
                Watch Demo
              </Button>
            </div>
            
            {/* Login link for returning users */}
            <p className="text-white/80">
              Already have an account?{' '}
            <Link to="/vibez/mtaaloop/login" className="text-white font-semibold underline hover:text-yellow-300 transition-colors">
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <StatsBar />

      {/* Trust Badges */}
      <TrustBadges />

      {/* How It Works */}
      <HowItWorks />

      {/* App Preview */}
      <AppPreview />

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">Powerful Features</h2>
          <p className="text-xl text-muted-foreground text-center mb-12">Everything you need to build your neighborhood community</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-mtaaloop-coral/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-mtaaloop-coral" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Hyperlocal Matching</h3>
              <p className="text-muted-foreground leading-relaxed">
                Only connect with verified neighbors in your estate or within 2km radius. No strangers from across town.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-mtaaloop-teal/10 rounded-full flex items-center justify-center mb-6">
                <Video className="w-8 h-8 text-mtaaloop-teal" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Random Video Chats</h3>
              <p className="text-muted-foreground leading-relaxed">
                10-minute video or text chats with neighbors who share your interests. Skip or connect - your choice!
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-mtaaloop-online/10 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-mtaaloop-online" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Safety First</h3>
              <p className="text-muted-foreground leading-relaxed">
                Location verification, instant report button, and three-strike moderation system keep the community safe.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-mtaaloop-notification/10 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-mtaaloop-notification" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Interest-Based Rooms</h3>
              <p className="text-muted-foreground leading-relaxed">
                Join group video rooms: Sports Talk, Parents Corner, Business Network, and more. Max 8 people.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-16 h-16 bg-mtaaloop-coral/10 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-mtaaloop-coral" />
              </div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">Events Integration</h3>
              <p className="text-muted-foreground leading-relaxed">
                See who's attending local events. Meet attendees before the event. Make plans together!
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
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

      {/* Testimonials */}
      <Testimonials />

      {/* Use Cases */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Perfect For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">New Residents</h3>
              <p className="text-muted-foreground">Just moved in? Meet your neighbors instantly without awkward hallway encounters.</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-4xl mb-4">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Parents</h3>
              <p className="text-muted-foreground">Find other parents in your estate. Arrange playdates and share parenting tips.</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Remote Workers</h3>
              <p className="text-muted-foreground">Connect with professionals working from home. Build your local network.</p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-card-foreground mb-2">Event Organizers</h3>
              <p className="text-muted-foreground">Promote estate events and meet attendees before the big day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Estates Covered */}
      <EstatesCovered />

      {/* FAQ */}
      <FAQ />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Neighbors Are Waiting
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join MtaaLoop Connect today. Free forever for residents.
            </p>

            <Link to="/vibez/mtaaloop/register">
              <Button size="lg" className="bg-white text-mtaaloop-coral hover:bg-white/90 text-xl px-12 py-7 rounded-full font-bold shadow-xl hover:scale-105 transition-transform">
                Create Your Profile
              </Button>
            </Link>
            <p className="text-white/80 mt-6">
              Currently available in Nairobi estates • More cities coming soon
            </p>
            <p className="text-white/70 mt-4">
              Already a member?{' '}
              <Link to="/vibez/mtaaloop/login" className="text-white font-semibold underline hover:text-yellow-300 transition-colors">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MtaaLoop;
