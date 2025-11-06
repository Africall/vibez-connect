import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, UtensilsCrossed, Pill, Sparkles, Home as HomeIcon, Car, Droplet, Gift, Building2, MapPin, Star, Clock, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ApartmentSwitcher } from "@/components/ApartmentSwitcher";
import { useApartment } from "@/contexts/ApartmentContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { VendorProfile } from "@/types/database";

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [apartmentModalOpen, setApartmentModalOpen] = useState(false);
  const { currentApartment, setCurrentApartment } = useApartment();
  const [loadingPref, setLoadingPref] = useState(true);
  const [vendors, setVendors] = useState<VendorProfile[]>([]);
  const [loadingVendors, setLoadingVendors] = useState(true);

  // fetch user's apartment from DB on mount
  useEffect(() => {
    const loadUserApartment = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          // not logged in → keep localStorage apartment
          setLoadingPref(false);
          return;
        }

        // get their preference
        const { data: pref, error } = await supabase
          .from("user_preferences")
          .select(
            `
            estate_id,
            apartment_name,
            house_name,
            estates (
              id,
              name,
              location
            )
          `
          )
          .eq("user_id", user.id)
          .maybeSingle();

        if (error) {
          console.error("Error loading user_preferences:", error);
          setLoadingPref(false);
          return;
        }

        // if user picked "general location" earlier → estate_id is null
        if (pref && !pref.estate_id) {
          setCurrentApartment({
            id: "general-location",
            name: "General Location",
            unitCount: 0,
            hasPhases: false,
          });
          setLoadingPref(false);
          return;
        }

        // if they have a real estate_id
        if (pref && pref.estate_id) {
          // prefer joined estate name if available
          const estate = Array.isArray(pref.estates) ? pref.estates[0] : pref.estates;
          const estateName = estate?.name || pref.apartment_name || "Selected Estate";

          setCurrentApartment({
            id: pref.estate_id,
            name: estateName,
            // we don't know phases from here yet, so keep them simple
            unitCount: 0,
            hasPhases: false,
            house_name: pref.house_name || undefined,
          });

          setLoadingPref(false);
          return;
        }

        // no pref row → leave current context/localStorage
        setLoadingPref(false);
      } catch (err) {
        console.error("Error loading apartment preference:", err);
        setLoadingPref(false);
      }
    };

    loadUserApartment();
  }, [setCurrentApartment]);

  // Fetch vendors from database
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setLoadingVendors(true);
        
        let query = supabase
          .from('vendor_profiles')
          .select('*')
          .eq('is_approved', true)
          .eq('is_active', true)
          .order('rating', { ascending: false });

        // Filter by estate if user has selected one
        if (currentApartment && currentApartment.id !== 'general-location') {
          query = query.eq('estate_id', currentApartment.id);
        }

        const { data, error } = await query.limit(12);

        if (error) {
          console.error('Error fetching vendors:', error);
          throw error;
        }

        setVendors(data || []);
      } catch (error) {
        console.error('Failed to load vendors:', error);
        // Don't show toast error, just silently fail
      } finally {
        setLoadingVendors(false);
      }
    };

    if (!loadingPref) {
      fetchVendors();
    }
  }, [currentApartment, loadingPref]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categories = [
    {
      icon: UtensilsCrossed,
      name: "Food & Drinks",
      subtitle: "Traditional, Fast Food, Juices & More",
      link: "/categories/food-drinks",
      gradient: "from-orange-500 to-red-500",
      splashImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
    },
    {
      icon: ShoppingBag,
      name: "Shopping",
      subtitle: "Groceries, Liquor, Fashion & More",
      link: "/categories/shopping",
      gradient: "from-blue-500 to-cyan-500",
      splashImage: "https://images.unsplash.com/photo-1543423924-b9f161af87e4?w=600&h=400&fit=crop",
    },
    {
      icon: Pill,
      name: "Health & Wellness",
      subtitle: "Pharmacy, Medicine & Health Products",
      link: "/categories/health-wellness",
      gradient: "from-green-500 to-emerald-500",
      splashImage: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=400&fit=crop",
    },
    {
      icon: Sparkles,
      name: "Beauty & Spa",
      subtitle: "Hair, Nails, Massage & Makeup",
      link: "/categories/beauty-spa",
      gradient: "from-pink-500 to-purple-500",
      splashImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop",
    },
    {
      icon: HomeIcon,
      name: "Home Services",
      subtitle: "Cleaning, Laundry, Repairs & More",
      link: "/categories/home-services",
      gradient: "from-teal-500 to-green-500",
      splashImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop",
    },
    {
      icon: Car,
      name: "Transport & Car",
      subtitle: "Car Wash, Hire, Errands & Printing",
      link: "/categories/transport-car",
      gradient: "from-slate-500 to-gray-500",
      splashImage: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop",
    },
    {
      icon: Droplet,
      name: "Living Essentials",
      subtitle: "Water, Gas, House Hunting & Airbnb",
      link: "/categories/living-essentials",
      gradient: "from-cyan-500 to-blue-500",
      splashImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop",
    },
    {
      icon: Gift,
      name: "Special Occasions",
      subtitle: "Gifts, Events & Celebrations",
      link: "/categories/special-occasions",
      gradient: "from-rose-500 to-pink-500",
      splashImage: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b shadow-sm">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-8 w-8 text-primary" />
              <div>
                <span className="text-2xl font-bold text-primary">Mtaalopp</span>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span className="font-medium text-foreground">
                    {currentApartment
                      ? `${currentApartment.name}${currentApartment.phase ? ` Phase ${currentApartment.phase}` : ""}`
                      : "Select Apartment"}
                  </span>
                  <button 
                    onClick={() => {
                      console.log("🔘 Change button clicked");
                      setApartmentModalOpen(true);
                    }}
                    className="text-primary hover:underline"
                  >
                    Change
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    0
                  </span>
                </Button>
              </Link>
              <Link to="/account">
                <Button variant="ghost" size="icon">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    A
                  </div>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&h=600&fit=crop"
          alt="Marketplace Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        
        {/* Hero Content */}
        <div className="absolute inset-0 container px-4 py-8 max-w-6xl mx-auto flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              Your Building's Marketplace
            </h1>
            <p className="text-lg md:text-xl mb-6 drop-shadow-md">
              Everything you need from vendors in your building and nearby businesses
            </p>
            <div className="flex gap-3">
              <Badge variant="secondary" className="text-sm py-1.5 px-3 bg-white/90 text-foreground">
                🚀 5-15 Min Delivery
              </Badge>
              <Badge variant="secondary" className="text-sm py-1.5 px-3 bg-white/90 text-foreground">
                🏢 {currentApartment?.name || 'Your Building'}
              </Badge>
              <Badge variant="secondary" className="text-sm py-1.5 px-3 bg-white/90 text-foreground">
                ⚡ 500m Radius
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 py-8 max-w-6xl mx-auto">
        {/* Welcome Section - Removed as it's now in hero */}

        {/* Search */}
        <form onSubmit={handleSearch} className="relative mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for food, services, products..."
              className="pl-12 h-14 text-base bg-background shadow-sm border-2 focus:border-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>

        {/* Live Stats Card */}
        <Card className="mb-8 p-6 bg-gradient-to-br from-primary/10 via-primary/5 to-background border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-live animate-pulse" />
                <span className="text-sm font-medium text-muted-foreground">Live in Your Building</span>
              </div>
              <p className="text-2xl font-bold">42 vendors active now</p>
              <p className="text-sm text-muted-foreground">Average delivery: 8 minutes</p>
            </div>
            <div className="hidden md:flex flex-col items-end gap-1">
              <div className="text-3xl font-bold text-primary">500m</div>
              <div className="text-xs text-muted-foreground">Search Radius</div>
            </div>
          </div>
        </Card>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">What are you looking for?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <Link key={category.name} to={category.link}>
                <Card className="group relative overflow-hidden h-full cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50">
                  {/* Splash Image Background */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={category.splashImage}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-70 group-hover:opacity-60 transition-opacity duration-300`} />
                    
                    {/* Icon Overlay */}
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm p-2.5 shadow-lg">
                      <category.icon className="w-full h-full text-primary" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative p-4 bg-background">
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                      {category.subtitle}
                    </p>

                    <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Browse options →
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Vendors Section */}
        {!loadingVendors && vendors.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Popular Vendors Near You</h2>
                <p className="text-sm text-muted-foreground">
                  Top rated businesses in {currentApartment?.name || 'your area'}
                </p>
              </div>
              <Button variant="outline" onClick={() => navigate('/food-drinks-db')}>
                View All →
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.slice(0, 6).map((vendor) => (
                <Card
                  key={vendor.id}
                  className="group overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  onClick={() => navigate(`/vendor/${vendor.slug}`)}
                >
                  {/* Vendor Image/Banner */}
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                    {vendor.cover_image_url || vendor.logo_url ? (
                      <img
                        src={vendor.cover_image_url || vendor.logo_url}
                        alt={vendor.business_name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-6xl">
                        🏪
                      </div>
                    )}
                    
                    {/* Open/Closed Badge */}
                    <div className="absolute top-3 right-3">
                      {vendor.is_open ? (
                        <Badge className="bg-green-600 hover:bg-green-700">
                          🟢 Open
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          🔴 Closed
                        </Badge>
                      )}
                    </div>

                    {/* Logo Overlay */}
                    {vendor.logo_url && vendor.cover_image_url && (
                      <div className="absolute -bottom-6 left-4">
                        <img
                          src={vendor.logo_url}
                          alt={vendor.business_name}
                          className="w-16 h-16 rounded-xl border-4 border-background object-cover shadow-lg"
                        />
                      </div>
                    )}
                  </div>

                  {/* Vendor Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                          {vendor.business_name}
                        </h3>
                        {vendor.tagline && (
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {vendor.tagline}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Stats Row */}
                    <div className="flex items-center gap-4 text-sm mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-warning text-warning" />
                        <span className="font-semibold">
                          {vendor.rating?.toFixed(1) || '4.0'}
                        </span>
                        {vendor.review_count > 0 && (
                          <span className="text-muted-foreground">
                            ({vendor.review_count})
                          </span>
                        )}
                      </div>

                      {vendor.delivery_time && (
                        <>
                          <span className="text-muted-foreground">•</span>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{vendor.delivery_time}</span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Business Type Badge */}
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {vendor.business_type}
                      </Badge>
                      {vendor.delivery_fee !== null && (
                        <span className="text-xs text-muted-foreground">
                          KSh {vendor.delivery_fee} delivery
                        </span>
                      )}
                    </div>

                    {/* Popular indicator if high rating and orders */}
                    {vendor.rating >= 4.5 && vendor.total_orders > 50 && (
                      <div className="flex items-center gap-1 mt-3 text-xs text-primary font-medium">
                        <TrendingUp className="w-3 h-3" />
                        <span>Popular in your building</span>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Loading State for Vendors */}
        {loadingVendors && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Loading vendors...</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="h-40 bg-muted animate-pulse" />
                  <div className="p-4 space-y-3">
                    <div className="h-6 bg-muted rounded animate-pulse" />
                    <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
                    <div className="h-4 bg-muted rounded animate-pulse w-1/2" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Quick Access Features */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold mb-1">5-15 Min Delivery</h3>
            <p className="text-sm text-muted-foreground">Lightning fast from your building</p>
          </Card>
          
          <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-4xl mb-3">🏢</div>
            <h3 className="font-bold mb-1">Building Vendors</h3>
            <p className="text-sm text-muted-foreground">Support your community</p>
          </Card>
          
          <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-4xl mb-3">💚</div>
            <h3 className="font-bold mb-1">Hyperlocal</h3>
            <p className="text-sm text-muted-foreground">Only what's within 500m</p>
          </Card>
        </div>
      </div>

      {/* Apartment Switcher Modal */}
      <ApartmentSwitcher
        open={apartmentModalOpen}
        onOpenChange={setApartmentModalOpen}
        currentApartment={currentApartment}
        onApartmentSelect={setCurrentApartment}
      />
    </div>
  );
};

export default Home;
