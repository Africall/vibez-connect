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
  Clock,
  Flame,
  Package,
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
  { id: 1, name: "LPG Refill 6kg", description: "Cooking gas cylinder refill", price: 1800, category: "LPG Refills", brand: "K-Gas", stock: 50, image: "🔥", rating: 4.8, reviews: 456 },
  { id: 2, name: "LPG Refill 13kg", description: "Large cooking gas refill", price: 3500, category: "LPG Refills", brand: "K-Gas", stock: 40, image: "🔥", rating: 4.8, reviews: 389 },
  { id: 3, name: "LPG Refill 22kg", description: "Commercial size refill", price: 5500, category: "LPG Refills", brand: "Pro-Gas", stock: 20, image: "🔥", rating: 4.7, reviews: 178 },
  { id: 4, name: "New 6kg Cylinder + Gas", description: "Complete new setup", price: 4500, category: "New Cylinders", brand: "K-Gas", stock: 15, image: "🛢️", rating: 4.9, reviews: 234 },
  { id: 5, name: "New 13kg Cylinder + Gas", description: "Complete new setup", price: 8500, category: "New Cylinders", brand: "K-Gas", stock: 10, image: "🛢️", rating: 4.9, reviews: 198 },
  { id: 6, name: "Gas Regulator", description: "Standard gas regulator", price: 1200, category: "Accessories", brand: "Generic", stock: 30, image: "🔧", rating: 4.5, reviews: 156 },
  { id: 7, name: "Gas Hose Pipe (1.5m)", description: "Reinforced rubber hose", price: 500, category: "Accessories", brand: "Generic", stock: 50, image: "🔧", rating: 4.4, reviews: 189 },
  { id: 8, name: "Gas Leak Detector Spray", description: "Safety detection spray", price: 350, category: "Safety", brand: "Generic", stock: 40, image: "🧯", rating: 4.6, reviews: 134 },
  { id: 9, name: "Double Burner Gas Stove", description: "Table-top gas cooker", price: 3500, category: "Appliances", brand: "Hotpoint", stock: 12, image: "🍳", rating: 4.7, reviews: 267 },
  { id: 10, name: "Single Burner Gas Stove", description: "Portable gas cooker", price: 1500, category: "Appliances", brand: "Von", stock: 25, image: "🍳", rating: 4.5, reviews: 312 },
  { id: 11, name: "Gas Cylinder Trolley", description: "Easy cylinder transport", price: 2500, category: "Accessories", brand: "Generic", stock: 8, image: "🛒", rating: 4.3, reviews: 89 },
  { id: 12, name: "Fire Extinguisher 2kg", description: "Home safety essential", price: 3500, category: "Safety", brand: "Safaricom Fire", stock: 15, image: "🧯", rating: 4.8, reviews: 145 }
];

const MtaaLoopGasStation = () => {
  // Get business type from URL or default to 'gas-station'
  const businessTypeName = 'gas_station'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: products = [], isLoading: productsLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; stock_quantity?: number }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading gas station...</p>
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
      setCartItems(cartItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (productId: string | number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.base_price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Gas Station</h1>
                <p className="text-orange-100">LPG refills & cooking gas delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-orange-100">Cart Total</div>
              </div>
              <Button className="bg-white text-orange-600 hover:bg-orange-50"><ShoppingCart className="w-4 h-4 mr-2" />Cart ({getTotalItems()})</Button>
            </div>
          </div>
        </header>

        {/* Safety Notice */}
        <Card className="mb-6 border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Flame className="w-6 h-6 text-orange-600" />
              <div>
                <h3 className="font-semibold text-orange-800">Safety First!</h3>
                <p className="text-sm text-orange-700">Always check for gas leaks. Free safety inspection with every refill.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="delivery">Delivery Info</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search gas products..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Products Grid */}
            {productsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading gas products...</span>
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
                          <div className="text-4xl">🔥</div>
                          <Badge variant="secondary" className="text-xs">{product.category?.name || 'Gas Station'}</Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{product.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="text-sm text-muted-foreground">
                            <div>Unit: {product.unit}</div>
                            <div>Stock: {product.stock_quantity || 0} available</div>
                          </div>
                          <div className="text-2xl font-bold text-green-600">KSh {product.base_price.toLocaleString()}</div>
                          {quantity > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity - 1)}><Minus className="w-4 h-4" /></Button>
                              <span className="font-medium min-w-8 text-center">{quantity}</span>
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity + 1)} disabled={quantity >= (product.stock_quantity || 0)}><Plus className="w-4 h-4" /></Button>
                            </div>
                          ) : (
                            <Button className="w-full" onClick={() => addToCart(product)} disabled={(product.stock_quantity || 0) === 0}>{(product.stock_quantity || 0) === 0 ? "Out of Stock" : "Add to Cart"}</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredProducts.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No gas products found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Cart</h2>
            {cartItems.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">Your cart is empty</h3></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">🔥</div>
                        <div><h3 className="font-semibold">{item.name}</h3><p className="text-sm font-medium">KSh {item.base_price.toLocaleString()}</p></div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="w-4 h-4" /></Button>
                          <span className="font-medium">{item.quantity}</span>
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= (item.stock_quantity || 0)}><Plus className="w-4 h-4" /></Button>
                        </div>
                        <div className="font-bold">KSh {(item.base_price * item.quantity).toLocaleString()}</div>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-gray-50"><CardContent className="p-6">
                  <div className="space-y-2">
                    <div className="flex justify-between"><span>Subtotal</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                    <div className="flex justify-between"><span>Delivery</span><span>KSh 200</span></div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2"><span>Total</span><span>KSh {(getTotalPrice() + 200).toLocaleString()}</span></div>
                  </div>
                  <Button className="w-full mt-4" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="delivery" className="space-y-6">
            <h2 className="text-2xl font-bold">Delivery Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2">
                  <div className="flex justify-between"><span>Monday - Saturday</span><span>6:00 AM - 9:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>7:00 AM - 7:00 PM</span></div>
                  <div className="flex justify-between text-green-600 font-medium"><span>Emergency Delivery</span><span>24/7</span></div>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Important Notes</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>• Free delivery within 5km radius</li>
                  <li>• Empty cylinder exchange required for refills</li>
                  <li>• Free gas leak check with every delivery</li>
                  <li>• M-Pesa & cash payments accepted</li>
                  <li>• Same-day delivery guaranteed</li>
                </ul></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopGasStation;
