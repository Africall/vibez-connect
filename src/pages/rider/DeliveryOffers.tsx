import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { MapPin, Clock, DollarSign, Package } from 'lucide-react';

interface DeliveryOffer {
  id: string;
  order_id: string;
  pickup_location: string;
  delivery_location: string;
  distance_km: number;
  estimated_time: number;
  delivery_fee: number;
  created_at: string;
  orders: {
    total_amount: number;
    delivery_address: string;
  };
}

interface DeliveryOffersProps {
  riderId: string;
}

export default function DeliveryOffers({ riderId }: DeliveryOffersProps) {
  const [offers, setOffers] = useState<DeliveryOffer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();

    // Subscribe to real-time offers
    const channel = supabase
      .channel('delivery-offers')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'delivery_offers',
          filter: `rider_id=eq.${riderId}`
        },
        () => {
          fetchOffers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [riderId]);

  const fetchOffers = async () => {
    try {
      const { data, error } = await supabase
        .from('delivery_offers')
        .select(`
          *,
          orders (
            total_amount,
            delivery_address
          )
        `)
        .eq('rider_id', riderId)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOffers(data || []);
    } catch (error) {
      console.error('Error fetching offers:', error);
    } finally {
      setLoading(false);
    }
  };

  const acceptOffer = async (offerId: string) => {
    try {
      const { error } = await supabase
        .from('delivery_offers')
        .update({ status: 'accepted' })
        .eq('id', offerId);

      if (error) throw error;
      toast.success('Delivery offer accepted!');
      fetchOffers();
    } catch (error) {
      console.error('Error accepting offer:', error);
      toast.error('Failed to accept offer');
    }
  };

  const declineOffer = async (offerId: string) => {
    try {
      const { error } = await supabase
        .from('delivery_offers')
        .update({ status: 'declined' })
        .eq('id', offerId);

      if (error) throw error;
      toast.success('Delivery offer declined');
      fetchOffers();
    } catch (error) {
      console.error('Error declining offer:', error);
      toast.error('Failed to decline offer');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {offers.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Delivery Offers</h3>
            <p className="text-gray-600">
              New delivery offers will appear here when available. Stay online to receive offers!
            </p>
          </CardContent>
        </Card>
      ) : (
        offers.map((offer) => (
          <Card key={offer.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Delivery Offer #{offer.id.slice(0, 8)}</CardTitle>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  KES {offer.delivery_fee}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Pickup:</span>
                    <span className="text-gray-600">{offer.pickup_location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Delivery:</span>
                    <span className="text-gray-600">{offer.delivery_location}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Distance:</span>
                    <span className="text-gray-600">{offer.distance_km} km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Est. Time:</span>
                    <span className="text-gray-600">{offer.estimated_time} min</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Order Value:</span>
                    <span className="text-gray-600">KES {offer.orders.total_amount}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button
                  onClick={() => acceptOffer(offer.id)}
                  className="flex-1"
                >
                  Accept Offer
                </Button>
                <Button
                  onClick={() => declineOffer(offer.id)}
                  variant="outline"
                  className="flex-1"
                >
                  Decline
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
