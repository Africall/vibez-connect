import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { ArrowLeft, Users, Shield, Mail, Phone, PlusCircle } from 'lucide-react';
import StaffFormDialog from '@/components/vendor/staff/StaffFormDialog';

interface VendorProfile {
  id: string;
  business_name: string;
}

interface VendorStaff {
  id: string;
  staff_name: string | null;
  staff_email: string | null;
  is_active: boolean;
  created_at: string;
}

export default function VendorStaffPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState<VendorProfile | null>(null);
  const [staff, setStaff] = useState<VendorStaff[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user) {
      loadVendorAndStaff();
    }
  }, [user]);

  const loadVendorAndStaff = async () => {
    try {
      // 1) get vendor_profile for logged in vendor
      const { data: vendorRow, error: vErr } = await supabase
        .from('vendor_profiles')
        .select('id, business_name')
        .eq('user_id', user?.id)
        .single();

      if (vErr) throw vErr;
      setVendor(vendorRow);

      // 2) get staff for this vendor
      const { data: staffRows, error: sErr } = await supabase
        .from('vendor_staff')
        .select('id, staff_name, staff_email, is_active, created_at')
        .eq('vendor_id', vendorRow.id)
        .order('created_at', { ascending: false });

      if (sErr) throw sErr;
      setStaff(staffRows || []);
    } catch (err: any) {
      console.error(err);
      toast.error('Failed to load staff');
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (row: VendorStaff) => {
    try {
      const { error } = await supabase
        .from('vendor_staff')
        .update({ is_active: !row.is_active })
        .eq('id', row.id);

      if (error) throw error;
      toast.success('Staff updated');
      loadVendorAndStaff();
    } catch (err: any) {
      toast.error('Failed to update staff', { description: err.message });
    }
  };

  const filtered = staff.filter((s) => {
    if (!search) return true;
    const t = search.toLowerCase();
    return (
      (s.staff_name || '').toLowerCase().includes(t) ||
      (s.staff_email || '').toLowerCase().includes(t)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/vendor/dashboard')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                Staff & Team
                <Badge variant="secondary">{filtered.length}</Badge>
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage accounts that can log in for {vendor?.business_name}
              </p>
            </div>
          </div>
          <Button onClick={() => setShowDialog(true)}>
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Staff
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* top stat cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Staff</p>
                <p className="text-3xl font-bold">{staff.length}</p>
              </div>
              <Users className="h-10 w-10 text-primary" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-3xl font-bold">{staff.filter((s) => s.is_active).length}</p>
              </div>
              <Shield className="h-10 w-10 text-green-500" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending / Inactive</p>
                <p className="text-3xl font-bold">{staff.filter((s) => !s.is_active).length}</p>
              </div>
              <Shield className="h-10 w-10 text-amber-500" />
            </CardContent>
          </Card>
        </div>

        {/* search */}
        <div className="flex gap-3">
          <Input
            placeholder="Search staff by name or email."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-md"
          />
        </div>

        {/* list */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <Card key={member.id} className="hover:shadow-md transition-all">
              <CardHeader className="flex flex-row items-start justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {member.staff_name || 'Unnamed Staff'}
                    {member.is_active ? (
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground">
                        Inactive
                      </Badge>
                    )}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">{'staff'}</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {member.staff_email || 'No email'}
                </div>
                <p className="text-xs text-muted-foreground">
                  Added {new Date(member.created_at).toLocaleString()}
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={member.is_active ? 'outline' : 'default'}
                    onClick={() => toggleActive(member)}
                  >
                    {member.is_active ? 'Disable' : 'Activate'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <Card className="p-10 text-center text-muted-foreground">
            No staff yet. Click “Add Staff” to create the first one.
          </Card>
        )}
      </main>

      {showDialog && vendor && (
        <StaffFormDialog
          vendorId={vendor.id}
          onClose={() => setShowDialog(false)}
          onSuccess={() => {
            setShowDialog(false);
            loadVendorAndStaff();
          }}
        />
      )}
    </div>
  );
}
