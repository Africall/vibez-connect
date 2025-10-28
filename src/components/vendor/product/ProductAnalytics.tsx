import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, TrendingUp, TrendingDown, Star, ShoppingCart, DollarSign } from 'lucide-react';

interface ProductAnalyticsProps {
  onClose: () => void;
  vendorId: string;
}

interface ProductPerformance {
  id: string;
  name: string;
  total_sold: number;
  revenue: number;
  avg_rating: number;
  review_count: number;
  stock_quantity: number;
  trend: 'up' | 'down' | 'stable';
}

export default function ProductAnalytics({ onClose, vendorId }: ProductAnalyticsProps) {
  const [topProducts, setTopProducts] = useState<ProductPerformance[]>([]);
  const [lowPerformers, setLowPerformers] = useState<ProductPerformance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [vendorId]);

  const fetchAnalytics = async () => {
    try {
      const { data: products } = await supabase
        .from('products')
        .select('*')
        .eq('vendor_id', vendorId);

      const { data: orderItems } = await supabase
        .from('order_items')
        .select(`
          product_id,
          quantity,
          subtotal
        `);

      const { data: reviews } = await supabase
        .from('reviews')
        .select('product_id, rating')
        .eq('vendor_id', vendorId);

      const productMap = new Map<string, ProductPerformance>();

      products?.forEach(product => {
        const items = orderItems?.filter(item => item.product_id === product.id) || [];
        const productReviews = reviews?.filter(r => r.product_id === product.id) || [];

        const totalSold = items.reduce((sum, item) => sum + item.quantity, 0);
        const revenue = items.reduce((sum, item) => sum + Number(item.subtotal), 0);
        const avgRating = productReviews.length > 0
          ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
          : 0;

        productMap.set(product.id, {
          id: product.id,
          name: product.name,
          total_sold: totalSold,
          revenue,
          avg_rating: avgRating,
          review_count: productReviews.length,
          stock_quantity: product.stock_quantity,
          trend: totalSold > 10 ? 'up' : totalSold > 5 ? 'stable' : 'down'
        });
      });

      const performance = Array.from(productMap.values());
      const sorted = performance.sort((a, b) => b.total_sold - a.total_sold);

      setTopProducts(sorted.slice(0, 5));
      setLowPerformers(sorted.slice(-5).reverse());
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTotalStats = () => {
    const allProducts = [...topProducts, ...lowPerformers];
    return {
      totalRevenue: allProducts.reduce((sum, p) => sum + p.revenue, 0),
      totalSold: allProducts.reduce((sum, p) => sum + p.total_sold, 0),
      avgRating: allProducts.length > 0
        ? allProducts.reduce((sum, p) => sum + p.avg_rating, 0) / allProducts.length
        : 0
    };
  };

  const stats = getTotalStats();

  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Product Analytics</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">KES {stats.totalRevenue.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Revenue</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <ShoppingCart className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold">{stats.totalSold}</div>
                <div className="text-sm text-gray-600">Items Sold</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Star className="h-6 w-6 mx-auto mb-2 text-amber-500" />
                <div className="text-2xl font-bold">{stats.avgRating.toFixed(1)}</div>
                <div className="text-sm text-gray-600">Avg Rating</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Top Performing Products
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {loading ? (
                <div className="text-center py-4">Loading...</div>
              ) : topProducts.length === 0 ? (
                <div className="text-center py-4 text-gray-500">No sales data yet</div>
              ) : (
                topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">#{index + 1}</div>
                    <div className="flex-1">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-gray-600">
                        {product.total_sold} sold • KES {product.revenue.toLocaleString()} revenue
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 text-amber-500" />
                        {product.avg_rating.toFixed(1)}
                      </div>
                      <Badge variant="outline" className="mt-1">
                        {product.stock_quantity} in stock
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-600" />
                Products Needing Attention
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {loading ? (
                <div className="text-center py-4">Loading...</div>
              ) : lowPerformers.length === 0 ? (
                <div className="text-center py-4 text-gray-500">All products performing well</div>
              ) : (
                lowPerformers.map((product) => (
                  <div key={product.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-gray-600">
                        Only {product.total_sold} sold • KES {product.revenue.toLocaleString()} revenue
                      </div>
                    </div>
                    <div className="text-right">
                      {product.avg_rating > 0 && (
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 text-amber-500" />
                          {product.avg_rating.toFixed(1)}
                        </div>
                      )}
                      <Badge variant="outline" className="mt-1">
                        {product.stock_quantity} in stock
                      </Badge>
                    </div>
                  </div>
                ))
              )}

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
                <div className="font-medium text-amber-900">Recommendations:</div>
                <ul className="text-amber-800 space-y-1 mt-2">
                  <li>• Consider price adjustments for low-performing products</li>
                  <li>• Update product descriptions and images</li>
                  <li>• Run promotions to boost visibility</li>
                  <li>• Discontinue products with consistently low sales</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              Download Full Report
            </Button>
            <Button variant="outline" className="flex-1">
              View Detailed Analytics
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
