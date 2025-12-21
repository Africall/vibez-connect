
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Upload, MapPin, Eye, EyeOff, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

// Types for Mapbox geocoding response
interface MapboxContextItem {
  id: string;
  text: string;
}

// Custom geolocation hook
const useGeolocation = () => {
  const getCurrentPosition = (): Promise<{ latitude: number; longitude: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          reject(new Error(error.message || 'Failed to get location'));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  };

  return { getCurrentPosition };
};

// Location detection function
const detectLocation = async (latitude: number, longitude: number): Promise<{
  estate: string;
  neighborhood: string;
  confidence: 'high' | 'medium' | 'low';
}> => {
  const accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  if (!accessToken) {
    // Fallback to estimation if no API token
    console.warn('No Mapbox access token provided, using fallback location detection');
    return estimateLocationFromCoords(latitude, longitude);
  }

  try {
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?access_token=${accessToken}&types=poi%2Clocality%2Cneighborhood%2Clocaladmin&language=en&limit=1`
    );

    const data = await response.json();

    if (!data.features || data.features.length === 0) {
      console.warn('Geocoding failed, using fallback');
      return estimateLocationFromCoords(latitude, longitude);
    }

    const feature = data.features[0];
    const properties = feature.properties || {};
    const context = feature.context || [];

    let neighborhood = '';
    let estate = '';

    // Extract neighborhood and locality from context
    context.forEach((ctx: MapboxContextItem) => {
      if (ctx.id?.includes('neighborhood')) {
        neighborhood = ctx.text;
      } else if (ctx.id?.includes('locality')) {
        neighborhood = ctx.text; // Fallback to locality if no neighborhood
      }
    });

    // Use place_name for estate/institution if available
    if (properties.address || properties.category) {
      estate = properties.address || feature.text;
    } else {
      estate = feature.text || feature.place_name.split(',')[0];
    }

    // Determine confidence based on available data
    let confidence: 'high' | 'medium' | 'low' = 'medium'; // Mapbox is generally accurate
    if (properties.address && neighborhood) {
      confidence = 'high';
    } else if (neighborhood) {
      confidence = 'medium';
    } else {
      confidence = 'low';
    }

    return {
      estate: estate,
      neighborhood: neighborhood,
      confidence
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    return estimateLocationFromCoords(latitude, longitude);
  }
};

// Fallback location estimation for Nairobi area
const estimateLocationFromCoords = (latitude: number, longitude: number) => {
  const estates = [
    { name: 'Tsavo Apartments', lat: -1.2921, lng: 36.8219, neighborhood: 'Westlands' },
    { name: 'Garden City', lat: -1.2691, lng: 36.8083, neighborhood: 'Kilimani' },
    { name: 'Summit Apartments', lat: -1.3194, lng: 36.8317, neighborhood: 'Kasarani' },
    { name: 'Two Rivers Mall Residences', lat: -1.2361, lng: 36.8097, neighborhood: 'Riverside' },
    { name: 'Hurlingham Heights', lat: -1.3089, lng: 36.8131, neighborhood: 'Hurlingham' },
    { name: 'Karen Heights', lat: -1.3194, lng: 36.7089, neighborhood: 'Karen' },
    { name: 'Loresho Ridge', lat: -1.2089, lng: 36.7569, neighborhood: 'Loresho' },
    { name: 'Kilimani Grove', lat: -1.2944, lng: 36.8389, neighborhood: 'Kilimani' },
    { name: 'Westlands Plaza', lat: -1.2639, lng: 36.8089, neighborhood: 'Westlands' },
    { name: 'Riverside Estate', lat: -1.2389, lng: 36.8119, neighborhood: 'Riverside' }
  ];

  let closestEstate = estates[0];
  let minDistance = Infinity;

  for (const estate of estates) {
    const distance = Math.sqrt(
      Math.pow(estate.lat - latitude, 2) + Math.pow(estate.lng - longitude, 2)
    );

    if (distance < minDistance) {
      minDistance = distance;
      closestEstate = estate;
    }
  }

  let confidence: 'high' | 'medium' | 'low';
  if (minDistance < 0.001) confidence = 'high'; // ~100m
  else if (minDistance < 0.01) confidence = 'medium'; // ~1km
  else confidence = 'low';

  return {
    estate: closestEstate.name,
    neighborhood: closestEstate.neighborhood,
    confidence
  };
};

interface RegistrationStepsProps {
  onComplete: () => void;
}

const RegistrationSteps = ({ onComplete }: { onComplete: () => void }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [locationDetecting, setLocationDetecting] = useState(false);
  const [locationDetected, setLocationDetected] = useState(false);
  const geolocation = useGeolocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    estate: '',
    neighborhood: '',
    unitNumber: '',
    age: '',
    gender: '',
    bio: '',
    interests: [] as string[],
    profilePhoto: null as File | null,
    videoEnabled: true,
    textOnly: false,
    termsAccepted: false,
  });

  const interests = [
    'Sports', 'Business', 'Parents', 'Students', 
    'Fitness', 'Tech', 'Food', 'Music', 
    'Travel', 'Books', 'Movies', 'Gaming'
  ];

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.name.trim()) {
          toast({ title: "Error", description: "Please enter your name", variant: "destructive" });
          return false;
        }
        if (!formData.email.trim() || !formData.email.includes('@')) {
          toast({ title: "Error", description: "Please enter a valid email", variant: "destructive" });
          return false;
        }
        if (!formData.password || formData.password.length < 6) {
          toast({ title: "Error", description: "Password must be at least 6 characters", variant: "destructive" });
          return false;
        }
        if (!formData.age || parseInt(formData.age) < 18) {
          toast({ title: "Error", description: "You must be 18+ to use MtaaLoop", variant: "destructive" });
          return false;
        }
        return true;
      case 2:
        if (!formData.estate.trim()) {
          toast({ title: "Error", description: "Please enter your estate/apartment name", variant: "destructive" });
          return false;
        }
        return true;
      case 3:
        if (formData.interests.length < 3) {
          toast({ title: "Error", description: "Please select at least 3 interests", variant: "destructive" });
          return false;
        }
        return true;
      case 4:
        if (!formData.termsAccepted) {
          toast({ title: "Error", description: "Please accept the terms and conditions", variant: "destructive" });
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = async () => {
    if (!validateStep(currentStep)) return;

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleRegistration();
    }
  };

  const handleRegistration = async () => {
    setLoading(true);

    try {
      // 1. Sign up the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/mtaaloop/dashboard`
        }
      });

      if (authError) {
        if (authError.message.includes('already registered')) {
          toast({
            title: "Email Already Registered",
            description: "This email is already registered. Please log in instead.",
            variant: "destructive"
          });
        } else {
          toast({
            title: "Authentication Error",
            description: authError.message,
            variant: "destructive"
          });
        }
        return;
      }

      if (!authData.user) {
        toast({
          title: "Registration Failed",
          description: "Registration failed. Please try again.",
          variant: "destructive"
        });
        return;
      }

      // 2. Upload profile photo if provided
      let profilePhotoUrl: string | undefined;
      if (formData.profilePhoto) {
        const fileExt = formData.profilePhoto.name.split('.').pop();
        const fileName = `${authData.user.id}.${fileExt}`;
        const filePath = `profile-photos/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('mtaaloop-photos')
          .upload(filePath, formData.profilePhoto, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error('Photo upload error:', uploadError);
          // Don't fail registration, just warn
          toast({
            title: "Photo Upload Failed",
            description: "Profile photo upload failed, but account created successfully.",
            variant: "destructive"
          });
        } else {
          const { data } = supabase.storage
            .from('mtaaloop-photos')
            .getPublicUrl(filePath);
          profilePhotoUrl = data.publicUrl;
        }
      }

      // 3. Create the profile
      const nameTrim = formData.name?.trim();
      const nameValue = nameTrim && nameTrim.length > 0 ? nameTrim : 'User';

      console.log('Creating profile with:', {
        user_id: authData.user.id,
        name: nameValue,
        email: formData.email.trim() || '',
        phone: formData.phone.trim() || null,
        estate: formData.estate.trim(),
        neighborhood: formData.neighborhood.trim() || null,
        unit_number: formData.unitNumber.trim() || null,
        age: parseInt(formData.age) || null,
        gender: formData.gender || null,
        bio: formData.bio.trim() || null,
        interests: formData.interests,
        profile_photo_url: profilePhotoUrl,
        video_enabled: formData.videoEnabled,
        text_only: formData.textOnly
      });

      const { error: profileError } = await supabase
        .from('mtaaloop_profiles')
        .insert({
          user_id: authData.user.id,
          full_name: nameValue,
          email: formData.email.trim() || '',
          phone: formData.phone.trim() || null,
          estate: formData.estate.trim(),
          neighborhood: formData.neighborhood.trim() || null,
          unit_number: formData.unitNumber.trim() || null,
          age: parseInt(formData.age) || null,
          gender: formData.gender || null,
          bio: formData.bio.trim() || null,
          interests: formData.interests,
          profile_photo_url: profilePhotoUrl,
          video_enabled: formData.videoEnabled,
          text_only: formData.textOnly
          // is_online and last_seen_at have default values in the database
        });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        toast({
          title: "Profile Creation Failed",
          description: "Failed to create profile. Please try again.",
          variant: "destructive"
        });
        return;
      }

      toast({
        title: "Welcome to MtaaLoop! 🎉",
        description: "Your account has been created successfully. Redirecting to dashboard...",
      });

      // Give the user time to see the success message before redirecting
      setTimeout(() => {
        onComplete();
      }, 1500);
    } catch (error) {
      console.error('Registration error:', error);
      toast({
        title: "Registration Error",
        description: "An error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate(-1);
    }
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        setFormData(prev => ({
          ...prev,
          email: user.email || prev.email,
          name: (user.user_metadata?.full_name as string) || prev.name,
          phone: (user.user_metadata?.phone as string) || prev.phone,
        }));
      }
    };
    getUser();
  }, []);

  return (
    <div className="bg-card border border-border rounded-2xl p-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Step 1: Basic Info */}
      {currentStep === 1 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-card-foreground">Basic Information</h2>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password">Password *</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="At least 6 characters"
                  className="pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Minimum 6 characters</p>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+254 700 000 000"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="age">Age *</Label>
              <Input
                id="age"
                type="number"
                min="18"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="18"
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">Must be 18+ for video chat</p>
            </div>

            <div>
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Location */}
      {currentStep === 2 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-card-foreground">Location Verification</h2>
          
          <div className="bg-mtaaloop-teal/10 border border-mtaaloop-teal/20 rounded-lg p-4 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-mtaaloop-teal flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-card-foreground">Why location?</p>
              <p className="text-muted-foreground">We only connect you with verified neighbors in your area for safety and community building.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="estate">Estate/Apartment Name *</Label>
              <Input
                id="estate"
                value={formData.estate}
                onChange={(e) => setFormData({ ...formData, estate: e.target.value })}
                placeholder="e.g., Tsavo Apartments"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="neighborhood">Neighborhood/Area</Label>
              <Input
                id="neighborhood"
                value={formData.neighborhood}
                onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                placeholder="e.g., Roysambu"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="unitNumber">Unit Number (Optional)</Label>
              <Input
                id="unitNumber"
                value={formData.unitNumber}
                onChange={(e) => setFormData({ ...formData, unitNumber: e.target.value })}
                placeholder="e.g., A12"
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">This won't be shown to others</p>
            </div>

            {/* Location Detection Button */}
            <Button 
              variant="outline" 
              className={`w-full transition-all ${
                locationDetected 
                  ? 'bg-mtaaloop-online/10 border-mtaaloop-online text-mtaaloop-online' 
                  : 'hover:bg-mtaaloop-teal/10 hover:border-mtaaloop-teal'
              }`}
              onClick={async () => {
                setLocationDetecting(true);
                setLocationDetected(false);
                try {
                  const coords = await geolocation.getCurrentPosition();
                  console.log('🛰️ Pinging satellites...');

                  const location = await detectLocation(coords.latitude, coords.longitude);

                  setFormData(prev => ({
                    ...prev,
                    estate: location.estate,
                    neighborhood: location.neighborhood,
                  }));

                  setLocationDetected(true);
                  console.log(`📍 Found you at ${location.estate}! ${location.confidence === 'high' ? '🎯' : '📌'}`);
                } catch (error: unknown) {
                  console.error((error as Error).message || 'Could not detect location 😢');
                } finally {
                  setLocationDetecting(false);
                }
              }}
              disabled={locationDetecting}
            >
              {locationDetecting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Finding your hood... 📍
                </>
              ) : locationDetected ? (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Location Found! ✨
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4 mr-2" />
                  Use Current Location 🎯
                </>
              )}
            </Button>
            
            {locationDetected && (
              <div className="p-3 bg-mtaaloop-online/10 border border-mtaaloop-online/30 rounded-lg text-center">
                <p className="text-sm text-mtaaloop-online font-medium">
                  📍 We found you in {formData.estate}!
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  You can edit above if this isn't quite right
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 3: Profile Setup */}
      {currentStep === 3 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-card-foreground">Create Your Profile</h2>
          
          <div className="space-y-4">
            <div>
              <Label>Profile Photo</Label>
              <div className="mt-2 flex items-center gap-4">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center border-2 border-dashed border-border">
                  {formData.profilePhoto ? (
                    <img 
                      src={URL.createObjectURL(formData.profilePhoto)} 
                      alt="Profile" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <Upload className="w-8 h-8 text-muted-foreground" />
                  )}
                </div>
                <Button variant="outline" onClick={() => document.getElementById('photo-upload')?.click()}>
                  Upload Photo
                </Button>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setFormData({ ...formData, profilePhoto: e.target.files[0] });
                    }
                  }}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="bio">Bio (Max 150 characters)</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value.slice(0, 150) })}
                placeholder="Tell your neighbors a bit about yourself..."
                className="mt-1 resize-none"
                rows={3}
                maxLength={150}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.bio.length}/150 characters
              </p>
            </div>

            <div>
              <Label>Interests (Select at least 3) *</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      formData.interests.includes(interest)
                        ? 'bg-mtaaloop-coral text-mtaaloop-coral-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Selected: {formData.interests.length}/3 minimum
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Preferences */}
      {currentStep === 4 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-card-foreground">Chat Preferences</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Checkbox
                id="videoEnabled"
                checked={formData.videoEnabled}
                onCheckedChange={(checked) => setFormData({ ...formData, videoEnabled: checked as boolean })}
              />
              <div className="flex-1">
                <Label htmlFor="videoEnabled" className="cursor-pointer">
                  Enable Video Chat
                </Label>
                <p className="text-sm text-muted-foreground">
                  Allow video calls with neighbors (recommended for better connections)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Checkbox
                id="textOnly"
                checked={formData.textOnly}
                onCheckedChange={(checked) => setFormData({ ...formData, textOnly: checked as boolean })}
              />
              <div className="flex-1">
                <Label htmlFor="textOnly" className="cursor-pointer">
                  Text Only Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  Prefer text chat only (no video/audio)
                </p>
              </div>
            </div>

            <div className="bg-mtaaloop-coral/10 border border-mtaaloop-coral/20 rounded-lg p-4">
              <h3 className="font-semibold text-card-foreground mb-2">Community Guidelines</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Be respectful and kind to all neighbors</li>
                <li>✓ Keep conversations appropriate</li>
                <li>✓ Report any inappropriate behavior</li>
                <li>✓ Maintain your neighbor's privacy</li>
              </ul>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox 
                id="terms" 
                checked={formData.termsAccepted}
                onCheckedChange={(checked) => setFormData({ ...formData, termsAccepted: checked as boolean })}
              />
              <Label htmlFor="terms" className="text-sm cursor-pointer">
                I agree to the Terms of Service and Privacy Policy *
              </Label>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="mt-8 flex gap-4">
        <Button
          variant="outline"
          onClick={handleBack}
          className="flex-1"
          disabled={loading}
        >
          Back
        </Button>
        <Button
          onClick={handleNext}
          className="flex-1 bg-mtaaloop-coral text-mtaaloop-coral-foreground hover:bg-mtaaloop-coral/90"
          disabled={loading}
        >
          {loading ? 'Creating account...' : currentStep === totalSteps ? 'Complete Registration' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default RegistrationSteps;
