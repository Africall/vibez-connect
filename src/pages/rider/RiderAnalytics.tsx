import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  TrendingUp, DollarSign, ShoppingBag, Users, Activity
} from 'lucide-react';

export default function RiderAnalytics() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week');
  const [analytics, setAnalytics] = useState({
    earnings: {
      current: 0,
      growth: 0
    },
    deliveries: {
      current: 0,
      growth: 0
    },
    customers: {
      current: 0,
      growth: 0
    },
    avgDeliveryFee: {
      current: 0,
      growth: 0
    },
    earningsByDay: [] as any[]
  });

  useEffect(() => {
    if (user) {
      fetchAnalytics();
    }
  }, [user, timeRange]);

  const fetchAnalytics = async () => {
    try {
      const now = new Date();
      const ranges: Record<string, number> = {
        'today': 1,
        'week': 7,
        'month': 30
      };
      const days = ranges[timeRange] || 7;

      const currentStart = new Date(now);
      currentStart.setDate(currentStart.getDate() - days);
      const previousStart = new Date(currentStart);
      previousStart.setDate(previousStart.getDate() - days);

      const { data: currentDeliveries } = await supabase
        .from('deliveries')
        .select('*')
        .eq('rider_id', user?.id)
        .gte('created_at', currentStart.toISOString());

      const { data: previousDeliveries } = await supabase
        .from('deliveries')
        .select('*')
        .eq('rider_id', user?.id)
        .gte('created_at', previousStart.toISOString())
        .lt('created_at', currentStart.toISOString());

      const currentEarnings = currentDeliveries?.reduce((sum, d) => sum + Number(d.delivery_fee), 0) || 0;
      const previousEarnings = previousDeliveries?.reduce((sum, d) => sum + Number(d.delivery_fee), 0) || 0;
      const earningsGrowth = previousEarnings > 0 ? ((currentEarnings - previousEarnings) / previousEarnings) * 100 : 0;

      const currentDeliveryCount = currentDeliveries?.length || 0;
      const previousDeliveryCount = previousDeliveries?.length || 0;
      const deliveryGrowth = previousDeliveryCount > 0 ? ((currentDeliveryCount - previousDeliveryCount) / previousDeliveryCount) * 100 : 0;

      const uniqueCustomers = new Set(currentDeliveries?.map(d => d.order_id)).size;
      const previousUniqueCustomers = new Set(previousDeliveries?.map(d => d.order_id)).size;
      const customerGrowth = previousUniqueCustomers > 0 ? ((uniqueCustomers - previousUniqueCustomers) / previousUniqueCustomers) * 100 : 0;

      const avgDeliveryFee = currentDeliveryCount > 0 ? currentEarnings / currentDeliveryCount : 0;
      const previousAvgDeliveryFee = previousDeliveryCount > 0 ? previousEarnings / previousDeliveryCount : 0;
      const avgDeliveryFeeGrowth = previousAvgDeliveryFee > 0 ? ((avgDeliveryFee - previousAvgDeliveryFee) / previousAvgDeliveryFee) * 100 : 0;

      const dayMap = new Map<string, { deliveries: number; earnings: number }>();
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        dayMap.set(dateStr, { deliveries: 0, earnings: 0 });
      }

      currentDeliveries?.forEach(delivery => {
        const dateStr = delivery.created_at.split('T')[0];
        const dayData = dayMap.get(dateStr);
        if (dayData) {
          dayData.deliveries++;
          dayData.earnings += Number(delivery.delivery_fee);
        }
      });

      const earningsByDay = Array.from(dayMap.entries()).map(([date, data]) => ({
        date,
        deliveries: data.deliveries,
        earnings: data.earnings
      }));

      setAnalytics({
        earnings: {
          current: currentEarnings,
          growth: earningsGrowth
        },
        deliveries: {
          current: currentDeliveryCount,
          growth: deliveryGrowth
        },
        customers: {
          current: uniqueCustomers,
          growth: customerGrowth
        },
        avgDeliveryFee: {
          current: avgDeliveryFee,
          growth: avgDeliveryFeeGrowth
        },
        earningsByDay
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4" />;
    return <Activity className="h-4 w-4" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last 7 Days</SelectItem>
                <SelectItem value="month">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${getGrowthColor(analytics.earnings.growth)}`}>
                  {getGrowthIcon(analytics.earnings.growth)}
                  {Math.abs(analytics.earnings.growth).toFixed(1)}%
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Total Earnings</p>
                <p className="text-2xl font-bold">{formatCurrency(analytics.earnings.current)}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-blue-600" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${getGrowthColor(analytics.deliveries.growth)}`}>
                  {getGrowthIcon(analytics.deliveries.growth)}
                  {Math.abs(analytics.deliveries.growth).toFixed(1)}%
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Total Deliveries</p>
                <p className="text-2xl font-bold">{analytics.deliveries.current}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${getGrowthColor(analytics.customers.growth)}`}>
                  {getGrowthIcon(analytics.customers.growth)}
                  {Math.abs(analytics.customers.growth).toFixed(1)}%
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Active Customers</p>
                <p className="text-2xl font-bold">{analytics.customers.current}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-amber-600" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${getGrowthColor(analytics.avgDeliveryFee.growth)}`}>
                  {getGrowthIcon(analytics.avgDeliveryFee.growth)}
                  {Math.abs(analytics.avgDeliveryFee.growth).toFixed(1)}%
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">Avg Delivery Fee</p>
                <p className="text-2xl font-bold">{formatCurrency(analytics.avgDeliveryFee.current)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Earnings Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Earnings Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between gap-2">
              {analytics.earningsByDay.map((day, index) => {
                const maxEarnings = Math.max(...analytics.earningsByDay.map(d => d.earnings), 1);
                const height = (day.earnings / maxEarnings) * 100;

                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-green-500 rounded-t hover:bg-green-600 transition-colors cursor-pointer relative group"
                      style={{ height: `${height}%`, minHeight: height > 0 ? '8px' : '0' }}
                      title={`${new Date(day.date).toLocaleDateString()}: ${formatCurrency(day.earnings)}`}
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-medium bg-gray-900 text-white px-2 py-1 rounded whitespace-nowrap transition-opacity z-10">
                        {formatCurrency(day.earnings)}
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 text-center">
                      {new Date(day.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
