import React from 'react';
import { Link } from 'react-router-dom';
import { Home, MessageSquare, Video, Heart, Shield, Mail, Phone } from 'lucide-react';

const MtaaLoopFooter = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal bg-clip-text text-transparent">
                🏘️ MtaaLoop
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Connecting neighbors, building communities. Meet the people who live next door.
            </p>
            <div className="flex gap-4">
              <a 
                href="mailto:mtaaloop@vibezconnect.com" 
                className="w-10 h-10 rounded-full bg-mtaaloop-coral/10 flex items-center justify-center text-mtaaloop-coral hover:bg-mtaaloop-coral/20 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href="tel:+254791173864" 
                className="w-10 h-10 rounded-full bg-mtaaloop-teal/10 flex items-center justify-center text-mtaaloop-teal hover:bg-mtaaloop-teal/20 transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Features</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/vibez/mtaaloop/dashboard" className="text-muted-foreground hover:text-mtaaloop-coral transition-colors flex items-center gap-2 text-sm">
                  <Home className="w-4 h-4" />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/vibez/mtaaloop/chat" className="text-muted-foreground hover:text-mtaaloop-coral transition-colors flex items-center gap-2 text-sm">
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground flex items-center gap-2 text-sm">
                  <Video className="w-4 h-4" />
                  Video Chat
                </span>
              </li>
              <li>
                <span className="text-muted-foreground flex items-center gap-2 text-sm">
                  <Heart className="w-4 h-4" />
                  Match with Neighbors
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/vibez/mtaaloop" className="text-muted-foreground hover:text-mtaaloop-coral transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/vibez/mtaaloop/register" className="text-muted-foreground hover:text-mtaaloop-coral transition-colors text-sm">
                  Get Started
                </Link>
              </li>
              <li>
                <Link to="/vibez/mtaaloop/login" className="text-muted-foreground hover:text-mtaaloop-coral transition-colors text-sm">
                  Log In
                </Link>
              </li>
              <li>
                <Link to="/vibez" className="text-muted-foreground hover:text-mtaaloop-coral transition-colors text-sm">
                  Back to Vibez Connect
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Trust & Safety</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Shield className="w-4 h-4 text-mtaaloop-teal" />
                Verified Neighbors Only
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Shield className="w-4 h-4 text-mtaaloop-teal" />
                24/7 Moderation
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Shield className="w-4 h-4 text-mtaaloop-teal" />
                Location Privacy
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Shield className="w-4 h-4 text-mtaaloop-teal" />
                Report System
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © {new Date().getFullYear()} MtaaLoop. A product of Vibez Connect | Powered by AfriCall Solutions
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-muted-foreground hover:text-mtaaloop-coral text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-mtaaloop-coral text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-mtaaloop-coral text-sm transition-colors">
                Community Guidelines
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MtaaLoopFooter;
