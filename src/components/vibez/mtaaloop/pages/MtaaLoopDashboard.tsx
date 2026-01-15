import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, Users, MessageSquare, RefreshCw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MtaaLoopHeader from '../MtaaLoopHeader';
import MtaaLoopFooter from '../MtaaLoopFooter';
import NeighborGrid from '../NeighborGrid';
import RandomMatcher from '../RandomMatcher';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface UserProfile {
  id: string;
  name: string;
  estate: string;
  interests: string[];
  avatar_url: string | null;
}

const MtaaLoopDashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMatching, setIsMatching] = useState(false);
  const matcherRef = useRef<{ startSearch: () => void } | null>(null);

  useEffect(() => {
    checkAuthAndFetchProfile();
  }, []);

  const checkAuthAndFetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please log in to access dashboard');
        navigate('/vibez/mtaaloop/login');
        return;
      }

      const { data, error } = await supabase
        .from('mtaaloop_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error: any) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleRandomMatch = () => {
    setIsMatching(true);
    if (matcherRef.current) {
      matcherRef.current.startSearch();
    }
  };

  const handleMatched = (matchId: string) => {
    setIsMatching(false);
    toast.success('Match found! Starting video chat...');
    navigate(`/vibez/mtaaloop/chat/${matchId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-mtaaloop-coral" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader showBackArrow={true} />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {profile?.name?.split(' ')[0] || 'Neighbor'}! 👋
            </h1>
            <p className="text-muted-foreground">
              {profile?.estate ? `${profile.estate} Estate` : 'Your neighborhood awaits'}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Button
              onClick={handleRandomMatch}
              disabled={isMatching}
              className="h-auto py-6 bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white hover:opacity-90 flex flex-col items-center gap-2"
            >
              {isMatching ? (
                <>
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <span className="text-lg font-semibold">Finding neighbor...</span>
                </>
              ) : (
                <>
                  <Video className="w-8 h-8" />
                  <span className="text-lg font-semibold">Random Video Chat</span>
                  <span className="text-sm text-white/80">Meet a new neighbor</span>
                </>
              )}
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate('/vibez/mtaaloop/chat')}
              className="h-auto py-6 border-mtaaloop-teal/30 hover:border-mtaaloop-teal flex flex-col items-center gap-2"
            >
              <MessageSquare className="w-8 h-8 text-mtaaloop-teal" />
              <span className="text-lg font-semibold">Messages</span>
              <span className="text-sm text-muted-foreground">View conversations</span>
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate('/vibez/mtaaloop/profile')}
              className="h-auto py-6 border-mtaaloop-coral/30 hover:border-mtaaloop-coral flex flex-col items-center gap-2"
            >
              <Users className="w-8 h-8 text-mtaaloop-coral" />
              <span className="text-lg font-semibold">My Profile</span>
              <span className="text-sm text-muted-foreground">Edit your details</span>
            </Button>
          </div>

          {/* Neighbors Online */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground">Neighbors Online</h2>
                <p className="text-muted-foreground text-sm">
                  People available in {profile?.estate || 'your estate'}
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={checkAuthAndFetchProfile}
                className="text-muted-foreground"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>

            <NeighborGrid estate={profile?.estate} />
          </div>

          {/* Your Interests */}
          {profile?.interests && profile.interests.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Your Interests</h2>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-mtaaloop-coral/10 text-mtaaloop-coral rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Hidden Random Matcher Component */}
          <div className="hidden">
            <RandomMatcher ref={matcherRef} onMatched={handleMatched} />
          </div>
        </div>
      </main>

      <MtaaLoopFooter />
    </div>
  );
};

export default MtaaLoopDashboard;
