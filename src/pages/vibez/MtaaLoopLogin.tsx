import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MtaaLoopHeader from '../../components/vibez/mtaaloop/MtaaLoopHeader';
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const MtaaLoopLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    // Check if already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        // Check if user has a profile
        supabase
          .from('mtaaloop_profiles')
          .select('id')
          .eq('user_id', session.user.id)
          .maybeSingle()
          .then(({ data: profile }) => {
            if (profile) {
              navigate('/vibez/mtaaloop/dashboard');
            } else {
              navigate('/vibez/mtaaloop/register');
            }
          });
      } else {
        setCheckingAuth(false);
      }
    });
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim() || !password.trim()) {
      toast({
        title: "Error",
        description: "Please enter both email and password"
      });
      return;
    }

    setLoading(true);
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          toast({
            title: "Login Failed",
            description: "Invalid email or password"
          });
        } else {
          toast({
            title: "Error",
            description: error.message
          });
        }
        return;
      }

      if (data.user) {
        // Check if user has a profile
        const { data: profile } = await supabase
          .from('mtaaloop_profiles')
          .select('id')
          .eq('user_id', data.user.id)
          .maybeSingle();

        // Update online status
        if (profile) {
          await supabase
            .from('mtaaloop_profiles')
            .update({ is_online: true, last_seen_at: new Date().toISOString() })
            .eq('user_id', data.user.id);
          
          toast({
            title: "Success",
            description: "Welcome back!"
          });
          navigate('/vibez/mtaaloop/dashboard');
        } else {
          navigate('/vibez/mtaaloop/register');
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An error occurred. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-mtaaloop-coral border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader />
      
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4">

          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Welcome Back
              </h1>
              <p className="text-muted-foreground">
                Sign in to connect with your neighbors
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="pl-10"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-mtaaloop-coral text-mtaaloop-coral-foreground hover:bg-mtaaloop-coral/90"
                  disabled={loading}
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-muted-foreground">
                  Don't have an account?{' '}
                  <Link
                    to="/vibez/mtaaloop/register"
                    className="text-mtaaloop-coral hover:underline font-medium"
                  >
                    Register
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MtaaLoopLogin;
