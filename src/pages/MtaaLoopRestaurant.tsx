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
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Star,
  Truck,
  Clock,
  MapPin,
  Phone,
  ChefHat,
  Utensils,
  Coffee,
  IceCream,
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

// Mock data for restaurant menu items
const mockMenuItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice with tender chicken, spices, and boiled egg",
    price: 450,
    category: "Main Course",
    cuisine: "Indian",
    spiceLevel: "Medium",
    preparationTime: "25 mins",
    image: "🍛",
    rating: 4.7,
    reviews: 156,
    available: true
  },
  {
    id: 2,
    name: "Beef Stew with Ugali",
    description: "Traditional Kenyan beef stew served with white maize meal",
    price: 380,
    category: "Main Course",
    cuisine: "Kenyan",
    spiceLevel: "Mild",
    preparationTime: "20 mins",
    image: "🍖",
    rating: 4.5,
    reviews: 203,
    available: true
  },
  {
    id: 3,
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, mozzarella, and fresh basil",
    price: 650,
    category: "Main Course",
    cuisine: "Italian",
    spiceLevel: "Mild",
    preparationTime: "15 mins",
    image: "🍕",
    rating: 4.6,
    reviews: 89,
    available: true
  },
  {
    id: 4,
    name: "Grilled Chicken Salad",
    description: "Mixed greens with grilled chicken, cherry tomatoes, and vinaigrette",
    price: 320,
    category: "Salads",
    cuisine: "International",
    spiceLevel: "Mild",
    preparationTime: "10 mins",
    image: "🥗",
    rating: 4.3,
    reviews: 67,
    available: true
  },
  {
    id: 5,
    name: "Fish and Chips",
    description: "Crispy battered fish with golden fries and tartar sauce",
    price: 520,
    category: "Main Course",
    cuisine: "British",
    spiceLevel: "Mild",
    preparationTime: "18 mins",
    image: "🐟",
    rating: 4.4,
    reviews: 134,
    available: true
  },
  {
    id: 6,
    name: "Chocolate Brownie Sundae",
    description: "Warm chocolate brownie with vanilla ice cream and chocolate sauce",
    price: 280,
    category: "Desserts",
    cuisine: "American",
    spiceLevel: "None",
    preparationTime: "5 mins",
    image: "🍫",
    rating: 4.8,
    reviews: 92,
    available: true
  },
  {
    id: 7,
    name: "Fresh Orange Juice",
    description: "Freshly squeezed orange juice, no added sugar",
    price: 150,
    category: "Beverages",
    cuisine: "Fresh",
    spiceLevel: "None",
    preparationTime: "2 mins",
    image: "🍊",
    rating: 4.2,
    reviews: 178,
    available: true
  },
  {
    id: 8,
    name: "Chapati with Chicken Curry",
    description: "Soft chapati bread served with spicy chicken curry",
    price: 350,
    category: "Main Course",
    cuisine: "East African",
    spiceLevel: "Hot",
    preparationTime: "15 mins",
    image: "🫓",
    rating: 4.5,
    reviews: 145,
    available: true
  }
];

const MtaaLoopRestaurant = () => {
  // Get business type from URL or default to 'restaurant'
  const businessTypeName = 'restaurant'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: menuItems = [], isLoading: productsLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading restaurant...</p>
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

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category?.name === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCartItems(cartItems.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
    toast.success(`${item.name} added to cart`);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Main Course": return <Utensils className="w-5 h-5" />;
      case "Salads": return <ChefHat className="w-5 h-5" />;
      case "Beverages": return <Coffee className="w-5 h-5" />;
      case "Desserts": return <IceCream className="w-5 h-5" />;
      default: return <Utensils className="w-5 h-5" />;
    }
  };

  const getSpiceColor = (spiceLevel) => {
    switch (spiceLevel) {
      case "Mild": return "bg-green-100 text-green-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Hot": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Restaurant</h1>
                <p className="text-orange-100">Delicious meals delivered fresh to your door</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-orange-100">Cart Total</div>
              </div>
              <Button className="bg-white text-orange-600 hover:bg-orange-50 relative">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          </div>
        </header>

        {/* Restaurant Info */}
        <Card className="mb-6 border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl">🏪</div>
                <div>
                  <h3 className="font-semibold text-orange-800">MtaaLoop Kitchen</h3>
                  <div className="flex items-center gap-4 text-sm text-orange-700">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.6 (247 reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>20-35 min delivery</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>Nairobi CBD</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-orange-700">Open until 10:00 PM</div>
                <div className="text-sm font-medium text-orange-800">Free delivery over KSh 1,000</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="menu" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="delivery">Delivery Info</TabsTrigger>
          </TabsList>

          {/* Menu Tab */}
          <TabsContent value="menu" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search menu items..."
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

            {/* Menu Items Grid */}
            {productsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading restaurant menu...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map((item) => {
                  const cartItem = cartItems.find(cartItem => cartItem.id === item.id);
                  const quantity = cartItem?.quantity || 0;

                  return (
                    <Card key={item.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">🍽️</div>
                          <Badge variant="outline" className="text-xs">
                            {item.category?.name || 'Dish'}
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

                          {quantity > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.id, quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="font-medium min-w-8 text-center">{quantity}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.id, quantity + 1)}
                                disabled={quantity >= (item.stock_quantity || 0)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              className="w-full"
                              onClick={() => addToCart(item)}
                              disabled={(item.stock_quantity || 0) === 0}
                            >
                              {(item.stock_quantity || 0) === 0 ? "Out of Stock" : "Add to Cart"}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredItems.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No menu items found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Order</h2>

            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-600">Add some delicious food to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="text-3xl">{item.image}</div>
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.cuisine} • {item.spiceLevel} spice</p>
                            <p className="text-sm font-medium">KSh {item.price.toLocaleString()} each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-medium min-w-8 text-center">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="font-bold">KSh {(item.price * item.quantity).toLocaleString()}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-gray-50">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>KSh {getTotalPrice().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>KSh {getTotalPrice() >= 1000 ? 0 : 150}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-3">
                        <span>Total</span>
                        <span>KSh {(getTotalPrice() + (getTotalPrice() >= 1000 ? 0 : 150)).toLocaleString()}</span>
                      </div>
                      {getTotalPrice() >= 1000 && (
                        <div className="text-sm text-green-600 font-medium">
                          🎉 Free delivery applied!
                        </div>
                      )}
                    </div>
                    <Button className="w-full mt-4" size="lg">
                      Place Order
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Delivery Info Tab */}
          <TabsContent value="delivery" className="space-y-6">
            <h2 className="text-2xl font-bold">Delivery Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Restaurant Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>12:00 PM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>12:00 PM - 9:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Delivery Zones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Zone A (CBD)</span>
                      <span className="font-medium">KSh 150</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone B (Westlands/Kilimani)</span>
                      <span className="font-medium">KSh 200</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone C (Suburbs)</span>
                      <span className="font-medium">KSh 300</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Policy</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Free delivery for orders over KSh 1,000</li>
                  <li>• Average delivery time: 20-35 minutes</li>
                  <li>• Contactless delivery option available</li>
                  <li>• Food arrives hot and fresh with thermal packaging</li>
                  <li>• Track your order in real-time</li>
                  <li>• 100% satisfaction guarantee or full refund</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopRestaurant;
