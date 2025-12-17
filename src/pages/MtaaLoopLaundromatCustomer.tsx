import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft,
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Star,
  Truck,
  Clock,
  Package,
  Shirt,
  Wind,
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
    name: "Wash & Fold",
    description: "Professional washing and folding service",
    price: 200,
    category: "Washing",
    unit: "per kg",
    deliveryTime: "Same day",
    image: "🧺",
    rating: 4.8,
    reviews: 234
  },
  {
    id: 2,
    name: "Dry Cleaning",
    description: "Premium dry cleaning for delicate fabrics",
    price: 500,
    category: "Cleaning",
    unit: "per item",
    deliveryTime: "24 hours",
    image: "👔",
    rating: 4.9,
    reviews: 189
  },
  {
    id: 3,
    name: "Ironing Service",
    description: "Professional pressing and ironing",
    price: 150,
    category: "Pressing",
    unit: "per item",
    deliveryTime: "Same day",
    image: "👕",
    rating: 4.7,
    reviews: 156
  },
  {
    id: 4,
    name: "Express Service",
    description: "Same-day service with rush fee",
    price: 350,
    category: "Express",
    unit: "per kg",
    deliveryTime: "4 hours",
    image: "⚡",
    rating: 4.6,
    reviews: 98
  },
  {
    id: 5,
    name: "Bedding & Linen",
    description: "Large items like bedsheets and curtains",
    price: 300,
    category: "Washing",
    unit: "per item",
    deliveryTime: "24 hours",
    image: "🛏️",
    rating: 4.8,
    reviews: 145
  },
  {
    id: 6,
    name: "Carpet Cleaning",
    description: "Deep cleaning for carpets and rugs",
    price: 800,
    category: "Cleaning",
    unit: "per sq meter",
    deliveryTime: "48 hours",
    image: "🧹",
    rating: 4.7,
    reviews: 87
  },
  {
    id: 7,
    name: "Shoe Cleaning",
    description: "Professional shoe washing and polishing",
    price: 250,
    category: "Cleaning",
    unit: "per pair",
    deliveryTime: "24 hours",
    image: "👟",
    rating: 4.5,
    reviews: 112
  },
  {
    id: 8,
    name: "Suit Press",
    description: "Professional suit pressing and steaming",
    price: 400,
    category: "Pressing",
    unit: "per suit",
    deliveryTime: "Same day",
    image: "🤵",
    rating: 4.9,
    reviews: 76
  },
  {
    id: 9,
    name: "Stain Removal",
    description: "Specialized stain treatment",
    price: 300,
    category: "Cleaning",
    unit: "per item",
    deliveryTime: "24 hours",
    image: "✨",
    rating: 4.8,
    reviews: 134
  },
  {
    id: 10,
    name: "Alteration Service",
    description: "Basic clothing alterations and repairs",
    price: 350,
    category: "Repairs",
    unit: "per item",
    deliveryTime: "48 hours",
    image: "🧵",
    rating: 4.6,
    reviews: 92
  },
  {
    id: 11,
    name: "Leather Cleaning",
    description: "Specialized cleaning for leather items",
    price: 600,
    category: "Cleaning",
    unit: "per item",
    deliveryTime: "48 hours",
    image: "🧥",
    rating: 4.7,
    reviews: 68
  },
  {
    id: 12,
    name: "Bulk Laundry",
    description: "Discounted rate for large loads (10kg+)",
    price: 180,
    category: "Washing",
    unit: "per kg",
    deliveryTime: "24 hours",
    image: "🧺",
    rating: 4.8,
    reviews: 156
  }
];

