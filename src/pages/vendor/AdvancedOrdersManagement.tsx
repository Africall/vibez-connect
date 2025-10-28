import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Search, Filter, Download, Printer, Settings,
  Clock, CheckCircle, XCircle, Truck, Package, ArrowLeft
} from 'lucide-react';

interface Order {
  id: string;
  order_number: string;
  status: string;
  total_amount: number;
  delivery_address: string;
  customer_notes: string | null;
  payment_status: string;
  created_at: string;
  customers: {
    first_name: string | null;
    last_name: string | null;
    phone: string;
  };
  order_items: Array<{
    product_name: string;
    quantity: number;
    subtotal: number;
  }>;
}

export default function AdvancedOrdersManagement() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('today');

  useEffect(() => {
    if (user) {
      fetchOrders();

      const channel = supabase
        .channel('orders-changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'orders',
            filter: `vendor_id=eq.${user.id}`
          },
          () => {
            fetchOrders();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      let query = supabase
        .from('orders')
        .select(`
          *,
          customers (first_name, last_name, phone),
          order_items (product_name, quantity, subtotal)
        `)
        .eq('vendor_id', user?.id)
        .order('created_at', { ascending: false });

      if (dateFilter === 'today') {
        const today = new Date().toISOString().split('T')[0];
        query = query.gte('created_at', `${today}T00:00:00`);
      }

      const { data, error } = await query;

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusCounts = () => {
    return {
      new: orders.filter(o => o.status === 'pending').length,
      preparing: orders.filter(o => o.status === 'preparing').length,
      ready: orders.filter(o => o.status === 'ready').length,
      delivering: orders.filter(o => o.status === 'out_for_delivery').length,
      completed: orders.filter(o => o.status === 'delivered').length,
    };
  };

  const filterOrders = () => {
    let filtered = orders;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(o => o.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(o =>
        o.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        `${o.customers?.first_name} ${o.customers?.last_name}`.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const counts = getStatusCounts();
  const filteredOrders = filterOrders();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/vendor/dashboard')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">ORDERS MANAGEMENT</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">📊 REAL-TIME STATISTICS</h2>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-5 gap-4">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-blue-700">{counts.new}</div>
                  <div className="text-sm text-blue-600 mt-1">NEW</div>
                  {counts.new > 0 && (
                    <div className="text-xs text-blue-500 mt-1">+2 new</div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-orange-200">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-orange-700">{counts.preparing}</div>
                  <div className="text-sm text-orange-600 mt-1">PREPARING</div>
                  <div className="text-xs text-orange-500 mt-1">🔄 live</div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-700">{counts.ready}</div>
                  <div className="text-sm text-green-600 mt-1">READY</div>
                  <div className="text-xs text-green-500 mt-1">⚡ fast</div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-purple-700">{counts.delivering}</div>
                  <div className="text-sm text-purple-600 mt-1">DELIVERING</div>
                  <div className="text-xs text-purple-500 mt-1">🚴 live</div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50 border-gray-200">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-gray-700">{counts.completed}</div>
                  <div className="text-sm text-gray-600 mt-1">COMPLETED</div>
                  <div className="text-xs text-gray-500 mt-1">{dateFilter}</div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by Order ID, Customer, Item..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Printer className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="all" onValueChange={setStatusFilter}>
          <TabsList className="w-full justify-start bg-white border">
            <TabsTrigger value="all" className="gap-2">
              📅 All Orders <Badge variant="secondary">{orders.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="pending" className="gap-2">
              🆕 New <Badge variant="secondary">{counts.new}</Badge>
            </TabsTrigger>
            <TabsTrigger value="preparing" className="gap-2">
              👨‍🍳 Preparing <Badge variant="secondary">{counts.preparing}</Badge>
            </TabsTrigger>
            <TabsTrigger value="ready" className="gap-2">
              ✅ Ready <Badge variant="secondary">{counts.ready}</Badge>
            </TabsTrigger>
            <TabsTrigger value="out_for_delivery" className="gap-2">
              🚴 Delivering <Badge variant="secondary">{counts.delivering}</Badge>
            </TabsTrigger>
            <TabsTrigger value="delivered" className="gap-2">
              ✓ Completed <Badge variant="secondary">{counts.completed}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={statusFilter} className="space-y-4 mt-4">
            {filteredOrders.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-gray-500">
                  No orders found
                </CardContent>
              </Card>
            ) : (
              filteredOrders.map(order => {
                const customerName = order.customers?.first_name
                  ? `${order.customers.first_name} ${order.customers.last_name || ''}`.trim()
                  : 'Customer';

                return (
                  <Card key={order.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-semibold">#{order.order_number}</h3>
                            <Badge>
                              {order.status.replace('_', ' ').toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="bg-green-50">
                              ✓ {order.payment_status.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">
                            {new Date(order.created_at).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">
                            KES {Number(order.total_amount).toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm font-medium text-gray-600 mb-1">Customer</p>
                          <p className="font-medium">{customerName}</p>
                          <p className="text-sm text-gray-600">{order.customers?.phone}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600 mb-1">Delivery Address</p>
                          <p className="text-sm">{order.delivery_address}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-600 mb-2">Items</p>
                        <div className="space-y-1">
                          {order.order_items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>{item.product_name} x{item.quantity}</span>
                              <span className="font-medium">KES {Number(item.subtotal).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {order.customer_notes && (
                        <div className="bg-amber-50 border border-amber-200 rounded p-3 mb-4">
                          <p className="text-sm"><span className="font-medium">Special Instructions:</span> {order.customer_notes}</p>
                        </div>
                      )}

                      <div className="flex gap-2 pt-4 border-t">
                        <Button size="sm">View Details</Button>
                        <Button size="sm" variant="outline">Message Customer</Button>
                        <Button size="sm" variant="outline">Print Receipt</Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
