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
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { FloatingCartButton } from "@/components/FloatingCartButton";

export default function VendorHome() {
  const { vendorSlug } = useParams();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { addItem, getItemCount, getTotal } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    fetchVendorData();
  }, [vendorSlug]);

  const fetchVendorData = async () => {
    if (!vendorSlug) {
      console.log('❌ No vendorSlug provided');
      return;
    }

    setLoading(true);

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

      // Fetch estate information if vendor has estate_id
      let estateInfo = null;
      if (vendorData.estate_id) {
        console.log('🏢 Fetching estate information...');
        const { data: estateData, error: estateError } = await supabase
          .from('estates')
          .select('name, location')
          .eq('id', vendorData.estate_id)
          .single();

        if (!estateError && estateData) {
          estateInfo = estateData;
          console.log('✅ Estate found:', estateData.name);
        }
      }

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

      // Fetch subcategories for this vendor from vendor_subcategories table
      console.log('🏷️ Fetching subcategories for vendor...');
      const { data: subcategoriesData, error: subcategoriesError } = await supabase
        .from('vendor_subcategories')
        .select('id, name, slug, category_id')
        .eq('vendor_id', vendorData.id)
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (subcategoriesError) {
        console.error('❌ Subcategories fetch error:', subcategoriesError);
      }

      console.log('✅ Found', subcategoriesData?.length || 0, 'subcategories');

      // Include estate info in vendor object
      const vendorWithEstate = {
        ...vendorData,
        estate_name: estateInfo?.name,
        estate_location: estateInfo?.location
      };

      setVendor(vendorWithEstate);
      setProducts(productsData || []);
      setSubcategories(subcategoriesData || []);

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

        {/* Floating Cart Button */}
        {getItemCount() > 0 && (
          <FloatingCartButton itemCount={getItemCount()} total={getTotal()} />
        )}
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

  // Handle database vendor with same design as mock vendors
  const popularProducts = products.filter(p => p.is_popular);
  const newProducts = products.filter(p => p.is_new);

  // Create categories array with "All Products" and subcategories from database
  const dbCategories = [
    { 
      id: "all", 
      slug: "all", 
      name: "All Products", 
      icon: Package, 
      productCount: products.length 
    },
    ...subcategories.map((sub, index) => ({
      id: sub.id,
      slug: sub.slug || sub.name.toLowerCase().replace(/\s+/g, '-'),
      name: sub.name,
      icon: ShoppingBag,
      productCount: products.filter(p => p.subcategory === sub.name || p.category === sub.name).length
    }))
  ];

  return (
    <div className="min-h-screen bg-background">
      <VendorNavbar vendor={{ ...vendor, slug: vendorSlug, vendorCategories: dbCategories, logo: vendor.cover_image_url || vendor.logo_url, business_name: vendor.business_name }} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome to {vendor.business_name}</h2>
          {vendor.tagline && (
            <p className="text-muted-foreground">{vendor.tagline}</p>
          )}
        </div>

        {/* All Products */}
        {products.length > 0 ? (
          <section className="mb-12">
            <h3 className="text-2xl font-bold mb-6">Our Menu</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {products.map((product: any) => (
                <div key={product.id} className="bg-card border rounded-xl p-4 hover:shadow-lg transition-all">
                  <div className="aspect-square mb-3 bg-muted rounded-lg overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center text-4xl">
                        🍽️
                      </div>
                    )}
                  </div>
                  <h4 className="font-semibold mb-2 line-clamp-2">{product.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">KSh {product.price.toLocaleString()}</span>
                    <Button
                      size="sm"
                      onClick={() => {
                        addItem({
                          id: product.id,
                          vendorId: vendor.id,
                          vendorName: vendor.business_name,
                          name: product.name,
                          price: product.price,
                          quantity: 1,
                          image: product.image_url,
                        });
                        toast({
                          title: "Added to cart",
                          description: `1x ${product.name}`,
                        });
                      }}
                    >
                      + Add
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-2xl font-bold mb-2">No Products Yet</h3>
            <p className="text-muted-foreground">This vendor hasn't added any products yet. Check back soon!</p>
          </div>
        )}

        {/* Shop by Category */}
        <section>
          <h3 className="text-2xl font-bold mb-6">Shop by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dbCategories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    if (category.slug === 'all') {
                      // Scroll to top for "All Products"
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      navigate(`/vendor/${vendorSlug}/category/${category.slug}`);
                    }
                  }}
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

      {/* Floating Cart Button */}
      {getItemCount() > 0 && (
        <FloatingCartButton itemCount={getItemCount()} total={getTotal()} />
      )}
    </div>
  );


}
