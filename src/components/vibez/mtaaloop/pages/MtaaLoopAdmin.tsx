import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, AlertTriangle, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MtaaLoopHeader from '../MtaaLoopHeader';
import MtaaLoopFooter from '../MtaaLoopFooter';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Report {
  id: string;
  reporter_id: string;
  reported_id: string;
  reason: string;
  status: string;
  created_at: string;
  reporter_name?: string;
  reported_name?: string;
}

interface UserStats {
  total_users: number;
  online_users: number;
  total_matches: number;
  pending_reports: number;
}

const MtaaLoopAdmin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [stats, setStats] = useState<UserStats>({
    total_users: 0,
    online_users: 0,
    total_matches: 0,
    pending_reports: 0
  });
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please log in');
        navigate('/vibez/mtaaloop/login');
        return;
      }

      // Check if user is admin
      const { data: isAdminData } = await supabase.rpc('has_role', { 
        _user_id: user.id, 
        _role: 'admin' 
      });

      if (!isAdminData) {
        toast.error('Admin access required');
        navigate('/vibez/mtaaloop/dashboard');
        return;
      }

      setIsAdmin(true);
      await fetchStats();
      await fetchReports();
    } catch (error) {
      console.error('Error checking admin access:', error);
      navigate('/vibez/mtaaloop/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      // Fetch total users
      const { count: totalUsers } = await supabase
        .from('mtaaloop_profiles')
        .select('*', { count: 'exact', head: true });

      // Fetch online users
      const { count: onlineUsers } = await supabase
        .from('mtaaloop_profiles')
        .select('*', { count: 'exact', head: true })
        .eq('is_online', true);

      // Fetch total matches
      const { count: totalMatches } = await supabase
        .from('matches')
        .select('*', { count: 'exact', head: true });

      // Fetch pending reports
      const { count: pendingReports } = await supabase
        .from('mtaaloop_reports')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      setStats({
        total_users: totalUsers || 0,
        online_users: onlineUsers || 0,
        total_matches: totalMatches || 0,
        pending_reports: pendingReports || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchReports = async () => {
    try {
      const { data } = await supabase
        .from('mtaaloop_reports')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (data) {
        setReports(data);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleReportAction = async (reportId: string, action: 'resolved' | 'dismissed') => {
    try {
      const { error } = await supabase
        .from('mtaaloop_reports')
        .update({ status: action })
        .eq('id', reportId);

      if (error) throw error;
      toast.success(`Report ${action}`);
      fetchReports();
      fetchStats();
    } catch (error) {
      toast.error('Failed to update report');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-mtaaloop-coral" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <MtaaLoopHeader showBackArrow={true} />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="w-8 h-8 text-mtaaloop-coral" />
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Users className="w-4 h-4" />
                Total Users
              </div>
              <div className="text-3xl font-bold text-foreground">{stats.total_users}</div>
            </div>

            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <div className="w-2 h-2 rounded-full bg-mtaaloop-online" />
                Online Now
              </div>
              <div className="text-3xl font-bold text-mtaaloop-online">{stats.online_users}</div>
            </div>

            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <CheckCircle className="w-4 h-4" />
                Total Matches
              </div>
              <div className="text-3xl font-bold text-mtaaloop-teal">{stats.total_matches}</div>
            </div>

            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <AlertTriangle className="w-4 h-4" />
                Pending Reports
              </div>
              <div className="text-3xl font-bold text-destructive">{stats.pending_reports}</div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="reports" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>

            <TabsContent value="reports" className="mt-6">
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                  <h2 className="font-semibold text-foreground">Recent Reports</h2>
                </div>

                {reports.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No reports to review</p>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {reports.map((report) => (
                      <div key={report.id} className="p-4 flex items-center justify-between">
                        <div>
                          <div className="font-medium text-foreground">{report.reason}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(report.created_at).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {report.status === 'pending' ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleReportAction(report.id, 'resolved')}
                                className="text-mtaaloop-teal border-mtaaloop-teal/30"
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Resolve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleReportAction(report.id, 'dismissed')}
                                className="text-muted-foreground"
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Dismiss
                              </Button>
                            </>
                          ) : (
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              report.status === 'resolved' 
                                ? 'bg-mtaaloop-teal/10 text-mtaaloop-teal'
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {report.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="users" className="mt-6">
              <div className="bg-card border border-border rounded-xl p-8 text-center text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>User management coming soon</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <MtaaLoopFooter />
    </div>
  );
};

export default MtaaLoopAdmin;