const MtaaLoopLaundromatCustomer = () => {
  // Get business type from URL or default to 'laundromat'
  const businessTypeName = 'laundry'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading laundromat...</p>
        </div>
      </div>
    );
  }

  if (!businessType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Business type not found</p>
        </div>
      </div>
    );
  }

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || service.category?.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (serviceId: number) => {
    setCart(prev => ({
      ...prev,
      [serviceId]: (prev[serviceId] || 0) + 1
    }));
    toast.success("Added to cart");
  };

  const removeFromCart = (serviceId: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[serviceId] > 1) {
        newCart[serviceId]--;
      } else {
        delete newCart[serviceId];
      }
      return newCart;
    });
    toast.success("Removed from cart");
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const service = services.find(s => s.id === id);
      return sum + (service?.base_price || 0) * qty;
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6 mb-8 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/home">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                  🧺 MtaaLoop Laundromat
                </h1>
                <p className="text-blue-100">Professional laundry services at your doorstep</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-white text-blue-600 px-4 py-2 text-lg">
                <Clock className="w-4 h-4 mr-2" />
                Open 7AM - 10PM
              </Badge>
            </div>
          </div>
        </header>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-[200px] bg-white">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white">
            <TabsTrigger value="services" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Shirt className="w-4 h-4 mr-2" />
              Services
            </TabsTrigger>
            <TabsTrigger value="about" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              About
            </TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Star className="w-4 h-4 mr-2" />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map(service => (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="text-5xl mb-2">{service.images?.[0] || "🧺"}</div>
                      <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200">
                        {service.category?.name || 'Laundry'}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <CardDescription className="mb-3">{service.description}</CardDescription>
                    <div className="text-sm text-muted-foreground mb-2">
                      <div>Unit: {service.unit}</div>
                      <div>Stock: {service.stock_quantity || 0} available</div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          KSh {service.base_price}
                        </div>
                        <div className="text-xs text-muted-foreground">{service.unit}</div>
                      </div>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Same day
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="ml-1 font-semibold">{service.average_rating}</span>
                      </div>
                      <span className="text-muted-foreground">({service.review_count} reviews)</span>
                    </div>


                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No services found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            )}
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>About MtaaLoop Laundromat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    Our Services
                  </h3>
                  <p className="text-muted-foreground">
                    We offer comprehensive laundry services including washing, dry cleaning, ironing, and specialized care for delicate items. With pickup and delivery available, we make laundry day effortless.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-blue-600" />
                    Delivery Information
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Same-day service available for express orders</li>
                    <li>• Free pickup and delivery for orders over KSh 1,000</li>
                    <li>• Track your laundry in real-time</li>
                    <li>• Flexible pickup and delivery time slots</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Wind className="w-5 h-5 text-blue-600" />
                    Quality Guarantee
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Eco-friendly detergents and processes</li>
                    <li>• Professional equipment and techniques</li>
                    <li>• 100% satisfaction guarantee</li>
                    <li>• Experienced and trained staff</li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                  <Card className="bg-blue-50">
                    <CardContent className="pt-6 text-center">
                      <div className="text-3xl font-bold text-blue-600">500+</div>
                      <div className="text-sm text-muted-foreground">Happy Customers</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-purple-50">
                    <CardContent className="pt-6 text-center">
                      <div className="text-3xl font-bold text-purple-600">4.8</div>
                      <div className="text-sm text-muted-foreground">Average Rating</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-pink-50">
                    <CardContent className="pt-6 text-center">
                      <div className="text-3xl font-bold text-pink-600">24/7</div>
                      <div className="text-sm text-muted-foreground">Support Available</div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-2 text-2xl font-bold">4.8</span>
                  </div>
                  <div className="text-muted-foreground">Based on 1,234 reviews</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    name: "Sarah M.",
                    rating: 5,
                    comment: "Excellent service! My clothes came back perfectly cleaned and folded. The pickup and delivery was so convenient.",
                    date: "2 days ago",
                    service: "Wash & Fold"
                  },
                  {
                    name: "John K.",
                    rating: 5,
                    comment: "Best dry cleaning in town. They handled my suit with great care. Highly recommend!",
                    date: "1 week ago",
                    service: "Dry Cleaning"
                  },
                  {
                    name: "Mary W.",
                    rating: 4,
                    comment: "Good service and reasonable prices. The express service saved me when I needed clean clothes urgently.",
                    date: "2 weeks ago",
                    service: "Express Service"
                  },
                  {
                    name: "David O.",
                    rating: 5,
                    comment: "Professional ironing service. My shirts look brand new. Will definitely use again!",
                    date: "3 weeks ago",
                    service: "Ironing Service"
                  }
                ].map((review, index) => (
                  <div key={index} className="border-b pb-4 last:border-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold">{review.name}</div>
                        <div className="text-sm text-muted-foreground">{review.date}</div>
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <Badge variant="secondary" className="mb-2">{review.service}</Badge>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Cart Button */}
      {getTotalItems() > 0 && (
        <Link to="/cart">
          <Button
            className="fixed bottom-6 right-6 h-16 px-6 rounded-full shadow-2xl bg-blue-600 hover:bg-blue-700 text-white"
            size="lg"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            <div className="flex flex-col items-start">
              <span className="text-sm">Cart ({getTotalItems()})</span>
              <span className="text-lg font-bold">KSh {getTotalPrice()}</span>
            </div>
          </Button>
        </Link>
      )}
    </div>
  );
};

export default MtaaLoopLaundromatCustomer;
