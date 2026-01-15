import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Camera, MapPin, Heart, Save, Loader2, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import MtaaLoopHeader from '../MtaaLoopHeader';
import MtaaLoopFooter from '../MtaaLoopFooter';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const interestOptions = [
  'Sports', 'Music', 'Movies', 'Cooking', 'Reading', 'Gaming',
  'Fitness', 'Travel', 'Art', 'Photography', 'Tech', 'Fashion',
  'Pets', 'Gardening', 'Coffee', 'Food', 'Business', 'Parents'
];

interface ProfileData {
  name: string;
  bio: string;
  estate: string;
  interests: string[];
  avatar_url: string | null;
  age: number | null;
}

const MtaaLoopProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<ProfileData>({
    name: '',
    bio: '',
    estate: '',
    interests: [],
    avatar_url: null,
    age: null
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please log in to view profile');
        navigate('/vibez/mtaaloop/login');
        return;
      }

      const { data, error } = await supabase
        .from('mtaaloop_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      
      setProfile({
        name: data.name || '',
        bio: data.bio || '',
        estate: data.estate || '',
        interests: data.interests || [],
        avatar_url: data.avatar_url,
        age: data.age
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { error } = await supabase
        .from('mtaaloop_profiles')
        .update({
          name: profile.name,
          bio: profile.bio,
          interests: profile.interests,
          age: profile.age
        })
        .eq('user_id', user.id);

      if (error) throw error;
      toast.success('Profile updated successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const toggleInterest = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSignOut = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('mtaaloop_profiles')
        .update({ is_online: false, last_seen_at: new Date().toISOString() })
        .eq('user_id', user.id);
    }
    
    await supabase.auth.signOut();
    toast.success('Signed out successfully');
    navigate('/vibez/mtaaloop');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-mtaaloop-coral" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader showBackArrow={true} />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="text-destructive border-destructive/30 hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
            {/* Avatar Section */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal flex items-center justify-center text-white text-3xl font-bold">
                  {profile.name?.charAt(0) || <User className="w-10 h-10" />}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-mtaaloop-coral rounded-full flex items-center justify-center text-white shadow-lg">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <p className="text-muted-foreground text-sm mt-2">Tap to change photo</p>
            </div>

            {/* Basic Info */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={profile.age || ''}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || null })}
                  placeholder="Your age"
                  min={18}
                  max={100}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estate">Estate</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="estate"
                    value={profile.estate}
                    disabled
                    className="pl-10 bg-muted"
                    placeholder="Your estate"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Estate cannot be changed after registration</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  placeholder="Tell your neighbors a bit about yourself..."
                  rows={3}
                  maxLength={200}
                />
                <p className="text-xs text-muted-foreground text-right">{profile.bio.length}/200</p>
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-4">
              <Label className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-mtaaloop-coral" />
                Interests
              </Label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      profile.interests.includes(interest)
                        ? 'bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Select interests to help us match you with like-minded neighbors
              </p>
            </div>

            {/* Save Button */}
            <Button
              onClick={handleSave}
              disabled={saving}
              className="w-full bg-gradient-to-r from-mtaaloop-coral to-mtaaloop-teal text-white hover:opacity-90"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </main>

      <MtaaLoopFooter />
    </div>
  );
};

export default MtaaLoopProfile;
