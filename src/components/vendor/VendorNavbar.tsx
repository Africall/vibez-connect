import { ArrowLeft, Search, Star, ShoppingCart, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { VendorWithProducts } from "@/types/database";

// Simplified category type for navigation - only needs id, slug, name
interface NavCategory {
  id: string;
  slug: string;
  name: string;
}

interface VendorNavbarProps {
  vendor: Omit<VendorWithProducts, 'vendor_categories'> & {
    vendor_categories?: NavCategory[];
    estate_name?: string;
  };
}

export function VendorNavbar({ vendor }: VendorNavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { categorySlug } = useParams();
  const { getItemCount } = useCart();
  const cartCount = getItemCount();
  
  return (
    <nav className="bg-background border-b sticky top-0 z-40">
      {/* Mtaalopp Top Bar */}
      <div className="bg-muted/50 border-b px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => navigate('/home')}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Mtaalopp
          </button>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/cart')}
              className="relative p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => navigate('/account')}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <User className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Vendor Navbar */}
      <div className="px-6 py-4">
        <div className="max-w-7xl mx-auto">
          {/* Vendor Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <img
                src={vendor.logo_url || vendor.cover_image_url || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"}
                alt={vendor.business_name}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary"
              />
              <div>
                <h1 className="text-2xl font-bold">{vendor.business_name}</h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{vendor.rating || 0} ({vendor.review_count || 0})</span>
                  </div>
                  <span>•</span>
                  <span>{vendor.estate_name || vendor.business_address || "Location not specified"}</span>
                  <span>•</span>
                  <span className={vendor.is_open ? "text-primary" : "text-destructive"}>
                    {vendor.is_open ? "Open" : "Closed"}
                  </span>
                  {vendor.delivery_time && (
                    <>
                      <span>•</span>
                      <span>{vendor.delivery_time}</span>
                    </>
                  )}
                </div>
                {vendor.tagline && (
                  <p className="text-sm text-muted-foreground mt-1">{vendor.tagline}</p>
                )}
              </div>
            </div>

            <div className="flex-1 max-w-md mx-8 hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={`Search in ${vendor.business_name}...`}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          {vendor.vendor_categories && vendor.vendor_categories.length > 0 && (
            <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {vendor.vendor_categories.map((category) => {
                // For "All Products", link to vendor home page
                const isAllProducts = category.slug === 'all';
                const isActive = isAllProducts 
                  ? location.pathname === `/vendor/${vendor.slug}`
                  : categorySlug === category.slug;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      if (isAllProducts) {
                        navigate(`/vendor/${vendor.slug}`);
                      } else {
                        navigate(`/vendor/${vendor.slug}/category/${category.slug}`);
                      }
                    }}
                    className={cn(
                      "whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    )}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
