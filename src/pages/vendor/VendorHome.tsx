import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { VendorNavbar } from "@/components/vendor/VendorNavbar";
import { VendorProductCard } from "@/components/vendor/VendorProductCard";
import { MenuItemCard } from "@/components/vendor/MenuItemCard";
import { getVendorById } from "@/data/vendors";
import { supabase } from "@/integrations/supabase/client";
import { ShoppingBag, Package, Leaf, ArrowLeft, Star, Clock, MapPin } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VendorHome() {
  const { vendorSlug } = useParams();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDatabase, setIsDatabase] = useState(false);

  useEffect(() => {
    fetchVendorData();
  }, [vendorSlug]);

  const fetchVendorData = async () => {
    if (!vendorSlug) {
      console.log('❌ No vendorSlug provided');
      return;
    }

    console.log('🔍 Looking for vendor with slug/id:', vendorSlug);
    setLoading(true);

    // First, try to get from mock data
    const mockVendor = getVendorById(vendorSlug);
    console.log('📝 Mock vendor found?', !!mockVendor);
    
    if (mockVendor) {
      console.log('✅ Using mock vendor:', mockVendor.name);
      setVendor(mockVendor);
      setIsDatabase(false);
      setLoading(false);
      return;
    }

    // If not found in mock data, try database
    console.log('💾 Searching database...');
    try {
      // Check if vendorSlug is a UUID (vendor_id) or a slug
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(vendorSlug);
      console.log('🔑 Is UUID?', isUUID, '| Value:', vendorSlug);
      
      // Try to find vendor by slug or id
      let query = supabase
        .from('vendor_profiles')
        .select('*')
        .eq('is_approved', true)
        .eq('is_active', true);

      if (isUUID) {
        console.log('🔍 Searching by ID...');
        query = query.eq('id', vendorSlug);
      } else {
        console.log('🔍 Searching by slug...');
        query = query.eq('slug', vendorSlug);
      }

      const { data: vendorData, error: vendorError } = await query.single();

      console.log('📊 Database query result:', {
        found: !!vendorData,
        error: vendorError?.message,
        vendor: vendorData ? {
          id: vendorData.id,
          name: vendorData.business_name,
          slug: vendorData.slug
        } : null
      });

      if (vendorError) {
        console.error('❌ Database error:', vendorError);
        setVendor(null);
        setLoading(false);
        return;
      }

      if (!vendorData) {
        console.log('❌ No vendor found in database');
        setVendor(null);
        setLoading(false);
        return;
      }

      console.log('✅ Vendor found:', vendorData.business_name);

      // Fetch products for this vendor
      console.log('📦 Fetching products for vendor...');
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*')
        .eq('vendor_id', vendorData.id)
        .eq('is_available', true)
        .order('created_at', { ascending: false });

      if (productsError) {
        console.error('❌ Products fetch error:', productsError);
        throw productsError;
      }

      console.log('✅ Found', productsData?.length || 0, 'products');

      setVendor(vendorData);
      setProducts(productsData || []);
      
      // Extract unique categories and subcategories
      const uniqueCategories = new Set<string>();
      productsData?.forEach(product => {
        if (product.subcategory) {
          uniqueCategories.add(product.subcategory);
        } else if (product.category) {
          uniqueCategories.add(product.category);
        }
      });
      setCategories(['All', 'Popular', 'New Items', ...Array.from(uniqueCategories)]);
      
      setIsDatabase(true);
    } catch (error) {
      console.error('❌ Error fetching vendor:', error);
      setVendor(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Skeleton className="h-48 w-full rounded-2xl mb-8" />
          <Skeleton className="h-8 w-48 mb-6" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Vendor not found</h1>
          <button 
            onClick={() => navigate('/home')}
            className="text-primary hover:underline"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Handle database vendor with FULL design like screenshot
  if (isDatabase) {
    const popularProducts = products.filter(p => p.is_popular);
    const newProducts = products.filter(p => p.is_new);

    const getProductsByCategory = (category: string) => {
      if (category === 'All') return products;
      if (category === 'Popular') return popularProducts;
      if (category === 'New Items') return newProducts;
      return products.filter(p => p.subcategory === category || p.category === category);
    };

    return (
      <div className="min-h-screen bg-background">
        {/* Hero Banner */}
        <div className="relative h-48 md:h-64 overflow-hidden">
          {vendor.cover_image_url || vendor.logo_url ? (
            <img
              src={vendor.cover_image_url || vendor.logo_url}
              alt={vendor.business_name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-primary/20 to-primary/10" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          
          {/* Back Button */}
          <div className="absolute top-4 left-4">
            <Button 
              variant="secondary" 
              size="icon" 
              className="rounded-full"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-10">
          {/* Vendor Info Card */}
          <div className="bg-card border rounded-2xl p-6 mb-8 shadow-lg">
            <div className="flex items-start gap-4">
              {vendor.logo_url && (
                <img 
                  src={vendor.logo_url} 
                  alt={vendor.business_name}
                  className="w-20 h-20 rounded-xl object-cover border-2 border-background"
                />
              )}
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{vendor.business_name}</h1>
                {vendor.tagline && (
                  <p className="text-muted-foreground mb-3">{vendor.tagline}</p>
                )}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-warning text-warning" />
                    <span className="font-semibold">{vendor.rating?.toFixed(1) || '4.0'}</span>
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
                  {vendor.delivery_fee !== null && (
                    <>
                      <span className="text-muted-foreground">•</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>KSh {vendor.delivery_fee} delivery</span>
                      </div>
                    </>
                  )}
                  {vendor.is_open ? (
                    <Badge variant="default" className="bg-green-600">
                      🟢 Open Now
                    </Badge>
                  ) : (
                    <Badge variant="destructive">
                      🔴 Closed
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed Menu Categories */}
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="w-full grid grid-cols-3 md:grid-cols-5 mb-6">
              {categories.slice(0, 5).map(category => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map(category => (
              <TabsContent key={category} value={category}>
                <div className="space-y-4">
                  {getProductsByCategory(category).map(product => (
                    <div 
                      key={product.id}
                      className="bg-card border rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer group"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="relative w-24 h-24 flex-shrink-0">
                          {product.image_url ? (
                            <img 
                              src={product.image_url} 
                              alt={product.name} 
                              className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                            />
                          ) : (
                            <div className="w-full h-full bg-primary/10 rounded-lg flex items-center justify-center text-4xl">
                              🍽️
                            </div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h3 className="font-bold text-lg">{product.name}</h3>
                            <div className="flex gap-1">
                              {product.is_popular && (
                                <Badge variant="secondary" className="text-xs bg-warning/10 text-warning border-warning/20">
                                  🔥 Popular
                                </Badge>
                              )}
                              {product.is_new && (
                                <Badge variant="default" className="text-xs bg-success/10 text-success border-success/20">
                                  ✨ New
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {product.description}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="text-xl font-bold text-primary">
                              KSh {product.price.toLocaleString()}
                            </div>
                            
                            <Button size="sm" className="gap-2">
                              <span>+ Add</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {getProductsByCategory(category).length === 0 && (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-4">🍽️</div>
                      <p className="text-muted-foreground">No items in this category yet</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {products.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold mb-2">No Products Yet</h3>
              <p className="text-muted-foreground">This vendor hasn't added any products yet. Check back soon!</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Handle mock vendor (original code for offline vendors)
  // Create mock categories if vendor doesn't have vendorCategories
  const mockCategories = [
    { id: "1", slug: "popular", name: "Popular Items", icon: ShoppingBag, productCount: vendor.menu.filter((m: any) => m.isPopular).length },
    { id: "2", slug: "new", name: "New Items", icon: Package, productCount: vendor.menu.filter((m: any) => m.isNew).length },
    { id: "3", slug: "all", name: "All Items", icon: Leaf, productCount: vendor.menu.length },
  ];

  const popularProducts = vendor.menu.filter((m: any) => m.isPopular).slice(0, 8);

  return (
    <div className="min-h-screen bg-background">
      <VendorNavbar vendor={{ ...vendor, slug: vendorSlug, vendorCategories: mockCategories, logo: vendor.images[0] }} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome to {vendor.name}</h2>
          <p className="text-muted-foreground">{vendor.description}</p>
        </div>

        {/* Popular Products */}
        {popularProducts.length > 0 && (
          <section className="mb-12">
            <h3 className="text-2xl font-bold mb-6">Popular Items</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {popularProducts.map((product: any) => (
                <VendorProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={() => navigate(`/vendor/${vendorSlug}/product/${product.id}`)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Shop by Category */}
        <section>
          <h3 className="text-2xl font-bold mb-6">Shop by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockCategories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => navigate(`/vendor/${vendorSlug}/category/${category.slug}`)}
                  className="bg-card border rounded-xl p-6 hover:border-primary hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold text-center">{category.name}</h4>
                  <p className="text-sm text-muted-foreground text-center mt-1">
                    {category.productCount} items
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
