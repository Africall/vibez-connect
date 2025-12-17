import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft,
  Calendar,
  Search,
  Star,
  Clock,
  Car,
  Droplets,
  Sparkles,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  {
    id: 1,
    name: "Basic Exterior Wash",
    description: "Quick hand wash and dry",
    price: 300,
    category: "Exterior",
    duration: "15 mins",
    image: "🚗",
    rating: 4.5,
    reviews: 234
  },
  {
    id: 2,
    name: "Full Exterior Wash",
    description: "Wash, dry, and tire shine",
    price: 500,
    category: "Exterior",
    duration: "30 mins",
    image: "🚙",
    rating: 4.7,
    reviews: 312
  },
  {
    id: 3,
    name: "Interior Cleaning",
    description: "Vacuum, wipe down, and freshen",
    price: 600,
    category: "Interior",
    duration: "45 mins",
    image: "🧹",
    rating: 4.6,
    reviews: 189
  },
  {
    id: 4,
    name: "Full Interior Detail",
    description: "Deep clean seats, dashboard, and carpets",
    price: 1500,
    category: "Interior",
    duration: "2 hours",
    image: "✨",
    rating: 4.8,
    reviews: 156
  },
  {
    id: 5,
    name: "Complete Package",
    description: "Full exterior & interior cleaning",
    price: 1800,
    category: "Packages",
    duration: "2.5 hours",
    image: "🌟",
    rating: 4.9,
    reviews: 278
  },
  {
    id: 6,
    name: "Premium Detail",
    description: "Complete wash + wax + interior detail",
    price: 3500,
    category: "Packages",
    duration: "4 hours",
    image: "💎",
    rating: 4.9,
    reviews: 145
  },
  {
    id: 7,
    name: "Engine Bay Cleaning",
    description: "Degrease and clean engine compartment",
    price: 800,
    category: "Specialty",
    duration: "45 mins",
    image: "🔧",
    rating: 4.5,
    reviews: 89
  },
  {
    id: 8,
    name: "Headlight Restoration",
    description: "Restore cloudy headlights to clear",
    price: 1200,
    category: "Specialty",
    duration: "1 hour",
    image: "💡",
    rating: 4.7,
    reviews: 112
  },
  {
    id: 9,
    name: "Leather Conditioning",
    description: "Clean and condition leather seats",
    price: 1000,
    category: "Interior",
    duration: "1 hour",
    image: "🛋️",
    rating: 4.6,
    reviews: 98
  },
  {
    id: 10,
    name: "Ceramic Coating",
    description: "Long-lasting paint protection",
    price: 8000,
    category: "Specialty",
    duration: "1 day",
    image: "🛡️",
    rating: 4.9,
    reviews: 67
  },
  {
    id: 11,
    name: "Motorcycle Wash",
    description: "Gentle hand wash for bikes",
    price: 200,
    category: "Exterior",
    duration: "20 mins",
    image: "🏍️",
    rating: 4.6,
    reviews: 134
  },
  {
    id: 12,
    name: "SUV/Truck Premium",
    description: "Full service for large vehicles",
    price: 2500,
    category: "Packages",
    duration: "3 hours",
    image: "🚐",
    rating: 4.8,
    reviews: 178
  }
];

const MtaaLoopCarWash = () => {
  // Get business type from URL or default to 'car_wash'
  const businessTypeName = 'car_wash'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookings, setBookings] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; bookingId?: number; unit?: string; [key: string]: unknown }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading car wash...</p>
        </div>
      </div>
    );
  }

  if (!businessType) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Business type not found</p>
        </div>
      </div>
    );
  }

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "All" || service.category?.name === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const bookService = (service: { id: string | number; name: string; base_price: number }) => {
    setBookings([...bookings, { ...service, bookingId: Date.now(), quantity: 1 }]);
    toast.success(`${service.name} booked`);
  };

  const removeBooking = (bookingId: number) => {
    setBookings(bookings.filter(b => b.bookingId !== bookingId));
  };

  const getTotalPrice = () => bookings.reduce((sum, item) => sum + item.base_price, 0);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Exterior": return <Car className="w-5 h-5" />;
      case "Interior": return <Sparkles className="w-5 h-5" />;
      case "Packages": return <Droplets className="w-5 h-5" />;
      default: return <Car className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Car Wash</h1>
                <p className="text-cyan-100">Vehicle cleaning & detailing services</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-cyan-100">Booking Total</div>
              </div>
              <Button className="bg-white text-cyan-600 hover:bg-cyan-50 relative">
                <Calendar className="w-4 h-4 mr-2" />
                Bookings ({bookings.length})
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">Bookings ({bookings.length})</TabsTrigger>
            <TabsTrigger value="info">Service Info</TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search services..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(category)}
                        {category}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading car wash services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => {
                  const isBooked = bookings.some(b => b.id === service.id);

                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">🚗</div>
                          <Badge variant="secondary" className="text-xs">
                            {service.category?.name || 'Car Wash'}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">{service.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="text-sm text-muted-foreground">
                            <div>Unit: {service.unit}</div>
                            <div>Stock: {service.stock_quantity || 0} available</div>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold text-green-600">
                              KSh {service.base_price.toLocaleString()}
                            </span>
                          </div>

                          <Button
                            className="w-full"
                            onClick={() => bookService(service)}
                            disabled={isBooked}
                            variant={isBooked ? "secondary" : "default"}
                          >
                            {isBooked ? "Booked" : "Book Now"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No car wash services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Bookings</h2>

            {bookings.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
                  <p className="text-gray-600">Book a car wash service to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.bookingId}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="text-3xl">🚗</div>
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.unit}</p>
                            <p className="text-sm font-medium">KSh {item.base_price.toLocaleString()}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => removeBooking(item.bookingId)}
                        >
                          Remove
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-gray-50">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>KSh {getTotalPrice().toLocaleString()}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4" size="lg">
                      Confirm Booking
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Info Tab */}
          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Service Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Operating Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Saturday</span>
                      <span>7:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>8:00 AM - 5:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="w-5 h-5" />
                    Special Offers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-cyan-50 rounded-lg">
                      <p className="font-medium text-cyan-800">Loyalty Card</p>
                      <p className="text-sm text-cyan-600">Every 10th wash is FREE!</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="font-medium text-blue-800">Monthly Package</p>
                      <p className="text-sm text-blue-600">Unlimited basic washes - KSh 2,500/month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Important Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Walk-ins welcome, no appointment needed</li>
                  <li>• We use eco-friendly, biodegradable products</li>
                  <li>• Waiting area with WiFi and refreshments</li>
                  <li>• Insurance coverage for all vehicles</li>
                  <li>• Mobile car wash available (extra charges)</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopCarWash;
