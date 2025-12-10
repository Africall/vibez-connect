import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Home, MessageSquare, User, Bell, LogOut, ArrowLeft, Shield } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const MtaaLoopHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    // Check auth state
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
      if (session) {
        fetchUserName(session.user.id);
        checkAdminStatus(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session);
      if (session) {
        fetchUserName(session.user.id);
        checkAdminStatus(session.user.id);
      } else {
        setUserName(null);
        setIsAdmin(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminStatus = async (userId: string) => {
    const { data } = await supabase.rpc('has_role' as any, { _user_id: userId, _role: 'admin' });
    setIsAdmin(data === true);
  };

  const fetchUserName = async (userId: string) => {
    const { data } = await supabase
      .from('mtaaloop_profiles')
      .select('name')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (data) {
      setUserName(data.name.split(' ')[0]);
    }
  };

  const handleSignOut = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('mtaaloop_profiles')
        .update({ is_online: false, last_seen_at: new Date().toISOString() })
        .eq('user_id', user.id);
    }
    
    const { error } = await supabase.auth.signOut();
    if (!error) {
      toast.success('Signed out successfully');
      navigate('/mtaaloop');
    }
  };

  return (
    <header className="bg-card border-b border-border fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left side - Back to Vibez Connect */}
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className="flex items-center text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Vibez Connect</span>
            </Link>
            
            {/* Logo */}
            <Link to="/mtaaloop" className="flex items-center gap-2">
              <span className="text-xl font-bold bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal bg-clip-text text-transparent">
                🏘️ MtaaLoop
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {isLoggedIn ? (
              <>
                <Link 
                  to="/mtaaloop/dashboard" 
                  className={`flex items-center gap-1 font-medium transition-colors ${
                    isActive('/mtaaloop/dashboard') 
                      ? 'text-mtaaloop-coral' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link 
                  to="/mtaaloop/chat" 
                  className={`flex items-center gap-1 font-medium transition-colors ${
                    isActive('/mtaaloop/chat') 
                      ? 'text-mtaaloop-coral' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </Link>
                <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-mtaaloop-notification rounded-full"></span>
                </button>
                <Link 
                  to="/mtaaloop/profile"
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <User className="w-5 h-5" />
                </Link>
                {isAdmin && (
                  <Link 
                    to="/mtaaloop/admin"
                    className={`flex items-center gap-1 font-medium transition-colors ${
                      isActive('/mtaaloop/admin') 
                        ? 'text-mtaaloop-coral' 
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    Admin
                  </Link>
                )}
                <button 
                  onClick={handleSignOut}
                  className="p-2 text-destructive hover:text-destructive/80 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
                {userName && (
                  <span className="text-sm text-muted-foreground">Hi, {userName}</span>
                )}
              </>
            ) : (
              <>
                <Link to="/mtaaloop/login">
                  <Button variant="ghost" className="text-foreground">
                    Log In
                  </Button>
                </Link>
                <Link to="/mtaaloop/register">
                  <Button className="bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white hover:opacity-90">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="pt-4 space-y-2">
              <Link 
                to="/" 
                className="block px-4 py-2 text-muted-foreground hover:bg-muted rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                ← Back to Vibez Connect
              </Link>
              
              {isLoggedIn ? (
                <>
                  <Link 
                    to="/mtaaloop/dashboard" 
                    className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🏠 Dashboard
                  </Link>
                  <Link 
                    to="/mtaaloop/chat" 
                    className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    💬 Chat
                  </Link>
                  <Link 
                    to="/mtaaloop/profile" 
                    className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    👤 Profile
                  </Link>
                  {isAdmin && (
                    <Link 
                      to="/mtaaloop/admin" 
                      className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      🛡️ Admin
                    </Link>
                  )}
                  <button 
                    onClick={() => {
                      handleSignOut();
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-destructive hover:bg-muted rounded-lg"
                  >
                    🚪 Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/mtaaloop/login" 
                    className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Log In
                  </Link>
                  <Link 
                    to="/mtaaloop/register" 
                    className="block px-4 py-2 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white rounded-lg text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default MtaaLoopHeader;
