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
  Scissors,
  Sparkles,
  Heart,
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
    name: "Women's Haircut & Styling",
    description: "Professional cut with wash and blow dry",
    price: 1500,
    category: "Hair",
    duration: "60 mins",
    image: "💇‍♀️",
    rating: 4.8,
    reviews: 234
  },
  {
    id: 2,
    name: "Braiding - Box Braids",
    description: "Medium-length box braids",
    price: 3500,
    category: "Hair",
    duration: "4-5 hours",
    image: "👩🏾‍🦱",
    rating: 4.9,
    reviews: 189
  },
  {
    id: 3,
    name: "Manicure & Pedicure",
    description: "Full nail care with polish",
    price: 1200,
    category: "Nails",
    duration: "90 mins",
    image: "💅",
    rating: 4.7,
    reviews: 312
  },
  {
    id: 4,
    name: "Gel Nails - Full Set",
    description: "Long-lasting gel nail application",
    price: 2500,
    category: "Nails",
    duration: "2 hours",
    image: "💅",
    rating: 4.8,
    reviews: 156
  },
  {
    id: 5,
    name: "Facial Treatment",
    description: "Deep cleansing and hydrating facial",
    price: 2000,
    category: "Skincare",
    duration: "60 mins",
    image: "🧖‍♀️",
    rating: 4.6,
    reviews: 178
  },
  {
    id: 6,
    name: "Makeup - Full Glam",
    description: "Professional makeup for events",
    price: 3000,
    category: "Makeup",
    duration: "90 mins",
    image: "💄",
    rating: 4.9,
    reviews: 245
  },
  {
    id: 7,
    name: "Locs Retwist",
    description: "Dreadlocks maintenance and styling",
    price: 1500,
    category: "Hair",
    duration: "2 hours",
    image: "👨🏾‍🦱",
    rating: 4.7,
    reviews: 134
  },
  {
    id: 8,
    name: "Eyebrow Threading",
    description: "Precision eyebrow shaping",
    price: 300,
    category: "Skincare",
    duration: "15 mins",
    image: "👁️",
    rating: 4.5,
    reviews: 289
  },
  {
    id: 9,
    name: "Hair Relaxer Treatment",
    description: "Professional hair relaxing service",
    price: 2000,
    category: "Hair",
    duration: "2 hours",
    image: "💇‍♀️",
    rating: 4.4,
    reviews: 167
  },
  {
    id: 10,
    name: "Weave Installation",
    description: "Full weave sew-in installation",
    price: 4000,
    category: "Hair",
    duration: "3-4 hours",
    image: "👩🏾",
    rating: 4.8,
    reviews: 198
  },
  {
    id: 11,
    name: "Bridal Package",
    description: "Hair, makeup & nails for your big day",
    price: 15000,
    category: "Packages",
    duration: "5-6 hours",
    image: "👰",
    rating: 4.9,
    reviews: 89
  },
  {
    id: 12,
    name: "Waxing - Full Legs",
    description: "Professional hair removal",
    price: 1500,
    category: "Skincare",
    duration: "45 mins",
    image: "🦵",
    rating: 4.6,
    reviews: 145
  }
];

const MtaaLoopSalon = () => {
  // Get business type from URL or default to 'salon'
  const businessTypeName = 'salon'; // This could come from URL params in a real app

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
          <p>Loading salon...</p>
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
    toast.success(`${service.name} added to bookings`);
  };

  const removeBooking = (bookingId: number) => {
    setBookings(bookings.filter(b => b.bookingId !== bookingId));
  };

  const getTotalPrice = () => bookings.reduce((sum, item) => sum + item.base_price, 0);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Hair": return <Scissors className="w-5 h-5" />;
      case "Nails": return <Sparkles className="w-5 h-5" />;
      case "Skincare": return <Heart className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Salon</h1>
                <p className="text-pink-100">Hair styling, beauty treatments & grooming</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-pink-100">Booking Total</div>
              </div>
              <Button className="bg-white text-pink-600 hover:bg-pink-50 relative">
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
            <TabsTrigger value="info">Salon Info</TabsTrigger>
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
                <span>Loading salon services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => {
                  const isBooked = bookings.some(b => b.id === service.id);

                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">💇‍♀️</div>
                          <Badge variant="secondary" className="text-xs">
                            {service.category?.name || 'Service'}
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
                            {isBooked ? "Already Booked" : "Book Now"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No salon services found. Please check back later!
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
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
                  <p className="text-gray-600">Book a service to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.bookingId}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="text-3xl">💇‍♀️</div>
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
            <h2 className="text-2xl font-bold">Salon Information</h2>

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
                      <span>Monday - Friday</span>
                      <span>8:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>8:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>10:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Special Offers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-pink-50 rounded-lg">
                      <p className="font-medium text-pink-800">10% off on Wednesdays!</p>
                      <p className="text-sm text-pink-600">All services discounted</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="font-medium text-purple-800">Refer a friend</p>
                      <p className="text-sm text-purple-600">Get KSh 500 off your next visit</p>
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
                  <li>• Walk-ins welcome, appointments preferred</li>
                  <li>• Bridal bookings require 50% deposit</li>
                  <li>• Cancellations must be made 24 hours in advance</li>
                  <li>• Home service available (extra charges apply)</li>
                  <li>• M-Pesa and cash payments accepted</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopSalon;
