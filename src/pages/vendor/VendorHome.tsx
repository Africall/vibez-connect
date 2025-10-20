import { useParams, useNavigate } from "react-router-dom";
import { VendorNavbar } from "@/components/vendor/VendorNavbar";
import { VendorProductCard } from "@/components/vendor/VendorProductCard";
import { getVendorById } from "@/data/vendors";
import { ShoppingBag, Package, Leaf, Carrot } from "lucide-react";

export default function VendorHome() {
  const { vendorSlug } = useParams();
  const navigate = useNavigate();
  
  // Find vendor by slug - convert slug to ID for now
  const vendorId = vendorSlug || "";
  const vendor = getVendorById(vendorId);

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

  // Create mock categories if vendor doesn't have vendorCategories
  const mockCategories = [
    { id: "1", slug: "popular", name: "Popular Items", icon: ShoppingBag, productCount: vendor.menu.filter(m => m.isPopular).length },
    { id: "2", slug: "new", name: "New Items", icon: Package, productCount: vendor.menu.filter(m => m.isNew).length },
    { id: "3", slug: "all", name: "All Items", icon: Leaf, productCount: vendor.menu.length },
  ];

  const popularProducts = vendor.menu.filter(m => m.isPopular).slice(0, 8);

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
              {popularProducts.map(product => (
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