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
  Package,
  Beef,
  Fish,
  Drumstick,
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

const mockProducts = [
  {
    id: 1,
    name: "Fresh Beef (Nyama)",
    description: "Premium quality beef, per kg",
    price: 650,
    category: "Beef",
    cut: "Mixed Cuts",
    weight: "1kg",
    stock: 25,
    image: "🥩",
    rating: 4.8,
    reviews: 189
  },
  {
    id: 2,
    name: "Beef Mince (Ground Beef)",
    description: "Freshly ground beef for burgers & meatballs",
    price: 700,
    category: "Beef",
    cut: "Mince",
    weight: "1kg",
    stock: 15,
    image: "🥩",
    rating: 4.7,
    reviews: 145
  },
  {
    id: 3,
    name: "Chicken Whole",
    description: "Farm fresh whole chicken",
    price: 850,
    category: "Poultry",
    cut: "Whole",
    weight: "1.5kg",
    stock: 20,
    image: "🍗",
    rating: 4.6,
    reviews: 234
  },
  {
    id: 4,
    name: "Chicken Wings",
    description: "Perfect for frying or grilling",
    price: 550,
    category: "Poultry",
    cut: "Wings",
    weight: "1kg",
    stock: 30,
    image: "🍗",
    rating: 4.5,
    reviews: 178
  },
  {
    id: 5,
    name: "Goat Meat (Mbuzi)",
    description: "Fresh goat meat, bone-in",
    price: 800,
    category: "Goat",
    cut: "Mixed Cuts",
    weight: "1kg",
    stock: 18,
    image: "🥩",
    rating: 4.9,
    reviews: 156
  },
  {
    id: 6,
    name: "Tilapia Fish",
    description: "Fresh Lake Victoria tilapia",
    price: 450,
    category: "Fish",
    cut: "Whole",
    weight: "500g",
    stock: 40,
    image: "🐟",
    rating: 4.7,
    reviews: 198
  },
  {
    id: 7,
    name: "Pork Ribs",
    description: "Tender pork ribs for BBQ",
    price: 600,
    category: "Pork",
    cut: "Ribs",
    weight: "1kg",
    stock: 12,
    image: "🥓",
    rating: 4.6,
    reviews: 89
  },
  {
    id: 8,
    name: "Lamb Chops",
    description: "Premium lamb chops",
    price: 950,
    category: "Lamb",
    cut: "Chops",
    weight: "500g",
    stock: 10,
    image: "🥩",
    rating: 4.8,
    reviews: 67
  },
  {
    id: 9,
    name: "Beef Steak (Fillet)",
    description: "Premium beef fillet steak",
    price: 1200,
    category: "Beef",
    cut: "Fillet",
    weight: "500g",
    stock: 8,
    image: "🥩",
    rating: 4.9,
    reviews: 112
  },
  {
    id: 10,
    name: "Chicken Breast",
    description: "Boneless chicken breast",
    price: 650,
    category: "Poultry",
    cut: "Breast",
    weight: "1kg",
    stock: 25,
    image: "🍗",
    rating: 4.6,
    reviews: 203
  },
  {
    id: 11,
    name: "Nile Perch Fillet",
    description: "Fresh Nile perch, filleted",
    price: 750,
    category: "Fish",
    cut: "Fillet",
    weight: "1kg",
    stock: 15,
    image: "🐟",
    rating: 4.7,
    reviews: 134
  },
  {
    id: 12,
    name: "Beef Liver",
    description: "Fresh beef liver",
    price: 400,
    category: "Offal",
    cut: "Liver",
    weight: "500g",
    stock: 20,
    image: "🥩",
    rating: 4.4,
    reviews: 78
  }
];

const MtaaLoopButchery = () => {
  // Get business type from URL or default to 'butchery'
  const businessTypeName = 'butchery'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: products = [], isLoading: productsLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; stock_quantity?: number; unit?: string; [key: string]: unknown }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading butchery...</p>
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

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category?.name === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: { id: string | number; name: string; base_price: number; stock_quantity?: number }) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (productId: string | number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.base_price * item.quantity), 0);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Beef": return <Beef className="w-5 h-5" />;
      case "Poultry": return <Drumstick className="w-5 h-5" />;
      case "Fish": return <Fish className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-red-700 to-red-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Butchery</h1>
                <p className="text-red-100">Fresh meat, chicken & fish daily</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-red-100">Cart Total</div>
              </div>
              <Button className="bg-white text-red-600 hover:bg-red-50 relative">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          </div>
        </header>

        {/* Freshness Guarantee */}
        <Card className="mb-6 border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Beef className="w-6 h-6 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-800">Freshness Guaranteed</h3>
                <p className="text-sm text-red-700">All our meat is sourced fresh daily from certified suppliers.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="delivery">Delivery Info</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search meat products..."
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

            {/* Products Grid */}
            {productsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading butchery products...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => {
                  const cartItem = cartItems.find(item => item.id === product.id);
                  const quantity = cartItem?.quantity || 0;

                  return (
                    <Card key={product.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">🥩</div>
                          <Badge variant="secondary" className="text-xs">
                            {product.category?.name || 'Meat'}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{product.unit}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="text-sm text-muted-foreground">
                            <div>Stock: {product.stock_quantity || 0} available</div>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold text-green-600">
                              KSh {product.base_price.toLocaleString()}
                            </span>
                          </div>

                          {quantity > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="font-medium min-w-8 text-center">{quantity}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                disabled={quantity >= (product.stock_quantity || 0)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              className="w-full"
                              onClick={() => addToCart(product)}
                              disabled={(product.stock_quantity || 0) === 0}
                            >
                              {(product.stock_quantity || 0) === 0 ? "Out of Stock" : "Add to Cart"}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredProducts.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No butchery products found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Cart</h2>

            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-600">Add some fresh meat to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="text-3xl">🥩</div>
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.unit}</p>
                            <p className="text-sm font-medium">KSh {item.base_price.toLocaleString()} each</p>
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
                              disabled={item.quantity >= (item.stock_quantity || 0)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="font-bold">KSh {(item.base_price * item.quantity).toLocaleString()}</div>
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
                        <span>KSh 150</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-3">
                        <span>Total</span>
                        <span>KSh {(getTotalPrice() + 150).toLocaleString()}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4" size="lg">
                      Proceed to Checkout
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
                    Operating Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Saturday</span>
                      <span>6:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>7:00 AM - 5:00 PM</span>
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
                      <span>Within Estate</span>
                      <span className="font-medium">KSh 150</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Nearby Areas</span>
                      <span className="font-medium">KSh 250</span>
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
                  <li>• All meat is freshly cut and packed</li>
                  <li>• Cold chain delivery maintained</li>
                  <li>• Orders over KSh 3,000 get free delivery</li>
                  <li>• Custom cuts available on request</li>
                  <li>• M-Pesa & Cash on delivery accepted</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopButchery;
