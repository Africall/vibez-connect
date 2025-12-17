import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package, ShoppingCart, Info, Search, Clock, Phone, MapPin, Star, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const services = [
  {
    id: 1,
    name: "Same Estate Delivery",
    category: "Local",
    price: 200,
    duration: "30 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=300&fit=crop",
    description: "Quick delivery within your estate"
  },
  {
    id: 2,
    name: "Within Nairobi",
    category: "City",
    price: 500,
    duration: "2-3 hours",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop",
    description: "Citywide delivery across Nairobi"
  },
  {
    id: 3,
    name: "Express Delivery",
    category: "Express",
    price: 800,
    duration: "1 hour",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1605902711834-8b11c3e3ef2f?w=400&h=300&fit=crop",
    description: "Urgent same-day express delivery"
  },
  {
    id: 4,
    name: "Document Delivery",
    category: "Documents",
    price: 300,
    duration: "1-2 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=400&h=300&fit=crop",
    description: "Secure document transport"
  },
  {
    id: 5,
    name: "Package Pickup & Delivery",
    category: "Packages",
    price: 600,
    duration: "3-4 hours",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=300&fit=crop",
    description: "Full service pickup and delivery"
  },
  {
    id: 6,
    name: "Bulk Delivery (5+ items)",
    category: "Bulk",
    price: 1500,
    duration: "Half day",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1586528116493-a029325540fa?w=400&h=300&fit=crop",
    description: "Multiple packages or items delivery"
  },
  {
    id: 7,
    name: "Fragile Items Delivery",
    category: "Special",
    price: 1000,
    duration: "2-3 hours",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1605902711834-8b11c3e3ef2f?w=400&h=300&fit=crop",
    description: "Careful handling of delicate items"
  },
  {
    id: 8,
    name: "Food Delivery",
    category: "Food",
    price: 400,
    duration: "30-45 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400&h=300&fit=crop",
    description: "Hot food delivery service"
  },
  {
    id: 9,
    name: "Out of Town Delivery",
    category: "Long Distance",
    price: 2500,
    duration: "Same/Next day",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=400&h=300&fit=crop",
    description: "Deliveries to nearby towns"
  },
  {
    id: 10,
    name: "24/7 Emergency Courier",
    category: "Emergency",
    price: 1500,
    duration: "Immediate",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1605902711834-8b11c3e3ef2f?w=400&h=300&fit=crop",
    description: "Round-the-clock urgent delivery"
  }
];

const MtaaLoopCourier = () => {
  // Get business type from URL or default to 'courier'
  const businessTypeName = 'courier'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [bookings, setBookings] = useState<{ id: string | number; name: string; base_price: number; quantity: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Create categories array with "all" option
  const categories = ["all", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading courier...</p>
        </div>
      </div>
    );
  }

  if (!businessType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Business type not found</p>
        </div>
      </div>
    );
  }

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "all" || service.category?.name === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToBookings = (service: { id: string | number; name: string; base_price: number }) => {
    const existing = bookings.find(item => item.id === service.id);
    if (existing) {
      setBookings(bookings.map(item =>
        item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
      toast.success(`Added another ${service.name}`);
    } else {
      setBookings([...bookings, { id: service.id, name: service.name, base_price: service.base_price, quantity: 1 }]);
      toast.success(`${service.name} added to bookings`);
    }
  };

  const updateQuantity = (id: string | number, change: number) => {
    setBookings(bookings.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + change);
        if (newQuantity === 0) {
          toast.info("Service removed from bookings");
          return null;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as typeof bookings);
  };

  const getTotalItems = () => bookings.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => bookings.reduce((sum, item) => sum + (item.base_price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <Package className="w-16 h-16" />
            <h1 className="text-4xl md:text-5xl font-bold">MtaaLoop Courier</h1>
          </motion.div>
          <p className="text-center text-xl text-blue-100">Package Delivery and Document Transport</p>
          <div className="mt-6 flex items-center justify-center gap-6 text-blue-100">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>24/7 Service Available</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span>+254 700 000 000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="services" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">
              Bookings {getTotalItems() > 0 && `(${getTotalItems()})`}
            </TabsTrigger>
            <TabsTrigger value="info">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search courier services..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="p-0">
                      <img
                        src={service.images && service.images.length > 0 ? service.images[0] : "https://via.placeholder.com/400x300?text=No+Image"}
                        alt={service.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <Badge variant="secondary">{service.category?.name || 'Courier'}</Badge>
                      </div>
                      <CardDescription className="mb-3">{service.description}</CardDescription>
                      <div className="text-sm text-muted-foreground mb-2">
                        <div>Unit: {service.unit}</div>
                        <div>Stock: {service.stock_quantity || 0} available</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-cyan-600">KSh {service.base_price.toLocaleString()}</span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        onClick={() => addToBookings(service)}
                        className="w-full bg-cyan-600 hover:bg-cyan-700"
                      >
                        Book Service
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6" />
                  Your Bookings
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg">No deliveries booked yet</p>
                    <p className="text-sm">Select a courier service to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-600">KSh {item.base_price.toLocaleString()} per delivery</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              -
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              +
                            </Button>
                          </div>
                          <div className="text-right min-w-[100px]">
                            <p className="font-bold text-cyan-600">
                              KSh {(item.base_price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-2xl font-bold text-cyan-600">
                          KSh {getTotalPrice().toLocaleString()}
                        </span>
                      </div>
                      <Button className="w-full bg-cyan-600 hover:bg-cyan-700" size="lg">
                        Schedule Pickup
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="info">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-6 h-6" />
                  Contact & Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-cyan-600" />
                    Contact Us
                  </h3>
                  <p className="text-gray-600 mb-2">Phone: +254 700 000 000</p>
                  <p className="text-gray-600 mb-2">Email: courier@mtaaloop.com</p>
                  <p className="text-gray-600">24/7 emergency courier available</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-cyan-600" />
                    Service Area
                  </h3>
                  <p className="text-gray-600">We deliver across Nairobi and to nearby towns. Real-time tracking available.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    Operating Hours
                  </h3>
                  <p className="text-gray-600">Monday - Sunday: 24/7 Service</p>
                  <p className="text-gray-600">Express pickups within 1 hour</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-lg mb-2 text-blue-800">Fast & Reliable</h3>
                  <p className="text-blue-700 text-sm">
                    Professional courier service with trained riders. All packages are insured. 
                    Track your delivery in real-time with our mobile app.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopCourier;
