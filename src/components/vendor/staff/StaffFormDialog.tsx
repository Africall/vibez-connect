import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface StaffFormDialogProps {
  vendorId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export default function StaffFormDialog({ vendorId, onClose, onSuccess }: StaffFormDialogProps) {
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
        const { error } = await supabase.from('vendor_staff').insert([
        {
            vendor_id: vendorId,
            staff_name: staffName,
            staff_email: staffEmail,
        },
        ]);

        if (error) throw error;
        toast.success('Staff added');
        onSuccess();
    } catch (err: any) {
        toast.error('Failed to add staff', { description: err.message });
    } finally {
        setLoading(false);
    }
    };


  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add Staff Member</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="staffName">Full Name</Label>
            <Input
              id="staffName"
              value={staffName}
              onChange={(e) => setStaffName(e.target.value)}
              placeholder="e.g. Jane Wanjiru"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="staffEmail">Email (for login invite)</Label>
            <Input
              id="staffEmail"
              type="email"
              value={staffEmail}
              onChange={(e) => setStaffEmail(e.target.value)}
              placeholder="jane@example.com"
            />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Staff'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
