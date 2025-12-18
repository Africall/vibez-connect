import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  Shield,
  Wine,
  Beer,
  Martini,
  Package,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/contexts/CartContext";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

// Mock data for liquor products
const mockProducts = [
  {
    id: 1,
    name: "Tusker Lager Beer",
    description: "Premium Kenyan lager beer, 500ml cans",
    price: 250,
    category: "Beer",
    brand: "Tusker",
    size: "500ml",
    alcoholContent: "4.2%",
    stock: 45,
    image: "🍺",
    rating: 4.5,
    reviews: 128
  },
  {
    id: 2,
    name: "Guinness Foreign Extra Stout",
    description: "Rich and creamy Irish stout, 500ml",
    price: 350,
    category: "Beer",
    brand: "Guinness",
    size: "500ml",
    alcoholContent: "7.5%",
    stock: 32,
    image: "🍺",
    rating: 4.8,
    reviews: 89
  },
  {
    id: 3,
    name: "Kenyan Wines Cabernet Sauvignon",
    description: "Full-bodied red wine from Kenyan vineyards",
    price: 1800,
    category: "Wine",
    brand: "Kenyan Wines",
    size: "750ml",
    alcoholContent: "13.5%",
    stock: 18,
    image: "🍷",
    rating: 4.3,
    reviews: 45
  },
  {
    id: 4,
    name: "Jameson Irish Whiskey",
    description: "Triple distilled Irish whiskey, smooth and rich",
    price: 4500,
    category: "Spirits",
    brand: "Jameson",
    size: "750ml",
    alcoholContent: "40%",
    stock: 12,
    image: "🥃",
    rating: 4.7,
    reviews: 67
  },
  {
    id: 5,
    name: "Smirnoff Vodka",
    description: "Premium vodka, perfect for cocktails",
    price: 2200,
    category: "Spirits",
    brand: "Smirnoff",
    size: "750ml",
    alcoholContent: "40%",
    stock: 25,
    image: "🍸",
    rating: 4.4,
    reviews: 92
  },
  {
    id: 6,
    name: "Savanna Dry Cider",
    description: "Refreshing Kenyan cider, 500ml",
    price: 280,
    category: "Cider",
    brand: "Savanna",
    size: "500ml",
    alcoholContent: "5.5%",
    stock: 38,
    image: "🍺",
    rating: 4.2,
    reviews: 156
  },
  {
    id: 7,
    name: "Johnnie Walker Red Label",
    description: "Iconic blended Scotch whisky",
    price: 3800,
    category: "Spirits",
    brand: "Johnnie Walker",
    size: "750ml",
    alcoholContent: "40%",
    stock: 15,
    image: "🥃",
    rating: 4.6,
    reviews: 78
  },
  {
    id: 8,
    name: "White Cap Lager",
    description: "Light and refreshing pilsner, 500ml",
    price: 220,
    category: "Beer",
    brand: "White Cap",
    size: "500ml",
    alcoholContent: "4.0%",
    stock: 52,
    image: "🍺",
    rating: 4.1,
    reviews: 203
  }
];

const MtaaLoopLiquorStore = () => {
  const navigate = useNavigate();
  
  // Get business type from URL or default to 'liquor-store'
  const businessTypeName = 'liquor_store';

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: products = [], isLoading: productsLoading } = useProductsServices(businessType?.id);

  // Use global cart context
  const { items: cartItems, addItem, updateQuantity: updateCartQuantity, getTotal } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading liquor store...</p>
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

  const handleAddToCart = (product) => {
    // Format product for cart with MtaaLoop-specific metadata
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.base_price,
      quantity: 1,
      image: "🍺", // Default icon for liquor
      vendorId: "MtaaLoopLiquorStore",
      vendorName: "MtaaLoop Liquor Store",
      category: "Liquor Store",
      businessTypeId: businessType?.id,
      isMtaaLoopManaged: true,
      productServiceId: product.id, // Reference to products_services table
    };
    
    addItem(cartItem);
    toast.success(`${product.name} added to cart`);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    updateCartQuantity(productId, newQuantity);
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => getTotal();

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Beer": return <Beer className="w-5 h-5" />;
      case "Wine": return <Wine className="w-5 h-5" />;
      case "Spirits": return <Martini className="w-5 h-5" />;
      case "Cider": return <Beer className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-amber-600 to-red-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Liquor Store</h1>
                <p className="text-amber-100">Premium beverages delivered to your door</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-amber-100">Cart Total</div>
              </div>
              <Button className="bg-white text-amber-600 hover:bg-amber-50 relative">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          </div>
        </header>

        {/* Age Verification Notice */}
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-amber-600" />
              <div>
                <h3 className="font-semibold text-amber-800">Age Verification Required</h3>
                <p className="text-sm text-amber-700">You must be 18+ to purchase alcoholic beverages. ID may be required for delivery.</p>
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
                  placeholder="Search products..."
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
                <span>Loading liquor products...</span>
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
                          <div className="text-4xl">🍺</div>
                          <Badge variant="secondary" className="text-xs">
                            {product.category?.name || 'Product'}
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
                                onClick={() => handleUpdateQuantity(product.id, quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="font-medium min-w-8 text-center">{quantity}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleUpdateQuantity(product.id, quantity + 1)}
                                disabled={quantity >= (product.stock_quantity || 0)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              className="w-full"
                              onClick={() => handleAddToCart(product)}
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
                    No liquor products found. Please check back later!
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
                  <p className="text-gray-600">Add some beverages to get started!</p>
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
                            <p className="text-sm text-muted-foreground">{item.vendorName}</p>
                            <p className="text-sm font-medium">KSh {item.price.toLocaleString()} each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-medium min-w-8 text-center">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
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
                        <span>KSh 200</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-3">
                        <span>Total</span>
                        <span>KSh {(getTotalPrice() + 200).toLocaleString()}</span>
                      </div>
                    </div>
                    <Button 
                      className="w-full mt-4" 
                      size="lg"
                      onClick={() => navigate('/checkout')}
                    >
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
                    Delivery Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>10:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>11:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>12:00 PM - 8:00 PM</span>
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
                      <span className="font-medium">KSh 200</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone B (Suburbs)</span>
                      <span className="font-medium">KSh 350</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone C (Outer)</span>
                      <span className="font-medium">KSh 500</span>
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
                  <li>• Valid ID required for alcohol delivery (18+ only)</li>
                  <li>• Orders over KSh 5,000 qualify for free delivery</li>
                  <li>• Delivery within 30-60 minutes in Nairobi CBD</li>
                  <li>• Cash on delivery available</li>
                  <li>• Contactless delivery option available</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopLiquorStore;
