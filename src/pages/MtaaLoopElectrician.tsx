import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, ShoppingCart, Info, Search, Clock, Phone, MapPin, Star } from "lucide-react";
import { toast } from "sonner";

const services = [
  {
    id: 1,
    name: "Electrical Wiring Installation",
    category: "Installation",
    price: 5000,
    duration: "3-4 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop",
    description: "Professional electrical wiring for new construction or renovations"
  },
  {
    id: 2,
    name: "Circuit Breaker Repair",
    category: "Repair",
    price: 2500,
    duration: "1-2 hours",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400&h=300&fit=crop",
    description: "Fix tripping breakers and electrical panel issues"
  },
  {
    id: 3,
    name: "Light Fixture Installation",
    category: "Installation",
    price: 1500,
    duration: "1 hour",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400&h=300&fit=crop",
    description: "Install ceiling lights, chandeliers, and wall fixtures"
  },
  {
    id: 4,
    name: "Socket & Switch Installation",
    category: "Installation",
    price: 800,
    duration: "30 mins",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "Install or replace electrical sockets and switches"
  },
  {
    id: 5,
    name: "Emergency Electrical Repair",
    category: "Emergency",
    price: 4000,
    duration: "Varies",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
    description: "24/7 emergency electrical services for urgent issues"
  },
  {
    id: 6,
    name: "Power Outlet Upgrade",
    category: "Installation",
    price: 1800,
    duration: "1-2 hours",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "Upgrade to modern power outlets with USB ports"
  },
  {
    id: 7,
    name: "Electrical Safety Inspection",
    category: "Inspection",
    price: 3000,
    duration: "2-3 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1581092918484-8313e27b6c77?w=400&h=300&fit=crop",
    description: "Comprehensive electrical system safety check"
  },
  {
    id: 8,
    name: "Generator Installation",
    category: "Installation",
    price: 8000,
    duration: "4-6 hours",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop",
    description: "Professional generator setup and wiring"
  },
  {
    id: 9,
    name: "Fan Installation",
    category: "Installation",
    price: 1200,
    duration: "1 hour",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
    description: "Install ceiling or wall-mounted fans"
  },
  {
    id: 10,
    name: "Electrical Fault Diagnosis",
    category: "Repair",
    price: 2000,
    duration: "1-2 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
    description: "Professional troubleshooting and fault detection"
  }
];

const MtaaLoopElectrician = () => {
  const [bookings, setBookings] = useState<{ id: number; name: string; price: number; quantity: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["all", ...Array.from(new Set(services.map(s => s.category)))];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToBookings = (service: typeof services[0]) => {
    const existing = bookings.find(item => item.id === service.id);
    if (existing) {
      setBookings(bookings.map(item =>
        item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
      toast.success(`Added another ${service.name}`);
    } else {
      setBookings([...bookings, { id: service.id, name: service.name, price: service.price, quantity: 1 }]);
      toast.success(`${service.name} added to bookings`);
    }
  };

  const updateQuantity = (id: number, change: number) => {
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
  const getTotalPrice = () => bookings.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <Zap className="w-16 h-16" />
            <h1 className="text-4xl md:text-5xl font-bold">MtaaLoop Electrician</h1>
          </motion.div>
          <p className="text-center text-xl text-yellow-100">Electrical Repairs, Installations, and Wiring Services</p>
          <div className="mt-6 flex items-center justify-center gap-6 text-yellow-100">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>24/7 Emergency Service</span>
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
                  placeholder="Search electrical services..."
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
                        src={service.image}
                        alt={service.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <Badge variant="secondary">{service.category}</Badge>
                      </div>
                      <CardDescription className="mb-3">{service.description}</CardDescription>
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{service.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{service.rating}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-orange-600">KSh {service.price.toLocaleString()}</span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        onClick={() => addToBookings(service)}
                        className="w-full bg-orange-600 hover:bg-orange-700"
                      >
                        Book Service
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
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
                    <p className="text-sm">Browse our services and book what you need</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-600">KSh {item.price.toLocaleString()} per service</p>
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
                            <p className="font-bold text-orange-600">
                              KSh {(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-2xl font-bold text-orange-600">
                          KSh {getTotalPrice().toLocaleString()}
                        </span>
                      </div>
                      <Button className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                        Schedule Appointment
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
                    <Phone className="w-5 h-5 text-orange-600" />
                    Contact Us
                  </h3>
                  <p className="text-gray-600 mb-2">Phone: +254 700 000 000</p>
                  <p className="text-gray-600 mb-2">Email: electrician@mtaaloop.com</p>
                  <p className="text-gray-600">Available 24/7 for emergencies</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-orange-600" />
                    Service Area
                  </h3>
                  <p className="text-gray-600">We serve all areas within your estate and surrounding neighborhoods.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-600" />
                    Operating Hours
                  </h3>
                  <p className="text-gray-600">24/7 Emergency Services</p>
                  <p className="text-gray-600">Regular Services: Mon-Sat 8AM-6PM</p>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <h3 className="font-semibold text-lg mb-2 text-yellow-800">Safety First</h3>
                  <p className="text-yellow-700 text-sm">
                    All our electricians are certified professionals with years of experience. 
                    We follow strict safety protocols and provide warranty on all installations.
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

export default MtaaLoopElectrician;
