import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Flower2, ShoppingCart, Info, Search, Clock, Phone, MapPin, Star, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const products = [
  {
    id: 1,
    name: "Red Rose Bouquet",
    category: "Bouquets",
    price: 2500,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=300&fit=crop",
    description: "12 fresh red roses with elegant wrapping"
  },
  {
    id: 2,
    name: "Mixed Flower Arrangement",
    category: "Arrangements",
    price: 3500,
    duration: "Custom",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&h=300&fit=crop",
    description: "Beautiful mixed seasonal flowers in a vase"
  },
  {
    id: 3,
    name: "Wedding Decorations",
    category: "Events",
    price: 25000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1519167758481-83f29da8c1f5?w=400&h=300&fit=crop",
    description: "Complete floral decorations for wedding venues"
  },
  {
    id: 4,
    name: "Sunflower Bouquet",
    category: "Bouquets",
    price: 2000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1534246815201-c93b2c6ab8e8?w=400&h=300&fit=crop",
    description: "Bright and cheerful sunflowers"
  },
  {
    id: 5,
    name: "Orchid Plant",
    category: "Plants",
    price: 3000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1615485737275-c9a2e8cc2cd4?w=400&h=300&fit=crop",
    description: "Elegant orchid plant in decorative pot"
  },
  {
    id: 6,
    name: "Sympathy Wreath",
    category: "Sympathy",
    price: 5000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1583799055927-00b28c4d7088?w=400&h=300&fit=crop",
    description: "Respectful floral wreath for condolences"
  },
  {
    id: 7,
    name: "Birthday Flowers",
    category: "Occasions",
    price: 2800,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=300&fit=crop",
    description: "Colorful birthday flower arrangement"
  },
  {
    id: 8,
    name: "Table Centerpieces (Set of 5)",
    category: "Events",
    price: 8000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507834793609-85c80f8e07ec?w=400&h=300&fit=crop",
    description: "Elegant table centerpieces for events"
  },
  {
    id: 9,
    name: "Tulip Arrangement",
    category: "Arrangements",
    price: 3200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1523693916903-027d144a2fd7?w=400&h=300&fit=crop",
    description: "Fresh tulips in assorted colors"
  },
  {
    id: 10,
    name: "Get Well Soon Bouquet",
    category: "Occasions",
    price: 2300,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563181892-1c26e5ce3e67?w=400&h=300&fit=crop",
    description: "Cheerful flowers to brighten someone's day"
  }
];

const MtaaLoopFlorist = () => {
  // Get business type from URL or default to 'florist'
  const businessTypeName = 'florist'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: products = [], isLoading: productsLoading } = useProductsServices(businessType?.id);

  const [cart, setCart] = useState<{ id: string | number; name: string; base_price: number; quantity: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Create categories array with "all" option
  const categories = ["all", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading florist...</p>
        </div>
      </div>
    );
  }

  if (!businessType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Business type not found</p>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category?.name === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: { id: string | number; name: string; base_price: number; stock_quantity?: number }) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
      toast.success(`Added another ${product.name}`);
    } else {
      setCart([...cart, { id: product.id, name: product.name, base_price: product.base_price, quantity: 1 }]);
      toast.success(`${product.name} added to cart`);
    }
  };

  const updateQuantity = (id: string | number, change: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + change);
        if (newQuantity === 0) {
          toast.info("Item removed from cart");
          return null;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as typeof cart);
  };

  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.base_price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-purple-50">
      <div className="bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <Flower2 className="w-16 h-16" />
            <h1 className="text-4xl md:text-5xl font-bold">MtaaLoop Florist</h1>
          </motion.div>
          <p className="text-center text-xl text-pink-100">Fresh Flowers, Bouquets, and Event Decorations</p>
          <div className="mt-6 flex items-center justify-center gap-6 text-pink-100">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Same Day Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span>+254 700 000 000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">
              Cart {getTotalItems() > 0 && `(${getTotalItems()})`}
            </TabsTrigger>
            <TabsTrigger value="info">Info</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search flowers..."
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

            {/* Products Grid */}
            {productsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading floral products...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader className="p-0">
                        <div className="w-full h-48 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-t-lg flex items-center justify-center">
                          <Flower2 className="w-16 h-16 text-white" />
                        </div>
                      </CardHeader>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-lg">{product.name}</CardTitle>
                          <Badge variant="secondary">{product.category?.name || 'Florist'}</Badge>
                        </div>
                        <CardDescription className="mb-3">{product.description}</CardDescription>
                        <div className="text-sm text-muted-foreground mb-2">
                          <div>Unit: {product.unit}</div>
                          <div>Stock: {product.stock_quantity || 0} available</div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-fuchsia-600">KSh {product.base_price.toLocaleString()}</span>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          onClick={() => addToCart(product)}
                          className="w-full bg-fuchsia-600 hover:bg-fuchsia-700"
                        >
                          Add to Cart
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
                {filteredProducts.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No floral products found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="cart">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6" />
                  Your Cart
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg">Your cart is empty</p>
                    <p className="text-sm">Add some beautiful flowers to brighten your day</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-600">KSh {item.base_price.toLocaleString()}</p>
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
                            <p className="font-bold text-fuchsia-600">
                              KSh {(item.base_price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold">Total:</span>
                        <span className="text-2xl font-bold text-fuchsia-600">
                          KSh {getTotalPrice().toLocaleString()}
                        </span>
                      </div>
                      <Button className="w-full bg-fuchsia-600 hover:bg-fuchsia-700" size="lg">
                        Proceed to Checkout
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
                  Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-fuchsia-600" />
                    Contact
                  </h3>
                  <p className="text-gray-600 mb-2">Phone: +254 700 000 000</p>
                  <p className="text-gray-600 mb-2">Email: florist@mtaaloop.com</p>
                  <p className="text-gray-600">Same day delivery available</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-fuchsia-600" />
                    Delivery
                  </h3>
                  <p className="text-gray-600">Free delivery within your estate. Event setup services available.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-fuchsia-600" />
                    Hours
                  </h3>
                  <p className="text-gray-600">Monday - Saturday: 8:00 AM - 7:00 PM</p>
                  <p className="text-gray-600">Sunday: 9:00 AM - 5:00 PM</p>
                </div>

                <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                  <h3 className="font-semibold text-lg mb-2 text-pink-800">Fresh & Beautiful</h3>
                  <p className="text-pink-700 text-sm">
                    All our flowers are freshly sourced and arranged by experienced florists. 
                    Perfect for weddings, birthdays, sympathy, or just because!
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

export default MtaaLoopFlorist;
