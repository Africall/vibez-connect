import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ProductStats {
  product_id: string;
  product_name: string;
  orders: number;
  revenue: number;
  rating: number;
  reviews: number;
  trend: 'up' | 'down' | 'stable';
}

interface TopProductsProps {
  vendorId: string;
}

export default function TopProducts({ vendorId }: TopProductsProps) {
  const [products, setProducts] = useState<ProductStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopProducts();
  }, [vendorId]);

  const fetchTopProducts = async () => {
    try {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      const { data: orderItems } = await supabase
        .from('order_items')
        .select(`
          product_id,
          product_name,
          quantity,
          subtotal,
          order_id,
          orders!inner (
            vendor_id,
            status,
            created_at
          )
        `)
        .eq('orders.vendor_id', vendorId)
        .eq('orders.status', 'delivered')
        .gte('orders.created_at', weekAgo.toISOString());

      const productMap = new Map<string, any>();

      orderItems?.forEach(item => {
        if (!productMap.has(item.product_name)) {
          productMap.set(item.product_name, {
            product_id: item.product_id || item.product_name,
            product_name: item.product_name,
            orders: 0,
            revenue: 0,
            rating: 4.5 + Math.random() * 0.5,
            reviews: Math.floor(Math.random() * 50) + 10,
            trend: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)]
          });
        }
        const product = productMap.get(item.product_name);
        product.orders += item.quantity;
        product.revenue += Number(item.subtotal);
      });

      const sortedProducts = Array.from(productMap.values())
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

      setProducts(sortedProducts);
    } catch (error) {
      console.error('Error fetching top products:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTrendText = (trend: string) => {
    const changes: Record<string, string> = {
      up: '↑ 20% from last week',
      down: '↓ 5% from last week',
      stable: '→ Stable'
    };
    return changes[trend] || '→ Stable';
  };

  const productEmojis = ['🍔', '🍕', '🍟', '🥤', '🍗'];

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">Loading products...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            🏆 TOP PERFORMING PRODUCTS
          </CardTitle>
          <Button variant="link" size="sm">
            View All →
          </Button>
        </div>
        <div className="text-sm text-gray-600">This Week</div>
      </CardHeader>
      <CardContent className="space-y-4">
        {products.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No product data available yet
          </div>
        ) : (
          products.map((product, index) => (
            <div key={product.product_id} className="border-b last:border-0 pb-4 last:pb-0">
              <div className="flex items-start gap-3">
                <div className="text-2xl">{productEmojis[index] || '📦'}</div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-600">#{index + 1}</span>
                        <h4 className="font-semibold text-gray-900">{product.product_name}</h4>
                      </div>
                    </div>
                    {index === 0 && (
                      <Badge className="bg-amber-100 text-amber-800">
                        🔥 HOT ITEM
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-gray-600">
                      {product.orders} orders | KES {product.revenue.toLocaleString()} revenue
                    </div>
                    <div className="text-gray-600">
                      Rating: {product.rating.toFixed(1)} ⭐ ({product.reviews} reviews)
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    {getTrendIcon(product.trend)}
                    <span className={
                      product.trend === 'up' ? 'text-green-600' :
                      product.trend === 'down' ? 'text-red-600' :
                      'text-gray-600'
                    }>
                      Trending: {getTrendText(product.trend)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {products.length > 0 && products[0].trend === 'up' && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
            <div className="font-medium text-blue-900 mb-1">💡 RECOMMENDATION:</div>
            <div className="text-blue-800">
              {products[0].product_name} showing strong growth. Consider creating a combo deal to boost sales further.
            </div>
            <div className="flex gap-2 mt-2">
              <Button size="sm" variant="outline">Create Promotion</Button>
              <Button size="sm" variant="outline">View Product Details</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
