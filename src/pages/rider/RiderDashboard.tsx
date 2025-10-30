import { useEffect, useState } from 'react';
import { useRiderStore } from '../../store/riderStore';
import { useLocationTracking } from '../../hooks/useLocationTracking';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';
import { Switch } from '../../components/ui/switch';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Bike, Package, Star, TrendingUp, LogOut, MapPin, Activity, Settings, Wallet, BarChart3, Bell, MessageSquare, Sparkles, TrendingDown, DollarSign, Users, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import RiderActiveOrders from './RiderActiveOrders';
import RiderCommunications from './RiderCommunications';
import RiderCustomerManagement from './RiderCustomerManagement';
import RiderAnalytics from './RiderAnalytics';
import RiderBusinessInsights from './RiderBusinessInsights';
import RiderNotifications from './RiderNotifications';
import { useAuth } from '../../hooks/useAuth';

export default function RiderDashboard() {
  const { user, signOut } = useAuth();
  const {
    status,
    currentLocation,
    activeDelivery,
    todaysEarnings,
    todaysDeliveries,
    weeklyEarnings,
    monthlyEarnings,
    isLocationTrackingEnabled,
    setLocationTrackingEnabled,
  } = useRiderStore();
  const { isTracking, startTracking, stopTracking } = useLocationTracking();
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeView, setActiveView] = useState<string | null>(null);

  useEffect(() => {
    // Initialize rider status if not set
    if (user && !status) {
      // Fetch rider profile and status from API
    }

    // Update time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, [user, status]);

  // Mock profile data for now
  const profile = {
    id: user?.id || '',
    full_name: 'John Doe',
    vehicle_type: 'motorcycle',
    is_approved: true,
    rating: 4.8,
    total_deliveries: 156,
  };

  // Mock earnings data
  const earningsData = [
    { day: 'Mon', earnings: 1200 },
    { day: 'Tue', earnings: 1500 },
    { day: 'Wed', earnings: 1800 },
    { day: 'Thu', earnings: 1400 },
    { day: 'Fri', earnings: 2000 },
    { day: 'Sat', earnings: 2500 },
    { day: 'Sun', earnings: 2200 },
  ];

  // Mock stats for enhanced metrics
  const stats = {
    todayDeliveries: todaysDeliveries,
    todayEarnings: todaysEarnings,
    activeDeliveries: activeDelivery ? 1 : 0,
    completedDeliveries: 12,
    weeklyEarnings: weeklyEarnings,
    monthlyEarnings: monthlyEarnings,
    rating: profile.rating,
    totalDeliveries: profile.total_deliveries,
    pendingDeliveries: 3,
    lowBattery: status?.batteryPct && status.batteryPct < 20,
  };

  const handleOnlineToggle = (online: boolean) => {
    // TODO: Update rider status in store and database
    console.log('Toggle online:', online);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Bike className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {profile.full_name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={status?.online ? 'default' : 'secondary'} className="text-xs">
                    {status?.online ? '🟢 ONLINE' : '🔴 OFFLINE'}
                  </Badge>
                  <span className="text-xs text-gray-500">
                    {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setActiveView(activeView === 'notifications' ? null : 'notifications')}
              >
                <Bell className="h-5 w-5" />
                {stats && (stats.pendingDeliveries + (stats.lowBattery ? 1 : 0)) > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setActiveView(activeView === 'communications' ? null : 'communications')}
              >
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

          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
            <Button size="sm" className="gap-2">
              <Package className="h-4 w-4" />
              Available Deliveries
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Active: {stats.activeDeliveries}
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <Wallet className="h-4 w-4" />
              Earnings: KES {stats.todayEarnings}
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Performance
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <MapPin className="h-4 w-4" />
              Location: {isTracking ? 'Tracking' : 'Off'}
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <Activity className="h-4 w-4" />
              Status
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <Alert className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <AlertTitle className="text-blue-900 font-semibold">
            🎉 Enhanced Rider Portal Available!
          </AlertTitle>
          <AlertDescription className="text-blue-800">
            <p className="mb-3">
              We've built a comprehensive rider dashboard with advanced features including:
            </p>
            <ul className="list-disc list-inside space-y-1 mb-3">
              <li>Real-time delivery offers and tracking</li>
              <li>GPS location monitoring and background tracking</li>
              <li>Advanced earnings analytics and goals</li>
              <li>Wallet management and MPesa payouts</li>
              <li>Performance metrics and achievements</li>
            </ul>
            <Button className="mt-2" size="sm">
              Explore New Features →
            </Button>
          </AlertDescription>
        </Alert>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Today's Deliveries
              </CardTitle>
              <Package className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.todayDeliveries}</div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <p className="text-xs text-green-600 font-medium">
                  15% from yesterday
                </p>
              </div>
              <div className="mt-3 pt-3 border-t flex items-center justify-between text-sm">
                <span className="text-gray-600">Active: {stats.activeDeliveries}</span>
                <span className="text-gray-600">Completed: {stats.completedDeliveries}</span>
              </div>
              <Button variant="link" className="w-full mt-2 text-xs p-0 h-auto" size="sm">
                View All Deliveries →
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Today's Earnings
              </CardTitle>
              <DollarSign className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                KES {stats.todayEarnings.toLocaleString()}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <p className="text-xs text-green-600 font-medium">
                  8% from yesterday
                </p>
              </div>
              <div className="mt-3 pt-3 border-t">
                <p className="text-sm text-gray-600">
                  Weekly: KES {stats.weeklyEarnings.toLocaleString()}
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
                Performance Rating
              </CardTitle>
              <Star className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="text-3xl font-bold">
                  {stats.rating.toFixed(1)}
                </div>
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {stats.totalDeliveries} total deliveries
              </p>
              <div className="mt-3 pt-3 border-t">
                <p className="text-sm text-gray-600">
                  Monthly: KES {stats.monthlyEarnings.toLocaleString()}
                </p>
              </div>
              <Button variant="link" className="w-full mt-2 text-xs p-0 h-auto" size="sm">
                View Analytics →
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
                {stats.pendingDeliveries > 0 && (
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                      ⚠️
                    </Badge>
                    <span className="text-sm">{stats.pendingDeliveries} Pending Deliveries</span>
                  </div>
                )}
                {stats.lowBattery && (
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      🔋
                    </Badge>
                    <span className="text-sm">Low Battery ({status?.batteryPct}%)</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    ℹ️
                  </Badge>
                  <span className="text-sm">Location {isTracking ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
              <Button variant="link" className="w-full mt-3 text-xs p-0 h-auto" size="sm">
                View Details →
              </Button>
            </CardContent>
          </Card>
        </div>

<<<<<<< HEAD
        {!profile?.is_approved && (
          <Card className="border-amber-500">
=======
        {!profile.is_approved && (
          <Card className="border-amber-500 mb-8">
>>>>>>> f5e2bea (updated the app with all the required riders' frontend files)
            <CardHeader>
              <CardTitle className="text-amber-500">Pending Approval</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Your rider application is currently under review. You'll be notified once approved
                and can start accepting delivery requests.
              </p>
            </CardContent>
          </Card>
        )}

<<<<<<< HEAD
        {profile?.is_approved && (
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
              <TabsTrigger value="earnings">Earnings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Button variant="outline" className="justify-start">
                      <Package className="mr-2 h-4 w-4" />
                      Available Deliveries
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      View Earnings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="deliveries">
              <DeliveryManagement riderId={profile?.id || ''} />
            </TabsContent>

            <TabsContent value="earnings">
              <Card>
                <CardHeader>
                  <CardTitle>Earnings History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Earnings tracking coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
=======
        {profile.is_approved && (
          <>
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="active-orders">Active Orders</TabsTrigger>
                <TabsTrigger value="customers">Customers</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="insights">Insights</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4">
                        <Button variant="outline" className="justify-start">
                          <Package className="mr-2 h-4 w-4" />
                          View Available Deliveries
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <TrendingUp className="mr-2 h-4 w-4" />
                          View Earnings
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <Wallet className="mr-2 h-4 w-4" />
                          Wallet & Payouts
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Current Location</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {currentLocation ? (
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">
                            Lat: {currentLocation.lat.toFixed(6)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Lng: {currentLocation.lng.toFixed(6)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Accuracy: {currentLocation.accuracy ? `${currentLocation.accuracy}m` : 'N/A'}
                          </p>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">Location not available</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="active-orders">
                <RiderActiveOrders riderId={profile.id} />
              </TabsContent>

              <TabsContent value="customers">
                <RiderCustomerManagement />
              </TabsContent>

              <TabsContent value="analytics">
                <RiderAnalytics />
              </TabsContent>

              <TabsContent value="insights">
                <RiderBusinessInsights />
              </TabsContent>
            </Tabs>

            <Dialog open={activeView === 'communications'} onOpenChange={(open) => !open && setActiveView(null)}>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Communications</DialogTitle>
                </DialogHeader>
                <RiderCommunications />
              </DialogContent>
            </Dialog>

            <Dialog open={activeView === 'notifications'} onOpenChange={(open) => !open && setActiveView(null)}>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Notifications</DialogTitle>
                </DialogHeader>
                <RiderNotifications />
              </DialogContent>
            </Dialog>
          </>
>>>>>>> f5e2bea (updated the app with all the required riders' frontend files)
        )}
      </main>
    </div>
  );
}
