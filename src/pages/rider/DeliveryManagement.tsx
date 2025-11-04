import React from 'react';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { MapPin, Package } from 'lucide-react';

interface Delivery {
  id: string;
  order_id: string;
  status: string;
  pickup_time: string | null;
  delivery_time: string | null;
  delivery_fee: number;
  orders: {
    delivery_address: string;
    total_amount: number;
  };
}

interface DeliveryManagementProps {
  riderId: string;
}

export default function DeliveryManagement({ riderId }: DeliveryManagementProps) {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDeliveries = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('deliveries')
        .select(`
          *,
          orders (
            delivery_address,
            total_amount
          )
        `)
        .eq('rider_id', riderId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDeliveries(data || []);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error fetching deliveries:', error);
      } else {
        console.error('Error fetching deliveries:', error);
      }
    } finally {
      setLoading(false);
    }
  }, [riderId]);

  useEffect(() => {
    fetchDeliveries();
    // Subscribe to real-time updates
    const channel = supabase
      .channel('rider-deliveries')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'deliveries',
          filter: `rider_id=eq.${riderId}`
        },
        () => {
          fetchDeliveries();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [riderId, fetchDeliveries]);

  // Removed duplicate fetchDeliveries; now only useCallback version exists

  const updateDeliveryStatus = async (deliveryId: string, newStatus: string) => {
    try {
      const updates: Record<string, unknown> = { status: newStatus };
      if (newStatus === 'picked_up') {
        updates.pickup_time = new Date().toISOString();
      } else if (newStatus === 'delivered') {
        updates.delivery_time = new Date().toISOString();
      }

      const { error } = await supabase
        .from('deliveries')
        .update(updates)
        .eq('id', deliveryId);

      if (error) throw error;
      toast.success(`Delivery ${newStatus.replace('_', ' ')}`);
      fetchDeliveries();
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error('Failed to update delivery');
      } else {
        toast.error('Failed to update delivery');
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, 'secondary' | 'default'> = {
      assigned: 'secondary',
      picked_up: 'default',
      in_transit: 'default',
      delivered: 'default',
    };
    return <Badge variant={statusColors[status] || 'default'}>{status.replace('_', ' ').toUpperCase()}</Badge>;
  };

  const filterDeliveries = (status: string) => {
    if (status === 'active') {
      return deliveries.filter(d => ['assigned', 'picked_up', 'in_transit'].includes(d.status));
    }
    if (status === 'completed') {
      return deliveries.filter(d => d.status === 'delivered');
    }
    return deliveries;
  };

  if (loading) {
    return <div className="text-center py-8">Loading deliveries...</div>;
  }

  const activeDeliveries = filterDeliveries('active');
  const completedDeliveries = filterDeliveries('completed');

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Delivery Management</h2>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active ({activeDeliveries.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedDeliveries.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeDeliveries.map((delivery) => (
            <Card key={delivery.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Delivery #{delivery.id.slice(0, 8)}
                  </CardTitle>
                  {getStatusBadge(delivery.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium">Delivery Address</p>
                      <p className="text-sm text-muted-foreground">{delivery.orders.delivery_address}</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Order Amount:</span> KES {delivery.orders.total_amount}
                  </div>
                  <div>
                    <span className="font-medium">Delivery Fee:</span> KES {delivery.delivery_fee}
                  </div>
                </div>

                <div className="flex gap-2 flex-wrap">
                  {delivery.status === 'assigned' && (
                    <Button size="sm" onClick={() => updateDeliveryStatus(delivery.id, 'picked_up')}>
                      Mark as Picked Up
                    </Button>
                  )}
                  {delivery.status === 'picked_up' && (
                    <Button size="sm" onClick={() => updateDeliveryStatus(delivery.id, 'in_transit')}>
                      Start Delivery
                    </Button>
                  )}
                  {delivery.status === 'in_transit' && (
                    <Button size="sm" onClick={() => updateDeliveryStatus(delivery.id, 'delivered')}>
                      Mark as Delivered
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {activeDeliveries.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">No active deliveries</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedDeliveries.map((delivery) => (
            <Card key={delivery.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Delivery #{delivery.id.slice(0, 8)}</CardTitle>
                  {getStatusBadge(delivery.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <span className="font-medium">Address:</span> {delivery.orders.delivery_address}
                </div>
                <div>
                  <span className="font-medium">Earned:</span> KES {delivery.delivery_fee}
                </div>
                {delivery.delivery_time && (
                  <div>
                    <span className="font-medium">Completed:</span>{' '}
                    {new Date(delivery.delivery_time).toLocaleString()}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}

          {completedDeliveries.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">No completed deliveries yet</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
