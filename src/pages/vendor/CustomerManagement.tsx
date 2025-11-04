import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Search, Users, TrendingUp, Award, MessageSquare,
  Mail, Phone, Eye, ShoppingBag, DollarSign, ArrowLeft
} from 'lucide-react';
import CustomerDetailPanel from '@/components/vendor/customer/CustomerDetailPanel';
import CustomerSegments from '@/components/vendor/customer/CustomerSegments';

interface Customer {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string;
  phone: string;
  created_at: string;
  order_count: number;
  total_spent: number;
  avg_order_value: number;
  last_order_date: string | null;
  segment: string;
  address?: string;
}

export default function CustomerManagement() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [showSegments, setShowSegments] = useState(false);

<<<<<<< HEAD
  useEffect(() => {
    if (user) {
      fetchCustomers();
    }
  }, [user]);

  const fetchCustomers = async () => {
    setLoading(true);
=======
  const fetchCustomers = React.useCallback(async () => {
>>>>>>> 15a35229fb32068fca87819ef4d1a8684348b422
    try {
      if (!user) return;

      // 1) get vendor_profile for this user
      const { data: vendorProfile, error: vpError } = await supabase
        .from('vendor_profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (vpError || !vendorProfile) {
        console.error('Vendor profile not found', vpError);
        setCustomers([]);
        return;
      }

      // 2) fetch orders for this vendor
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('customer_id, total_amount, created_at, status')
        .eq('vendor_id', vendorProfile.id);

      if (ordersError) {
        console.error('Error fetching orders:', ordersError);
        setCustomers([]);
        return;
      }

      // no orders => no customers
      if (!orders || orders.length === 0) {
        setCustomers([]);
        return;
      }

      // 3) aggregate by customer_id
      const customerMap = new Map<string, {
        id: string;
        orderCount: number;
        totalSpent: number;
        orders: any[];
      }>();

      orders.forEach((order) => {
        const customerId = order.customer_id;
        if (!customerId) return; // skip anonymous
        if (!customerMap.has(customerId)) {
          customerMap.set(customerId, {
            id: customerId,
            orderCount: 0,
            totalSpent: 0,
            orders: []
          });
        }
<<<<<<< HEAD
        const c = customerMap.get(customerId)!;
        c.orderCount += 1;
        c.totalSpent += Number(order.total_amount);
        c.orders.push(order);
=======

        const customerData = customerMap.get(customerId)!;
        customerData.orderCount++;
        customerData.totalSpent += Number(order.total_amount);
        customerData.orders.push(order);
>>>>>>> 15a35229fb32068fca87819ef4d1a8684348b422
      });

      const aggregated = Array.from(customerMap.values());

// 4) since we don't have a real "customers" table in your schema,
// build minimal customer objects from the order info.
// In a real app you'd now query a profile table with these IDs.
const enrichedCustomers: Customer[] = aggregated.map((c) => {
  const sortedOrders = c.orders.sort(
    (a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  const lastOrder = sortedOrders[0];
  const avgOrderValue = c.orderCount > 0 ? c.totalSpent / c.orderCount : 0;

  // simple segmentation
  let segment = 'New';
  if (c.orderCount >= 10 && avgOrderValue >= 2000) {
    segment = 'VIP';
  } else if (c.orderCount >= 5) {
    segment = 'Regular';
  } else if (c.orderCount >= 2) {
    segment = 'Returning';
  }

<<<<<<< HEAD
  return {
    id: c.id,
    // we don't have names/emails from orders, so leave them blank-ish
    first_name: null,
    last_name: null,
    email: 'unknown@example.com',
    phone: '',
    created_at: lastOrder?.created_at ?? new Date().toISOString(),
    order_count: c.orderCount,
    total_spent: c.totalSpent,
    avg_order_value: avgOrderValue,
    last_order_date: lastOrder?.created_at ?? null,
    segment,
    address: '', // address not available from orders
  };
});

setCustomers(enrichedCustomers);
=======
      const enrichedCustomers = customerProfiles?.map(profile => {
        const stats = customerMap.get(profile.id)!;
        const avgOrderValue = stats.orderCount > 0 ? stats.totalSpent / stats.orderCount : 0;

        const lastOrder = stats.orders.sort((a: Order, b: Order) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )[0];

        let segment = 'New';
        if (stats.orderCount >= 10 && avgOrderValue >= 2000) {
          segment = 'VIP';
        } else if (stats.orderCount >= 5) {
          segment = 'Regular';
        } else if (stats.orderCount >= 2) {
          segment = 'Returning';
        }

        // Get default address
  const defaultAddress = profile.customer_addresses?.find((addr: { is_default?: boolean; building?: string; estate_name?: string; apartment?: string }) => addr.is_default);
        const address = defaultAddress ? `${defaultAddress.building || ''} ${defaultAddress.estate_name || ''} ${defaultAddress.apartment || ''}`.trim() : '';

        return {
          ...profile,
          order_count: stats.orderCount,
          total_spent: stats.totalSpent,
          avg_order_value: avgOrderValue,
          last_order_date: lastOrder?.created_at || null,
          segment,
          address
        };
      }) || [];

      setCustomers(enrichedCustomers);
>>>>>>> 15a35229fb32068fca87819ef4d1a8684348b422
    } catch (error) {
      console.error('Error fetching customers:', error);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchCustomers();
    }
  }, [user, fetchCustomers]);

  // Removed duplicate fetchCustomers; now only useCallback version exists

  const getCustomerStats = () => {
    const total = customers.length;
    const vip = customers.filter(c => c.segment === 'VIP').length;
    const regular = customers.filter(c => c.segment === 'Regular').length;
    const returning = customers.filter(c => c.segment === 'Returning').length;
    const newCustomers = customers.filter(c => c.segment === 'New').length;
    const totalRevenue = customers.reduce((sum, c) => sum + c.total_spent, 0);
    const avgLifetimeValue = total > 0 ? totalRevenue / total : 0;

    return { total, vip, regular, returning, newCustomers, totalRevenue, avgLifetimeValue };
  };

  const getTimeAgo = (date: string | null) => {
    if (!date) return 'Never';
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  const getSegmentBadge = (segment: string) => {
    const styles: Record<string, string> = {
      'VIP': 'bg-purple-100 text-purple-800 border-purple-300',
      'Regular': 'bg-blue-100 text-blue-800 border-blue-300',
      'Returning': 'bg-green-100 text-green-800 border-green-300',
      'New': 'bg-gray-100 text-gray-800 border-gray-300'
    };
    return styles[segment] || styles['New'];
  };

  const stats = getCustomerStats();

  // filters
  let filteredCustomers = [...customers];

  if (segmentFilter !== 'all') {
    filteredCustomers = filteredCustomers.filter(
      c => c.segment.toLowerCase() === segmentFilter
    );
  }

  if (searchTerm) {
    filteredCustomers = filteredCustomers.filter(c => {
      const name = `${c.first_name || ''} ${c.last_name || ''}`.toLowerCase();
      return name.includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone.includes(searchTerm);
    });
  }

  if (sortBy === 'spending_high') {
    filteredCustomers.sort((a, b) => b.total_spent - a.total_spent);
  } else if (sortBy === 'orders_high') {
    filteredCustomers.sort((a, b) => b.order_count - a.order_count);
  } else if (sortBy === 'recent') {
    filteredCustomers.sort((a, b) => {
      if (!a.last_order_date) return 1;
      if (!b.last_order_date) return -1;
      return new Date(b.last_order_date).getTime() - new Date(a.last_order_date).getTime();
    });
  }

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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/vendor/portal')}
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">CUSTOMER MANAGEMENT</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowSegments(true)}>
                <Users className="h-4 w-4 mr-2" />
                Customer Segments
              </Button>
              <Button>
                <Mail className="h-4 w-4 mr-2" />
                Send Campaign
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-5 gap-4">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4 text-center">
              <Users className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <div className="text-3xl font-bold text-blue-700">{stats.total}</div>
              <div className="text-sm text-blue-600 mt-1">Total Customers</div>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4 text-center">
              <Award className="h-6 w-6 mx-auto mb-2 text-purple-600" />
              <div className="text-3xl font-bold text-purple-700">{stats.vip}</div>
              <div className="text-sm text-purple-600 mt-1">VIP Customers</div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-3xl font-bold text-green-700">{stats.regular}</div>
              <div className="text-sm text-green-600 mt-1">Regular</div>
            </CardContent>
          </Card>

          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-amber-700">
                KES {stats.totalRevenue.toLocaleString()}
              </div>
              <div className="text-sm text-amber-600 mt-1">Total Revenue</div>
            </CardContent>
          </Card>

          <Card className="bg-indigo-50 border-indigo-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-indigo-700">
                KES {Math.round(stats.avgLifetimeValue).toLocaleString()}
              </div>
              <div className="text-sm text-indigo-600 mt-1">Avg Customer Value</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Recent Activity</SelectItem>
                  <SelectItem value="spending_high">Highest Spending</SelectItem>
                  <SelectItem value="orders_high">Most Orders</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="all">
          <TabsList className="w-full justify-start bg-white border">
            <TabsTrigger value="all">
              All <Badge variant="secondary" className="ml-2">{stats.total}</Badge>
            </TabsTrigger>
            <TabsTrigger value="vip">
              VIP <Badge variant="secondary" className="ml-2">{stats.vip}</Badge>
            </TabsTrigger>
            <TabsTrigger value="regular">
              Regular <Badge variant="secondary" className="ml-2">{stats.regular}</Badge>
            </TabsTrigger>
            <TabsTrigger value="returning">
              Returning <Badge variant="secondary" className="ml-2">{stats.returning}</Badge>
            </TabsTrigger>
            <TabsTrigger value="new">
              New <Badge variant="secondary" className="ml-2">{stats.newCustomers}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-4">
            {filteredCustomers.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-gray-500">
                  No customers found
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredCustomers.map(customer => {
                  const customerName = customer.first_name
                    ? `${customer.first_name} ${customer.last_name || ''}`.trim()
                    : 'Customer';

                  return (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                                {customerName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{customerName}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Mail className="h-3 w-3" />
                                  {customer.email}
                                  <span>•</span>
                                  <Phone className="h-3 w-3" />
                                  {customer.phone}
                                </div>
                                {customer.address && (
                                  <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="text-xs">📍</span>
                                    {customer.address}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-600">Total Orders</p>
                                <div className="flex items-center gap-1">
                                  <ShoppingBag className="h-4 w-4 text-blue-600" />
                                  <p className="text-lg font-bold">{customer.order_count}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Total Spent</p>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4 text-green-600" />
                                  <p className="text-lg font-bold">KES {customer.total_spent.toLocaleString()}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Avg Order Value</p>
                                <p className="text-lg font-bold">KES {Math.round(customer.avg_order_value).toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Last Order</p>
                                <p className="text-lg font-bold">{getTimeAgo(customer.last_order_date)}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                              <Badge className={getSegmentBadge(customer.segment)}>
                                {customer.segment}
                              </Badge>
                              <Badge variant="outline">
                                Member since {new Date(customer.created_at).toLocaleDateString()}
                              </Badge>
                            </div>

                            <div className="flex gap-2 pt-4 border-t">
                              <Button size="sm" onClick={() => setSelectedCustomer(customer.id)}>
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageSquare className="h-4 w-4 mr-1" />
                                Send Message
                              </Button>
                              <Button size="sm" variant="outline">
                                <Mail className="h-4 w-4 mr-1" />
                                Send Email
                              </Button>
                              <Button size="sm" variant="outline">
                                Order History
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="vip" className="space-y-4 mt-4">
            {customers.filter(c => c.segment === 'VIP').length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-gray-500">
                  No VIP customers found
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {customers.filter(c => c.segment === 'VIP').map(customer => {
                  const customerName = customer.first_name
                    ? `${customer.first_name} ${customer.last_name || ''}`.trim()
                    : 'Customer';

                  return (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-lg">
                                {customerName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{customerName}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Mail className="h-3 w-3" />
                                  {customer.email}
                                  <span>•</span>
                                  <Phone className="h-3 w-3" />
                                  {customer.phone}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-600">Total Orders</p>
                                <div className="flex items-center gap-1">
                                  <ShoppingBag className="h-4 w-4 text-blue-600" />
                                  <p className="text-lg font-bold">{customer.order_count}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Total Spent</p>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4 text-green-600" />
                                  <p className="text-lg font-bold">KES {customer.total_spent.toLocaleString()}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Avg Order Value</p>
                                <p className="text-lg font-bold">KES {Math.round(customer.avg_order_value).toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Last Order</p>
                                <p className="text-lg font-bold">{getTimeAgo(customer.last_order_date)}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                              <Badge className={getSegmentBadge(customer.segment)}>
                                {customer.segment}
                              </Badge>
                              <Badge variant="outline">
                                Member since {new Date(customer.created_at).toLocaleDateString()}
                              </Badge>
                            </div>

                            <div className="flex gap-2 pt-4 border-t">
                              <Button size="sm" onClick={() => setSelectedCustomer(customer.id)}>
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageSquare className="h-4 w-4 mr-1" />
                                Send Message
                              </Button>
                              <Button size="sm" variant="outline">
                                <Mail className="h-4 w-4 mr-1" />
                                Send Email
                              </Button>
                              <Button size="sm" variant="outline">
                                Order History
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="regular" className="space-y-4 mt-4">
            {customers.filter(c => c.segment === 'Regular').length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-gray-500">
                  No regular customers found
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {customers.filter(c => c.segment === 'Regular').map(customer => {
                  const customerName = customer.first_name
                    ? `${customer.first_name} ${customer.last_name || ''}`.trim()
                    : 'Customer';

                  return (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white font-bold text-lg">
                                {customerName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{customerName}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Mail className="h-3 w-3" />
                                  {customer.email}
                                  <span>•</span>
                                  <Phone className="h-3 w-3" />
                                  {customer.phone}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-600">Total Orders</p>
                                <div className="flex items-center gap-1">
                                  <ShoppingBag className="h-4 w-4 text-blue-600" />
                                  <p className="text-lg font-bold">{customer.order_count}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Total Spent</p>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4 text-green-600" />
                                  <p className="text-lg font-bold">KES {customer.total_spent.toLocaleString()}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Avg Order Value</p>
                                <p className="text-lg font-bold">KES {Math.round(customer.avg_order_value).toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Last Order</p>
                                <p className="text-lg font-bold">{getTimeAgo(customer.last_order_date)}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                              <Badge className={getSegmentBadge(customer.segment)}>
                                {customer.segment}
                              </Badge>
                              <Badge variant="outline">
                                Member since {new Date(customer.created_at).toLocaleDateString()}
                              </Badge>
                            </div>

                            <div className="flex gap-2 pt-4 border-t">
                              <Button size="sm" onClick={() => setSelectedCustomer(customer.id)}>
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageSquare className="h-4 w-4 mr-1" />
                                Send Message
                              </Button>
                              <Button size="sm" variant="outline">
                                <Mail className="h-4 w-4 mr-1" />
                                Send Email
                              </Button>
                              <Button size="sm" variant="outline">
                                Order History
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="returning" className="space-y-4 mt-4">
            {customers.filter(c => c.segment === 'Returning').length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-gray-500">
                  No returning customers found
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {customers.filter(c => c.segment === 'Returning').map(customer => {
                  const customerName = customer.first_name
                    ? `${customer.first_name} ${customer.last_name || ''}`.trim()
                    : 'Customer';

                  return (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                                {customerName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{customerName}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Mail className="h-3 w-3" />
                                  {customer.email}
                                  <span>•</span>
                                  <Phone className="h-3 w-3" />
                                  {customer.phone}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-600">Total Orders</p>
                                <div className="flex items-center gap-1">
                                  <ShoppingBag className="h-4 w-4 text-blue-600" />
                                  <p className="text-lg font-bold">{customer.order_count}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Total Spent</p>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4 text-green-600" />
                                  <p className="text-lg font-bold">KES {customer.total_spent.toLocaleString()}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Avg Order Value</p>
                                <p className="text-lg font-bold">KES {Math.round(customer.avg_order_value).toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Last Order</p>
                                <p className="text-lg font-bold">{getTimeAgo(customer.last_order_date)}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                              <Badge className={getSegmentBadge(customer.segment)}>
                                {customer.segment}
                              </Badge>
                              <Badge variant="outline">
                                Member since {new Date(customer.created_at).toLocaleDateString()}
                              </Badge>
                            </div>

                            <div className="flex gap-2 pt-4 border-t">
                              <Button size="sm" onClick={() => setSelectedCustomer(customer.id)}>
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageSquare className="h-4 w-4 mr-1" />
                                Send Message
                              </Button>
                              <Button size="sm" variant="outline">
                                <Mail className="h-4 w-4 mr-1" />
                                Send Email
                              </Button>
                              <Button size="sm" variant="outline">
                                Order History
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="new" className="space-y-4 mt-4">
            {customers.filter(c => c.segment === 'New').length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center text-gray-500">
                  No new customers found
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {customers.filter(c => c.segment === 'New').map(customer => {
                  const customerName = customer.first_name
                    ? `${customer.first_name} ${customer.last_name || ''}`.trim()
                    : 'Customer';

                  return (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-gray-500 to-slate-600 flex items-center justify-center text-white font-bold text-lg">
                                {customerName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{customerName}</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Mail className="h-3 w-3" />
                                  {customer.email}
                                  <span>•</span>
                                  <Phone className="h-3 w-3" />
                                  {customer.phone}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-600">Total Orders</p>
                                <div className="flex items-center gap-1">
                                  <ShoppingBag className="h-4 w-4 text-blue-600" />
                                  <p className="text-lg font-bold">{customer.order_count}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Total Spent</p>
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4 text-green-600" />
                                  <p className="text-lg font-bold">KES {customer.total_spent.toLocaleString()}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Avg Order Value</p>
                                <p className="text-lg font-bold">KES {Math.round(customer.avg_order_value).toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Last Order</p>
                                <p className="text-lg font-bold">{getTimeAgo(customer.last_order_date)}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                              <Badge className={getSegmentBadge(customer.segment)}>
                                {customer.segment}
                              </Badge>
                              <Badge variant="outline">
                                Member since {new Date(customer.created_at).toLocaleDateString()}
                              </Badge>
                            </div>

                            <div className="flex gap-2 pt-4 border-t">
                              <Button size="sm" onClick={() => setSelectedCustomer(customer.id)}>
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageSquare className="h-4 w-4 mr-1" />
                                Send Message
                              </Button>
                              <Button size="sm" variant="outline">
                                <Mail className="h-4 w-4 mr-1" />
                                Send Email
                              </Button>
                              <Button size="sm" variant="outline">
                                Order History
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {selectedCustomer && (
        <CustomerDetailPanel
          customerId={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
        />
      )}

      {showSegments && (
        <CustomerSegments
          customers={customers}
          onClose={() => setShowSegments(false)}
        />
      )}
    </div>
  );
}
