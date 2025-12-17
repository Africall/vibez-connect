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
  Dumbbell,
  Heart,
  Users,
  Timer,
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

const mockMemberships = [
  {
    id: 1,
    name: "Day Pass",
    description: "Single day access to all facilities",
    price: 500,
    category: "Passes",
    duration: "1 day",
    features: ["Full gym access", "Locker room", "Shower facilities"],
    image: "🏋️",
    rating: 4.5,
    reviews: 312
  },
  {
    id: 2,
    name: "Monthly Membership",
    description: "Full access for 30 days",
    price: 3500,
    category: "Memberships",
    duration: "30 days",
    features: ["Unlimited gym access", "Free fitness assessment", "1 PT session"],
    image: "💪",
    rating: 4.8,
    reviews: 567
  },
  {
    id: 3,
    name: "Quarterly Membership",
    description: "3 months of unlimited access",
    price: 9000,
    category: "Memberships",
    duration: "90 days",
    features: ["Unlimited access", "3 PT sessions", "Nutrition consultation"],
    image: "🏆",
    rating: 4.9,
    reviews: 234
  },
  {
    id: 4,
    name: "Annual Membership",
    description: "Best value - full year access",
    price: 30000,
    category: "Memberships",
    duration: "365 days",
    features: ["Unlimited access", "12 PT sessions", "Guest passes", "Priority booking"],
    image: "⭐",
    rating: 4.9,
    reviews: 178
  }
];

const mockClasses = [
  {
    id: 5,
    name: "Aerobics Class",
    description: "High-energy cardio workout",
    price: 300,
    category: "Classes",
    duration: "45 mins",
    schedule: "Mon, Wed, Fri - 6:00 AM",
    instructor: "Jane Wanjiku",
    image: "🤸‍♀️",
    rating: 4.7,
    reviews: 189
  },
  {
    id: 6,
    name: "Yoga Session",
    description: "Relaxing mind-body workout",
    price: 400,
    category: "Classes",
    duration: "60 mins",
    schedule: "Tue, Thu, Sat - 7:00 AM",
    instructor: "Amina Hassan",
    image: "🧘‍♀️",
    rating: 4.8,
    reviews: 234
  },
  {
    id: 7,
    name: "Spinning Class",
    description: "Intense indoor cycling",
    price: 350,
    category: "Classes",
    duration: "45 mins",
    schedule: "Mon-Fri - 5:30 PM",
    instructor: "Peter Ochieng",
    image: "🚴",
    rating: 4.6,
    reviews: 156
  },
  {
    id: 8,
    name: "Zumba Dance",
    description: "Fun dance fitness party",
    price: 300,
    category: "Classes",
    duration: "60 mins",
    schedule: "Sat, Sun - 10:00 AM",
    instructor: "Mary Akinyi",
    image: "💃",
    rating: 4.9,
    reviews: 312
  },
  {
    id: 9,
    name: "Personal Training (1 Session)",
    description: "One-on-one with certified trainer",
    price: 1500,
    category: "Training",
    duration: "60 mins",
    schedule: "By appointment",
    instructor: "Various",
    image: "🏋️‍♂️",
    rating: 4.8,
    reviews: 145
  },
  {
    id: 10,
    name: "PT Package (10 Sessions)",
    description: "Personal training bundle - save 20%",
    price: 12000,
    category: "Training",
    duration: "10 x 60 mins",
    schedule: "Flexible scheduling",
    instructor: "Dedicated trainer",
    image: "💪",
    rating: 4.9,
    reviews: 89
  },
  {
    id: 11,
    name: "Boxing Fitness",
    description: "Non-contact boxing workout",
    price: 400,
    category: "Classes",
    duration: "45 mins",
    schedule: "Tue, Thu - 6:00 PM",
    instructor: "John Kamau",
    image: "🥊",
    rating: 4.7,
    reviews: 167
  },
  {
    id: 12,
    name: "CrossFit Class",
    description: "High-intensity functional training",
    price: 500,
    category: "Classes",
    duration: "60 mins",
    schedule: "Mon, Wed, Fri - 5:00 PM",
    instructor: "Kevin Mutua",
    image: "🏃",
    rating: 4.8,
    reviews: 198
  }
];

const allItems = [...mockMemberships, ...mockClasses];

const MtaaLoopGym = () => {
  // Get business type from URL or default to 'gym'
  const businessTypeName = 'gym'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: items = [], isLoading: itemsLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<Array<{ id: string | number; name: string; base_price: number; quantity?: number; unit?: string; [key: string]: unknown }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading gym...</p>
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

  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category?.name === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: { id: string | number; name: string; base_price: number }) => {
    if (cart.some(c => c.id === item.id)) {
      toast.error("Already in cart");
      return;
    }
    setCart([...cart, item]);
    toast.success(`${item.name} added to cart`);
  };

  const removeFromCart = (id: string | number) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const getTotalPrice = () => cart.reduce((sum, item) => sum + item.base_price, 0);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Memberships": return <Heart className="w-5 h-5" />;
      case "Classes": return <Users className="w-5 h-5" />;
      case "Training": return <Dumbbell className="w-5 h-5" />;
      default: return <Dumbbell className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Gym</h1>
                <p className="text-blue-100">Fitness center memberships & workout classes</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-blue-100">Cart Total</div>
              </div>
              <Button className="bg-white text-blue-600 hover:bg-blue-50 relative">
                <Calendar className="w-4 h-4 mr-2" />
                Cart ({cart.length})
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <Tabs defaultValue="offerings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="offerings">Memberships & Classes</TabsTrigger>
            <TabsTrigger value="cart">Cart ({cart.length})</TabsTrigger>
            <TabsTrigger value="info">Gym Info</TabsTrigger>
          </TabsList>

          {/* Offerings Tab */}
          <TabsContent value="offerings" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search memberships & classes..."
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

            {/* Items Grid */}
            {itemsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading gym services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map((item) => {
                  const inCart = cart.some(c => c.id === item.id);

                  return (
                    <Card key={item.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">🏋️</div>
                          <Badge variant="secondary" className="text-xs">
                            {item.category?.name || 'Fitness'}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">{item.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="text-sm text-muted-foreground">
                            <div>Unit: {item.unit}</div>
                            <div>Stock: {item.stock_quantity || 0} available</div>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold text-green-600">
                              KSh {item.base_price.toLocaleString()}
                            </span>
                          </div>

                          <Button
                            className="w-full"
                            onClick={() => addToCart(item)}
                            disabled={inCart}
                            variant={inCart ? "secondary" : "default"}
                          >
                            {inCart ? "In Cart" : "Add to Cart"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredItems.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No gym services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Cart</h2>

            {cart.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Dumbbell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-600">Add a membership or class to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="text-3xl">🏋️</div>
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.unit}</p>
                            <p className="text-sm font-medium">KSh {item.base_price.toLocaleString()}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => removeFromCart(item.id)}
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
                      Proceed to Payment
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Info Tab */}
          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Gym Information</h2>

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
                      <span>5:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>6:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>7:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Dumbbell className="w-5 h-5" />
                    Facilities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Cardio zone with treadmills, bikes</li>
                    <li>• Free weights & weight machines</li>
                    <li>• Group fitness studio</li>
                    <li>• Locker rooms with showers</li>
                    <li>• Sauna & steam room</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Membership Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Free fitness assessment on signup</li>
                  <li>• Access to all group classes</li>
                  <li>• Personalized workout plans</li>
                  <li>• Member discounts at partner stores</li>
                  <li>• Flexible freeze options available</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopGym;
