import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MtaaLoopHeader from '../../components/vibez/mtaaloop/MtaaLoopHeader';
import { Button } from '@/components/ui/button';
import MatchPreferences from '../../components/vibez/mtaaloop/MatchPreferences';
import NeighborGrid from '../../components/vibez/mtaaloop/NeighborGrid';
import EventCard from '../../components/vibez/EventCard';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { testTurnCredentials } from '@/lib/webrtc/iceServers';

interface Profile {
  id: string;
  name: string;
  estate: string;
  interests: string[];
}

const MtaaLoopDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [neighborsOnline, setNeighborsOnline] = useState(0);
  const [preferences, setPreferences] = useState({
    videoEnabled: true,
    textOnly: false,
    gender: 'any',
    ageRange: [18, 65] as [number, number],
    interests: [] as string[],
  });

  useEffect(() => {
    checkAuthAndFetchProfile();
    
    // Set up presence tracking
    const channel = supabase.channel('online-users');
    
    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        setNeighborsOnline(Object.keys(state).length);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            await channel.track({ user_id: user.id, online_at: new Date().toISOString() });
          }
        }
      });

    // Update online status when page loads
    updateOnlineStatus(true);

    // Update online status when page closes
    const handleBeforeUnload = () => {
      updateOnlineStatus(false);
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      channel.unsubscribe();
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const checkAuthAndFetchProfile = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate('/vibez/mtaaloop/login');
        return;
      }

      const { data: profileData, error } = await supabase
        .from('mtaaloop_profiles')
        .select('*')
        .eq('user_id', session.user.id)
        .maybeSingle();

      if (error) throw error;

      if (!profileData) {
        navigate('/vibez/mtaaloop/register');
        return;
      }

      setProfile(profileData);
      
      const { data: { user: currentUser } } = await supabase.auth.getUser();

      // Count neighbors in the same estate (excluding self)
      const { count } = await supabase
        .from('mtaaloop_profiles')
        .select('*', { count: 'exact', head: true })
        .eq('estate', profileData.estate)
        .eq('is_online', true)
        .neq('user_id', currentUser?.id || '');

      setNeighborsOnline(count || 0);
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast({
        title: "Error",
        description: "Failed to load profile"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateOnlineStatus = async (isOnline: boolean) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('mtaaloop_profiles')
        .update({ is_online: isOnline, last_seen_at: new Date().toISOString() })
        .eq('user_id', user.id);
    }
  };


  const upcomingEvents = [
    {
      title: "Estate BBQ Night",
      date: "December 15, 2024",
      time: "6:00 PM",
      location: profile?.estate || "Community Area",
      description: "Monthly community gathering with food and music",
      price: "Free"
    },
    {
      title: "Fitness Bootcamp",
      date: "December 18, 2024",
      time: "7:00 AM",
      location: "Estate Garden",
      description: "Morning workout session for all fitness levels",
      price: "KSh 500"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-mtaaloop-coral border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader />
      
      <div className="pt-20">
        {/* Top Bar */}
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-card-foreground">
                  Welcome{profile?.name ? `, ${profile.name.split(' ')[0]}` : ''}!
                </h1>
                <p className="text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 bg-mtaaloop-online rounded-full animate-pulse"></span>
                  {neighborsOnline} neighbors online in {profile?.estate || 'your estate'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Meet a Neighbor CTA */}
              <div className="bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal rounded-2xl p-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">
                  🎥 Ready to Meet a Neighbor?
                </h2>
                <p className="text-white/90 mb-6 text-lg">
                  Random video chat with someone nearby who shares your interests
                </p>
                <Link to="/vibez/mtaaloop/chat">
                  <Button 
                    size="lg" 
                    className="bg-white text-mtaaloop-coral hover:bg-white/90 text-xl px-12 py-7 rounded-full font-bold shadow-xl animate-pulse-slow"
                  >
                    Meet a Neighbor Now
                  </Button>
                </Link>
              </div>

              {/* Match Preferences */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-4">⚙️ Match Preferences</h3>
                <MatchPreferences 
                  preferences={preferences}
                  onPreferencesChange={setPreferences}
                />
              </div>

              {/* Who's Around */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-4">📍 Who's Around</h3>
                <NeighborGrid estate={profile?.estate} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-card-foreground mb-4">Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Chats Today</span>
                    <span className="text-2xl font-bold text-mtaaloop-coral">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Connections</span>
                    <span className="text-2xl font-bold text-mtaaloop-teal">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Events Joined</span>
                    <span className="text-2xl font-bold text-mtaaloop-online">0</span>
                  </div>
                </div>
                {/* Debug TURN Credentials */}
                <div className="mt-4 pt-4 border-t border-border">
                  <Button
                    onClick={async () => {
                      const result = await testTurnCredentials();
                      toast({
                        title: result.success ? "TURN Test Success" : "TURN Test Failed",
                        description: result.success
                          ? `Got ${result.data?.iceServers?.length || 0} ICE servers`
                          : `Error: ${result.error?.message || 'Unknown error'}`,
                      });
                    }}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    🔍 Test TURN Credentials
                  </Button>
                </div>
              </div>

              {/* Upcoming Events */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">🎉 Upcoming Events</h3>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <EventCard key={index} {...event} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MtaaLoopDashboard;
