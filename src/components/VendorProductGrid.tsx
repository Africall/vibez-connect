import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Clock, TrendingUp, Sparkles, ShoppingCart } from 'lucide-react';
import { Product, VendorProfile } from '@/types/database';
import { toast } from 'sonner';

interface VendorProductGridProps {
  vendors: (VendorProfile & { products?: Product[] })[];
  loading?: boolean;
}

export const VendorProductGrid = ({ vendors, loading }: VendorProductGridProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <div className="h-48 bg-gray-200 animate-pulse" />
            <CardContent className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
              <div className="h-3 bg-gray-100 rounded animate-pulse w-2/3" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!vendors || vendors.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No vendors found in your area.</p>
        <p className="text-sm text-muted-foreground mt-2">
          Check back soon or try a different location.
        </p>
      </div>
    );
  }

  const handleAddToCart = (product: Product, vendor: VendorProfile) => {
    // This would integrate with your cart context
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="space-y-8">
      {vendors.map((vendor) => {
        const popularProducts = vendor.products?.filter(p => p.is_popular) || [];
        const newProducts = vendor.products?.filter(p => p.is_new) || [];
        const displayProducts = vendor.products?.slice(0, 6) || [];

        if (displayProducts.length === 0) return null;

        return (
          <div key={vendor.id} className="space-y-4">
            {/* Vendor Header */}
            <div className="flex items-start justify-between">
              <Link to={`/vendor/${vendor.slug}`} className="flex items-center gap-4 group">
                {vendor.logo_url && (
                  <img
                    src={vendor.logo_url}
                    alt={vendor.business_name}
                    className="w-16 h-16 rounded-lg object-cover border-2 border-gray-200"
                  />
                )}
                <div>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {vendor.business_name}
                  </h3>
                  {vendor.tagline && (
                    <p className="text-sm text-muted-foreground">{vendor.tagline}</p>
                  )}
                  <div className="flex items-center gap-4 mt-1 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{vendor.rating}</span>
                      <span className="text-muted-foreground">
                        ({vendor.review_count} reviews)
                      </span>
                    </div>
                    {vendor.delivery_time && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{vendor.delivery_time}</span>
                      </div>
                    )}
                    {vendor.is_open && (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        Open Now
                      </Badge>
                    )}
                  </div>
                </div>
              </Link>
              <Link to={`/vendor/${vendor.slug}`}>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </Link>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <Link to={`/vendor/${vendor.slug}`}>
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                          <ShoppingCart className="w-12 h-12 text-gray-400" />
                        </div>
                      )}
                      {product.is_new && (
                        <Badge className="absolute top-2 left-2 bg-blue-500">
                          <Sparkles className="w-3 h-3 mr-1" />
                          New
                        </Badge>
                      )}
                      {product.is_popular && (
                        <Badge className="absolute top-2 right-2 bg-orange-500">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                    </div>
                  </Link>

                  <CardContent className="p-4">
                    <Link to={`/vendor/${vendor.slug}`}>
                      <h4 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                      </h4>
                    </Link>
                    {product.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {product.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-primary">
                          KES {product.price.toLocaleString()}
                        </span>
                        {product.orders_this_week > 0 && (
                          <p className="text-xs text-muted-foreground">
                            {product.orders_this_week} orders this week
                          </p>
                        )}
                      </div>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAddToCart(product, vendor);
                        }}
                        disabled={!product.is_available || product.stock_quantity === 0}
                      >
                        {product.stock_quantity === 0 ? 'Out of Stock' : 'Add'}
                      </Button>
                    </div>
                    {product.stock_quantity > 0 && product.stock_quantity <= product.low_stock_threshold && (
                      <p className="text-xs text-orange-600 mt-2">
                        Only {product.stock_quantity} left!
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
