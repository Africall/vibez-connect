// src/lib/claimVendorStaff.ts
import { supabase } from "@/integrations/supabase/client";

export async function claimVendorStaff() {
  const { data: { user }, error: userErr } = await supabase.auth.getUser();
  if (userErr || !user) return;

  // find unclaimed staff row with this email
  const { data: staffRow, error: staffErr } = await supabase
    .from("vendor_staff")
    .select("id")
    .eq("staff_email", user.email!)
    .is("auth_user_id", null)
    .maybeSingle();

  if (staffErr || !staffRow) return;

  // attach this auth user to that staff record
  await supabase
    .from("vendor_staff")
    .update({ auth_user_id: user.id })
    .eq("id", staffRow.id);
}
