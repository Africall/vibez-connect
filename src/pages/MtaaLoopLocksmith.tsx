import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { KeyRound, ShoppingCart, Info, Search, Clock, Phone, MapPin, Star } from "lucide-react";
import { toast } from "sonner";

const services = [
  {
    id: 1,
    name: "Lockout Service",
    category: "Emergency",
    price: 2000,
    duration: "30 mins",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&h=300&fit=crop",
    description: "Emergency home or car lockout assistance"
  },
  {
    id: 2,
    name: "Key Cutting",
    category: "Key Services",
    price: 300,
    duration: "15 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "Duplicate keys for home, office, or car"
  },
  {
    id: 3,
    name: "Lock Installation",
    category: "Installation",
    price: 1500,
    duration: "1 hour",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1614966412726-0ea441403ca1?w=400&h=300&fit=crop",
    description: "Install new locks for doors and gates"
  },
  {
    id: 4,
    name: "Lock Repair",
    category: "Repair",
    price: 1000,
    duration: "30-45 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=300&fit=crop",
    description: "Fix jammed or broken locks"
  },
  {
    id: 5,
    name: "Safe Opening",
    category: "Emergency",
    price: 3500,
    duration: "1-2 hours",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1633266486383-39f33530f53b?w=400&h=300&fit=crop",
    description: "Professional safe unlocking service"
  },
  {
    id: 6,
    name: "Lock Replacement",
    category: "Installation",
    price: 2000,
    duration: "1 hour",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1614966412726-0ea441403ca1?w=400&h=300&fit=crop",
    description: "Replace old or damaged locks with new ones"
  },
  {
    id: 7,
    name: "Master Key System",
    category: "Advanced",
    price: 5000,
    duration: "2-3 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&h=300&fit=crop",
    description: "Setup master key system for multiple locks"
  },
  {
    id: 8,
    name: "Car Key Programming",
    category: "Auto",
    price: 4000,
    duration: "1-2 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop",
    description: "Program new car keys and remotes"
  },
  {
    id: 9,
    name: "Padlock Opening",
    category: "Emergency",
    price: 800,
    duration: "15-30 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "Open stuck or lost-key padlocks"
  },
  {
    id: 10,
    name: "Security Consultation",
    category: "Consultation",
    price: 1500,
    duration: "1 hour",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1614966412726-0ea441403ca1?w=400&h=300&fit=crop",
    description: "Home security assessment and recommendations"
  }
];

const MtaaLoopLocksmith = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50">
      <div className="bg-gradient-to-r from-slate-700 to-zinc-800 text-white py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <KeyRound className="w-16 h-16" />
            <h1 className="text-4xl md:text-5xl font-bold">MtaaLoop Locksmith</h1>
          </motion.div>
          <p className="text-center text-xl text-gray-200">Key Cutting, Lock Repairs, and Emergency Access</p>
          <div className="mt-6 flex items-center justify-center gap-6 text-gray-200">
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
                  placeholder="Search locksmith services..."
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
                        <span className="text-2xl font-bold text-slate-700">KSh {service.price.toLocaleString()}</span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        onClick={() => addToBookings(service)}
                        className="w-full bg-slate-700 hover:bg-slate-800"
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
                    <p className="text-lg">No services booked yet</p>
                    <p className="text-sm">Select a locksmith service to get started</p>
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
                            <p className="font-bold text-slate-700">
                              KSh {(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-2xl font-bold text-slate-700">
                          KSh {getTotalPrice().toLocaleString()}
                        </span>
                      </div>
                      <Button className="w-full bg-slate-700 hover:bg-slate-800" size="lg">
                        Request Service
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
                    <Phone className="w-5 h-5 text-slate-700" />
                    Contact Us
                  </h3>
                  <p className="text-gray-600 mb-2">Phone: +254 700 000 000</p>
                  <p className="text-gray-600 mb-2">Email: locksmith@mtaaloop.com</p>
                  <p className="text-gray-600">24/7 emergency lockout service</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-slate-700" />
                    Service Area
                  </h3>
                  <p className="text-gray-600">Mobile locksmith service. We come to you within your estate and surrounding areas.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-slate-700" />
                    Operating Hours
                  </h3>
                  <p className="text-gray-600">24/7 Emergency Service</p>
                  <p className="text-gray-600">Regular Hours: Mon-Sat 8AM-6PM</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-lg mb-2 text-slate-800">Licensed & Trusted</h3>
                  <p className="text-slate-700 text-sm">
                    Certified locksmiths with years of experience. Fast response times for emergencies. 
                    We guarantee quality workmanship and use only genuine parts.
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

export default MtaaLoopLocksmith;
