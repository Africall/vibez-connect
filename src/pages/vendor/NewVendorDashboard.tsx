import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Store, Package, MessageSquare, Bell, Settings,
  Megaphone, BarChart3, Users, ShoppingBag
} from 'lucide-react';
import DashboardMetrics from '@/components/vendor/dashboard/DashboardMetrics';
import ActiveOrdersPanel from '@/components/vendor/dashboard/ActiveOrdersPanel';
import PerformanceChart from '@/components/vendor/dashboard/PerformanceChart';
import TopProducts from '@/components/vendor/dashboard/TopProducts';
import RecentReviews from '@/components/vendor/dashboard/RecentReviews';
import BusinessInsights from '@/components/vendor/dashboard/BusinessInsights';
import NotificationPanel from '@/components/vendor/dashboard/NotificationPanel';

interface VendorProfile {
  business_name: string;
  business_type: string;
  is_approved: boolean;
  rating: number;
  estate_id: string | null;
}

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

export default function NewVendorDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<VendorProfile | null>(null);
  const [estateName, setEstateName] = useState<string | null>(null);   // 👈 extra state
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchStats();

      const timer = setInterval(() => {
        setCurrentTime(new Date());
      }, 60000);

      return () => clearInterval(timer);
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      // 1️⃣ get vendor profile
      const { data, error } = await supabase
        .from('vendor_profiles')
        .select('business_name, business_type, is_approved, rating, estate_id')
        .eq('user_id', user?.id)
        .single();

      if (error) throw error;
      setProfile(data);

      // 2️⃣ if vendor is mapped to an estate, fetch estate name
      if (data?.estate_id) {
        const { data: estateRow, error: estateErr } = await supabase
          .from('estates')
          .select('name, location')
          .eq('id', data.estate_id)
          .single();

        if (!estateErr && estateRow) {
          // show "Royal Suburbs - Tsavo" or "Nyayo Estate (Embakasi)"
          const label = estateRow.location
            ? `${estateRow.name} • ${estateRow.location}`
            : estateRow.name;
          setEstateName(label);
        }
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];

      const { data: ordersData } = await supabase
        .from('orders')
        .select('status, total_amount, created_at')
        .eq('vendor_id', user?.id);

      const { data: productsData } = await supabase
        .from('products')
        .select('stock_quantity, low_stock_threshold, track_inventory')
        .eq('vendor_id', user?.id);

      const { data: reviewsData } = await supabase
        .from('reviews')
        .select('rating, created_at')
        .eq('vendor_id', user?.id);

      const todayOrders = ordersData?.filter(o =>
        o.created_at.startsWith(today)
      ) || [];

      const completedToday = todayOrders.filter(o => o.status === 'delivered');
      const activeOrders = ordersData?.filter(o =>
        ['pending', 'accepted', 'preparing', 'ready', 'out_for_delivery'].includes(o.status)
      ) || [];

      const todayRevenue = completedToday.reduce((sum, o) => sum + Number(o.total_amount), 0);

      const lowStockItems = productsData?.filter(p =>
        p.track_inventory && p.stock_quantity <= p.low_stock_threshold
      ).length || 0;

      const avgRating = reviewsData && reviewsData.length > 0
        ? reviewsData.reduce((sum, r) => sum + r.rating, 0) / reviewsData.length
        : 0;

      setStats({
        todayOrders: todayOrders.length,
        todayRevenue,
        activeOrders: activeOrders.length,
        completedOrders: completedToday.length,
        newCustomers: 5,
        avgOrderValue: todayOrders.length > 0 ? todayRevenue / todayOrders.length : 0,
        rating: avgRating,
        totalReviews: reviewsData?.length || 0,
        lowStockItems,
        pendingReviews: 2,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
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
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* LEFT */}
            <div className="flex items-center gap-4">
              <Store className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2 flex-wrap">
                  {profile?.business_name ?? 'My Store'}
                  {/* estate tag */}
                  {estateName && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                      📍 {estateName}
                    </span>
                  )}
                </h1>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge variant={isOpen ? 'default' : 'secondary'} className="text-xs">
                    {isOpen ? '🟢 OPEN NOW' : '🔴 CLOSED'}
                  </Badge>
                  {profile?.business_type && (
                    <span className="text-xs text-gray-500">
                      {profile.business_type}
                    </span>
                  )}
                  <span className="text-xs text-gray-500">
                    {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="h-5 w-5" />
                {stats && (stats.lowStockItems + stats.pendingReviews) > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
                )}
              </Button>
              <Button variant="ghost" size="icon">
                <MessageSquare className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button onClick={signOut} variant="outline" size="sm">
                Sign Out
              </Button>
            </div>
          </div>

          {/* quick actions */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/categories')}>
              <Store className="h-4 w-4" />
              Categories
            </Button>
            <Button size="sm" className="gap-2" onClick={() => navigate('/vendor/products')}>
              <Package className="h-4 w-4" />
              Products
            </Button>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/orders')}>
              <ShoppingBag className="h-4 w-4" />
              Active Orders: {stats?.activeOrders || 0}
            </Button>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/communications')}>
              <MessageSquare className="h-4 w-4" />
              Messages
            </Button>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/marketing')}>
              <Megaphone className="h-4 w-4" />
              Send Campaign
            </Button>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/analytics')}>
              <BarChart3 className="h-4 w-4" />
              View Analytics
            </Button>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/customers')}>
              <Users className="h-4 w-4" />
              Customers
            </Button>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => navigate('/vendor/dashboard')}>
              <Store className="h-4 w-4" />
              Dashboard
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => navigate('/vendor/staff')}
            >
              <Users className="h-4 w-4" />
              Staff
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {stats && <DashboardMetrics stats={stats} />}
        <ActiveOrdersPanel vendorId={user?.id || ''} />
        <div className="grid gap-6 lg:grid-cols-2">
          <PerformanceChart vendorId={user?.id || ''} />
          <TopProducts vendorId={user?.id || ''} />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <RecentReviews vendorId={user?.id || ''} />
          <BusinessInsights />
        </div>
      </main>

      {showNotifications && (
        <NotificationPanel
          onClose={() => setShowNotifications(false)}
          vendorId={user?.id || ''}
        />
      )}
    </div>
  );
}
