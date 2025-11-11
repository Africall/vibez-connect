import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Store, 
  Building2, 
  Bike, 
  Clock,
  LogOut,
  UserCog,
  CheckCircle,
  XCircle,
  MessageSquare,
  ShoppingCart
} from 'lucide-react';

export default function AdminDashboard() {
  const { signOut, user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeVendors: 0,
    approvedEstates: 0,
    activeRiders: 0,
    pendingVendors: 0,
    pendingEstates: 0,
    pendingRiders: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Get total users from user_roles
      const { count: totalUsers } = await supabase
        .from('user_roles')
        .select('*', { count: 'exact', head: true });

      // Get vendor stats
      const { count: activeVendors } = await supabase
        .from('vendor_profiles')
        .select('*', { count: 'exact', head: true })
        .eq('is_approved', true)
        .eq('is_active', true);

      const { count: pendingVendors } = await supabase
        .from('vendor_profiles')
        .select('*', { count: 'exact', head: true })
        .eq('is_approved', false);

      // Get estate stats
      const { count: approvedEstates } = await supabase
        .from('estates')
        .select('*', { count: 'exact', head: true })
        .eq('is_approved', true)
        .eq('is_active', true);

      const { count: pendingEstates } = await supabase
        .from('estates')
        .select('*', { count: 'exact', head: true })
        .eq('is_approved', false);

      // Get rider stats
      const { count: activeRiders } = await supabase
        .from('rider_profiles')
        .select('*', { count: 'exact', head: true })
        .eq('is_approved', true)
        .eq('is_active', true);

      const { count: pendingRiders } = await supabase
        .from('rider_profiles')
        .select('*', { count: 'exact', head: true })
        .eq('is_approved', false);

      setStats({
        totalUsers: totalUsers || 0,
        activeVendors: activeVendors || 0,
        approvedEstates: approvedEstates || 0,
        activeRiders: activeRiders || 0,
        pendingVendors: pendingVendors || 0,
        pendingEstates: pendingEstates || 0,
        pendingRiders: pendingRiders || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const totalPending = stats.pendingVendors + stats.pendingEstates + stats.pendingRiders;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => navigate('/admin/inbox')}>
              Inbox
            </Button>
            <Button onClick={() => navigate('/admin/live-chat-assign')} variant="outline">
              Assign Chats
            </Button>
            <Button onClick={signOut} variant="outline">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeVendors}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved Estates</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.approvedEstates}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Riders</CardTitle>
              <Bike className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeRiders}</div>
            </CardContent>
          </Card>
        </div>

        {totalPending > 0 && (
          <Card className="mb-8 border-amber-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-500" />
                Pending Approvals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-amber-500 mb-4">{totalPending}</div>
              <div className="space-y-2">
                {stats.pendingVendors > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pending Vendors</span>
                    <span className="font-semibold">{stats.pendingVendors}</span>
                  </div>
                )}
                {stats.pendingEstates > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pending Estates</span>
                    <span className="font-semibold">{stats.pendingEstates}</span>
                  </div>
                )}
                {stats.pendingRiders > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pending Riders</span>
                    <span className="font-semibold">{stats.pendingRiders}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/users">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCog className="h-5 w-5" />
                  User Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Manage user accounts and role assignments
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/vendor-approvals">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-5 w-5" />
                  Vendor Approvals
                  {stats.pendingVendors > 0 && (
                    <span className="ml-auto text-xs bg-amber-500 text-white px-2 py-1 rounded-full">
                      {stats.pendingVendors}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Review and approve vendor applications
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/estate-approvals">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Estate Approvals
                  {stats.pendingEstates > 0 && (
                    <span className="ml-auto text-xs bg-amber-500 text-white px-2 py-1 rounded-full">
                      {stats.pendingEstates}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Review and approve estate registrations
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/estates">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Estate Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Manage approved estates and their settings
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/rider-approvals">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bike className="h-5 w-5" />
                  Rider Approvals
                  {stats.pendingRiders > 0 && (
                    <span className="ml-auto text-xs bg-amber-500 text-white px-2 py-1 rounded-full">
                      {stats.pendingRiders}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Review and approve rider applications
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/live-chat-assign">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Chat Assignment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Assign unassigned support chats to admins
                </p>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link to="/admin/manage-mtaaloop-mart">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  MtaaLoop Mart
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Manage products in the MtaaLoop Mart
                </p>
              </CardContent>
            </Link>
          </Card>
        </div>
      </main>
    </div>
  );
}
