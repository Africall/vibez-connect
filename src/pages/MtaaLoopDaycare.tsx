import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Baby, ShoppingCart, Info, Search, Clock, Phone, MapPin, Star, Loader2 } from "lucide-react";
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
    name: "Full Day Care",
    category: "Daily Care",
    price: 1500,
    duration: "8 hours/day",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop",
    description: "Complete childcare from 7AM to 5PM with meals included"
  },
  {
    id: 2,
    name: "Half Day Care",
    category: "Daily Care",
    price: 900,
    duration: "4 hours/day",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1503516459261-40c66117780a?w=400&h=300&fit=crop",
    description: "Morning or afternoon care sessions"
  },
  {
    id: 3,
    name: "Infant Care (0-2 years)",
    category: "Special Care",
    price: 2000,
    duration: "8 hours/day",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=300&fit=crop",
    description: "Specialized care for infants with trained caregivers"
  },
  {
    id: 4,
    name: "Toddler Program (2-4 years)",
    category: "Programs",
    price: 1800,
    duration: "8 hours/day",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1601309518033-a573e4ae8c58?w=400&h=300&fit=crop",
    description: "Educational activities and social development"
  },
  {
    id: 5,
    name: "Pre-School (4-6 years)",
    category: "Programs",
    price: 2200,
    duration: "8 hours/day",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=300&fit=crop",
    description: "School readiness program with learning activities"
  },
  {
    id: 6,
    name: "After School Care",
    category: "Extended Care",
    price: 1200,
    duration: "4 hours/day",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop",
    description: "Care and homework help after school hours"
  },
  {
    id: 7,
    name: "Weekend Care",
    category: "Extended Care",
    price: 1800,
    duration: "Per day",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=300&fit=crop",
    description: "Saturday and Sunday childcare services"
  },
  {
    id: 8,
    name: "Emergency Drop-in",
    category: "Urgent",
    price: 500,
    duration: "Per hour",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop",
    description: "Last-minute childcare when you need it most"
  },
  {
    id: 9,
    name: "Night Care",
    category: "Extended Care",
    price: 2500,
    duration: "Per night",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1586339277861-b0d7e01c9fd5?w=400&h=300&fit=crop",
    description: "Overnight care for working night shifts"
  },
  {
    id: 10,
    name: "Special Needs Care",
    category: "Special Care",
    price: 2500,
    duration: "8 hours/day",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop",
    description: "Specialized care for children with special needs"
  }
];

const MtaaLoopDaycare = () => {
  // Get business type from URL or default to 'daycare'
  const businessTypeName = 'daycare'; // This could come from URL params in a real app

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
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading daycare...</p>
        </div>
      </div>
    );
  }

  if (!businessType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 flex items-center justify-center">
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
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-600 text-white py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <Baby className="w-16 h-16" />
            <h1 className="text-4xl md:text-5xl font-bold">MtaaLoop Daycare</h1>
          </motion.div>
          <p className="text-center text-xl text-pink-100">Childcare Services for Working Parents</p>
          <div className="mt-6 flex items-center justify-center gap-6 text-pink-100">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Mon-Fri 7AM-5PM</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span>+254 700 000 000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="services" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">
              Bookings {getTotalItems() > 0 && `(${getTotalItems()})`}
            </TabsTrigger>
            <TabsTrigger value="info">Contact</TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search daycare services..."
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

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading daycare services...</span>
              </div>
            ) : (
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
                        <div className="w-full h-48 bg-gradient-to-br from-pink-400 to-rose-500 rounded-t-lg flex items-center justify-center">
                          <Baby className="w-16 h-16 text-white" />
                        </div>
                      </CardHeader>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                          <Badge variant="secondary">{service.category?.name || 'Daycare'}</Badge>
                        </div>
                        <CardDescription className="mb-3">{service.description}</CardDescription>
                        <div className="text-sm text-muted-foreground mb-2">
                          <div>Unit: {service.unit}</div>
                          <div>Stock: {service.stock_quantity || 0} available</div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-rose-600">KSh {service.base_price.toLocaleString()}</span>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          onClick={() => addToBookings(service)}
                          className="w-full bg-rose-600 hover:bg-rose-700"
                        >
                          Book Service
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No daycare services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Bookings Tab */}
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
                    <p className="text-lg">No services booked yet</p>
                    <p className="text-sm">Browse our childcare services and book what you need</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-600">KSh {item.base_price.toLocaleString()} per day</p>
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
                            <p className="font-bold text-rose-600">
                              KSh {(item.base_price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-2xl font-bold text-rose-600">
                          KSh {getTotalPrice().toLocaleString()}
                        </span>
                      </div>
                      <Button className="w-full bg-rose-600 hover:bg-rose-700" size="lg">
                        Confirm Enrollment
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Info Tab */}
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
                    <Phone className="w-5 h-5 text-rose-600" />
                    Contact Us
                  </h3>
                  <p className="text-gray-600 mb-2">Phone: +254 700 000 000</p>
                  <p className="text-gray-600 mb-2">Email: daycare@mtaaloop.com</p>
                  <p className="text-gray-600">Emergency hotline available 24/7</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-rose-600" />
                    Location
                  </h3>
                  <p className="text-gray-600">Located within your estate for convenient drop-off and pickup.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-rose-600" />
                    Operating Hours
                  </h3>
                  <p className="text-gray-600">Monday - Friday: 7:00 AM - 5:00 PM</p>
                  <p className="text-gray-600">Extended hours and weekend care available</p>
                </div>

                <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                  <h3 className="font-semibold text-lg mb-2 text-pink-800">Safe & Nurturing Environment</h3>
                  <p className="text-pink-700 text-sm">
                    Our daycare is staffed by trained and certified caregivers. We provide nutritious meals, 
                    educational activities, and a safe, loving environment for your children. Licensed and insured.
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

export default MtaaLoopDaycare;
