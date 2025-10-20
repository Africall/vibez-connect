import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Home, Store, Users, LogOut } from 'lucide-react';

interface Estate {
  name: string;
  location: string;
  total_units: number;
  is_approved: boolean;
}

export default function EstateDashboard() {
  const { signOut, user } = useAuth();
  const [estate, setEstate] = useState<Estate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchEstate();
    }
  }, [user]);

  const fetchEstate = async () => {
    try {
      const { data, error } = await supabase
        .from('estates')
        .select('name, location, total_units, is_approved')
        .eq('manager_id', user?.id)
        .single();

      if (error) throw error;
      setEstate(data);
    } catch (error) {
      console.error('Error fetching estate:', error);
    } finally {
      setLoading(false);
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
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Building2 className="h-6 w-6" />
              {estate?.name}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={estate?.is_approved ? 'default' : 'secondary'}>
                {estate?.is_approved ? 'Approved' : 'Pending Approval'}
              </Badge>
              <p className="text-sm text-muted-foreground">{estate?.location}</p>
            </div>
          </div>
          <Button onClick={signOut} variant="outline">
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Units</CardTitle>
              <Home className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estate?.total_units || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Residents</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>
        </div>

        {!estate?.is_approved && (
          <Card className="border-amber-500">
            <CardHeader>
              <CardTitle className="text-amber-500">Pending Approval</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Your estate registration is currently under review. You'll be notified once approved
                and can start managing your estate operations.
              </p>
            </CardContent>
          </Card>
        )}

        {estate?.is_approved && (
          <Card>
            <CardHeader>
              <CardTitle>Estate Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Button variant="outline" className="justify-start">
                  <Store className="mr-2 h-4 w-4" />
                  Manage Vendors
                </Button>
                <Button variant="outline" className="justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  View Residents
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
