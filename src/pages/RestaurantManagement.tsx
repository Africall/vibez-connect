import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Truck,
  Package,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Users,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { toast } from "sonner";

const mockServices = [
  {
    id: 1,
    name: "Nyama Choma Platter",
    description: "Grilled beef, chicken, and sausage with sides",
    price: 1200,
    unit: "per plate",
    category: "Main Course",
    status: "active",
    orders: 189,
    revenue: 226800
  },
  {
    id: 2,
    name: "Ugali & Sukuma Wiki",
    description: "Traditional Kenyan meal",
    price: 300,
    unit: "per plate",
    category: "Local Dishes",
    status: "active",
    orders: 345,
    revenue: 103500
  },
  {
    id: 3,
    name: "Pilau & Kachumbari",
    description: "Spiced rice with fresh salad",
    price: 450,
    unit: "per plate",
    category: "Rice Dishes",
    status: "active",
    orders: 267,
    revenue: 120150
  },
  {
    id: 4,
    name: "Fresh Juice",
    description: "Mango, passion, avocado juice",
    price: 150,
    unit: "per glass",
    category: "Beverages",
    status: "active",
    orders: 423,
    revenue: 63450
  }
];

const mockOrders = [
  {
    id: "ORD-001",
    customer: "John Doe",
    service: "Lunch Special",
    quantity: 3,
    amount: 1800,
    status: "processing",
    pickupTime: "2025-01-15 12:00",
    deliveryTime: "2025-01-15 13:00",
    address: "River Road, Nairobi"
  },
  {
    id: "ORD-002",
    customer: "Jane Smith",
    service: "Family Package",
    quantity: 5,
    amount: 4500,
    status: "ready",
    pickupTime: "2025-01-14 18:00",
    deliveryTime: "2025-01-15 19:00",
    address: "Westlands, Nairobi"
  }
];

const mockFinancials = {
  todayRevenue: 45000,
  weekRevenue: 285000,
  monthRevenue: 1150000,
  pendingPayments: 12000,
  expenses: 385000,
  profit: 765000
};

const RestaurantManagement = () => {
  const [services, setServices] = useState(mockServices);
  const [orders] = useState(mockOrders);
  const [financials] = useState(mockFinancials);
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    price: "",
    unit: "",
    category: ""
  });

  const handleAddService = () => {
    if (!newService.name || !newService.price || !newService.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    const service = {
      id: services.length + 1,
      name: newService.name,
      description: newService.description,
      price: parseInt(newService.price),
      unit: newService.unit,
      category: newService.category,
      status: "active",
      orders: 0,
      revenue: 0
    };

    setServices([...services, service]);
    setNewService({ name: "", description: "", price: "", unit: "", category: "" });
    setIsAddServiceOpen(false);
    toast.success("Menu item added successfully!");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing": return "bg-yellow-500";
      case "ready": return "bg-blue-500";
      case "delivered": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing": return <Clock className="w-4 h-4" />;
      case "ready": return <CheckCircle className="w-4 h-4" />;
      case "delivered": return <CheckCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/home">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Restaurant</h1>
                <p className="text-orange-100">Delicious meals delivered fresh</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {financials.todayRevenue.toLocaleString()}</div>
                <div className="text-sm text-orange-100">Today's Revenue</div>
              </div>
              <Button className="bg-white text-orange-600 hover:bg-orange-50">
                <Phone className="w-4 h-4 mr-2" />
                Call Support
              </Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="services">Menu</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="delivery">Delivery</TabsTrigger>
            <TabsTrigger value="finance">Finance</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Menu Items</h2>
              <Dialog open={isAddServiceOpen} onOpenChange={setIsAddServiceOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Menu Item
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Menu Item</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Item Name</Label>
                      <Input
                        id="name"
                        value={newService.name}
                        onChange={(e) => setNewService({...newService, name: e.target.value})}
                        placeholder="e.g., Chicken Biriyani"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newService.description}
                        onChange={(e) => setNewService({...newService, description: e.target.value})}
                        placeholder="Describe the dish"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="price">Price (KSh)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={newService.price}
                          onChange={(e) => setNewService({...newService, price: e.target.value})}
                          placeholder="500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit">Unit</Label>
                        <Select value={newService.unit} onValueChange={(value) => setNewService({...newService, unit: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="per plate" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="per plate">per plate</SelectItem>
                            <SelectItem value="per portion">per portion</SelectItem>
                            <SelectItem value="per glass">per glass</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select value={newService.category} onValueChange={(value) => setNewService({...newService, category: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Main Course">Main Course</SelectItem>
                          <SelectItem value="Local Dishes">Local Dishes</SelectItem>
                          <SelectItem value="Rice Dishes">Rice Dishes</SelectItem>
                          <SelectItem value="Beverages">Beverages</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleAddService} className="w-full">
                      Add Menu Item
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <Badge variant={service.status === 'active' ? 'default' : 'secondary'}>
                        {service.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="font-semibold">KSh {service.price}</span>
                        <span className="text-sm text-muted-foreground">{service.unit}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="font-medium">{service.orders}</div>
                          <div className="text-muted-foreground">Orders</div>
                        </div>
                        <div>
                          <div className="font-medium">KSh {service.revenue.toLocaleString()}</div>
                          <div className="text-muted-foreground">Revenue</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <BarChart3 className="w-4 h-4 mr-1" />
                          Stats
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <h2 className="text-2xl font-bold">Order Management</h2>
            <div className="grid gap-4">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{order.id}</h3>
                        <p className="text-sm text-muted-foreground">{order.customer}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)}`} />
                          <Badge variant="outline" className="capitalize">
                            {getStatusIcon(order.status)}
                            <span className="ml-1">{order.status}</span>
                          </Badge>
                        </div>
                        <div className="font-bold text-lg">KSh {order.amount}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="font-medium">Order</div>
                        <div className="text-muted-foreground">{order.service}</div>
                      </div>
                      <div>
                        <div className="font-medium">Items</div>
                        <div className="text-muted-foreground">{order.quantity} plates</div>
                      </div>
                      <div>
                        <div className="font-medium">Order Time</div>
                        <div className="text-muted-foreground">{order.pickupTime}</div>
                      </div>
                      <div>
                        <div className="font-medium">Delivery</div>
                        <div className="text-muted-foreground">{order.deliveryTime}</div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {order.address}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="delivery" className="space-y-6">
            <h2 className="text-2xl font-bold">Delivery Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Active Deliveries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">24</div>
                  <p className="text-sm text-muted-foreground">Orders in transit</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Available Riders
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">15</div>
                  <p className="text-sm text-muted-foreground">Ready for pickup</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Avg. Delivery Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">25min</div>
                  <p className="text-sm text-muted-foreground">Door to door</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="finance" className="space-y-6">
            <h2 className="text-2xl font-bold">Financial Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Today's Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">KSh {financials.todayRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+22% from yesterday</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Weekly Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">KSh {financials.weekRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+18% from last week</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">KSh {financials.monthRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+25% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Net Profit</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-emerald-600">KSh {financials.profit.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">After expenses</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default RestaurantManagement;
