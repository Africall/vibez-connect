import { supabase } from '../integrations/supabase/client';

export async function fetchDeliveryOffers() {
  const { data, error } = await supabase
    .from("delivery_offer")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function acceptDeliveryOffer(offerId: string) {
  // 1. get current user
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData.user) throw userErr;

  // 2. get the offer to know delivery_id
  const { data: offer, error: offerErr } = await supabase
    .from("delivery_offer")
    .select("*")
    .eq("id", offerId)
    .maybeSingle();
  if (offerErr) throw offerErr;
  if (!offer) throw new Error("Offer not found");

  // 3. assign delivery to this rider and mark as 'assigned'
  const { error: updErr } = await supabase
    .from("delivery_order")
    .update({
      rider_id: userData.user.id,
      status: "assigned",
      accepted_at: new Date().toISOString(),
    })
    .eq("id", offer.delivery_id);
  if (updErr) throw updErr;

  // 4. remove the offer (optional) so other riders can't take it
  await supabase.from("delivery_offer").delete().eq("id", offerId);

  return true;
}
