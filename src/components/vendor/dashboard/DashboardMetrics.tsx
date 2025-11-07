import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, ShoppingBag, DollarSign, Users, AlertCircle } from 'lucide-react';

interface DashboardStats {
  todayOrders: number;
  todayRevenue: number;
  activeOrders: number;
  completedOrders: number;
  newCustomers: number;
  avgOrderValue: number;
  rating: number;
  totalReviews: number;
  lowStockItems: number;
  pendingReviews: number;
}

interface DashboardMetricsProps {
  stats: DashboardStats;
}

export default function DashboardMetrics({ stats }: DashboardMetricsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Today's Orders
          </CardTitle>
          <ShoppingBag className="h-4 w-4 text-gray-500" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{stats.todayOrders}</div>
          <div className="flex items-center gap-2 mt-2">
            {/*<TrendingUp className="h-4 w-4 text-green-600" />
            <p className="text-xs text-green-600 font-medium">
              15% from yesterday
            </p>*/}
          </div>
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-sm">
            <span className="text-gray-600">Active: {stats.activeOrders}</span>
            <span className="text-gray-600">Completed: {stats.completedOrders}</span>
          </div>
          <Button variant="link" className="w-full mt-2 text-xs p-0 h-auto" size="sm">
            View All Orders →
          </Button>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Today's Revenue
          </CardTitle>
          <DollarSign className="h-4 w-4 text-gray-500" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            KES {stats.todayRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-2 mt-2">
            {/*<TrendingUp className="h-4 w-4 text-green-600" />
            <p className="text-xs text-green-600 font-medium">
              8% from yesterday
            </p>*/}
          </div>
          <div className="mt-3 pt-3 border-t">
            <p className="text-sm text-gray-600">
              Avg Order: KES {Math.round(stats.avgOrderValue).toLocaleString()}
            </p>
          </div>
          <Button variant="link" className="w-full mt-2 text-xs p-0 h-auto" size="sm">
            View Breakdown →
          </Button>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Customer Activity
          </CardTitle>
          <Users className="h-4 w-4 text-gray-500" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold">
              {stats.rating.toFixed(1)}
            </div>
            <span className="text-2xl">⭐</span>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {stats.totalReviews} reviews
          </p>
          <div className="mt-3 pt-3 border-t">
            <p className="text-sm text-gray-600">
              New Customers: {stats.newCustomers}
            </p>
          </div>
          <Button variant="link" className="w-full mt-2 text-xs p-0 h-auto" size="sm">
            View Feedback →
          </Button>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow border-amber-200 bg-amber-50/50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Attention Needed
          </CardTitle>
          <AlertCircle className="h-4 w-4 text-amber-600" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {stats.lowStockItems > 0 && (
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                  ⚠️
                </Badge>
                <span className="text-sm">{stats.lowStockItems} Low Stock Items</span>
              </div>
            )}
            {stats.pendingReviews > 0 && (
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                  ⚠️
                </Badge>
                <span className="text-sm">{stats.pendingReviews} Pending Reviews</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                ℹ️
              </Badge>
              <span className="text-sm">1 Promotion Expiring</span>
            </div>
          </div>
          <Button variant="link" className="w-full mt-3 text-xs p-0 h-auto" size="sm">
            View Details →
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
