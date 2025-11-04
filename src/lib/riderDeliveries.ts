import { supabase } from '../integrations/supabase/client';

// NOTE: This rider flow uses `deliveries` (orders → deliveries).
// Do NOT use `delivery_order` here. That is a separate workflow.

export interface AvailableDelivery {
  id: string;
  status: string;
  order_id: string;
  created_at: string;
  orders: {
    id: string;
    order_number: string;
    delivery_address: string;
    customer: {
      first_name: string | null;
      last_name: string | null;
      phone: string;
      email: string;
    };
    vendor: {
      business_name: string;
      business_phone: string;
    };
  };
}

export interface ActiveDelivery {
  id: string;
  status: string;
  created_at: string;
  orders: {
    id: string;
    order_number: string;
    status: string;
    total_amount: number;
    delivery_address: string;
    customer_notes: string | null;
    created_at: string;
    customer: {
      first_name: string | null;
      last_name: string | null;
      phone: string;
      email: string;
    };
    order_items: Array<{
      product_name: string;
      quantity: number;
    }>;
    vendor: {
      business_name: string;
      business_phone: string;
    };
  };
}

export async function fetchAvailableDeliveries(): Promise<AvailableDelivery[]> {
  const { data, error } = await supabase
    .from("deliveries")
    .select(`
      id,
      status,
      order_id,
      created_at,
      orders (
        id,
        order_number,
        delivery_address,
        customer:app_users (
          first_name,
          last_name,
          phone,
          email
        ),
        vendor:vendor_profiles (
          business_name,
          business_phone
        )
      )
    `)
    .eq("status", "pending")
    .is("rider_id", null)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function fetchActiveDeliveries(riderProfileId: string): Promise<ActiveDelivery[]> {
  const { data, error } = await supabase
    .from("deliveries")
    .select(`
      id,
      status,
      created_at,
      orders (
        id,
        order_number,
        status,
        total_amount,
        delivery_address,
        customer_notes,
        created_at,
        customer:app_users (
          first_name,
          last_name,
          phone,
          email
        ),
        order_items (
          product_name,
          quantity
        ),
        vendor:vendor_profiles (
          business_name,
          business_phone
        )
      )
    `)
    .eq("rider_id", riderProfileId)
    .in("status", ["assigned", "picked"])
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function acceptDelivery(deliveryId: string): Promise<void> {
  // 1. Get current user
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData.user) throw new Error("Not authenticated");

  // 2. Get rider profile
  const { data: riderProfile, error: riderErr } = await supabase
    .from("rider_profiles")
    .select("id")
    .eq("user_id", userData.user.id)
    .single();

  if (riderErr || !riderProfile) throw new Error("Rider profile not found");

  // 3. Update delivery to assign to this rider
  const { error: updateErr } = await supabase
    .from("deliveries")
    .update({
      rider_id: riderProfile.id,
      status: "assigned"
    })
    .eq("id", deliveryId);

  if (updateErr) throw updateErr;
}

export async function updateDeliveryStatus(deliveryId: string, nextStatus: string): Promise<void> {
  // Update delivery status
  // The database trigger will automatically sync the order status
  const { error } = await supabase
    .from("deliveries")
    .update({ status: nextStatus })
    .eq("id", deliveryId);

  if (error) throw error;
}

export async function getRiderProfileId(): Promise<string> {
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData.user) throw new Error("Not authenticated");

  const { data: riderProfile, error: riderErr } = await supabase
    .from("rider_profiles")
    .select("id")
    .eq("user_id", userData.user.id)
    .single();

  if (riderErr || !riderProfile) throw new Error("Rider profile not found");
  return riderProfile.id;
}
