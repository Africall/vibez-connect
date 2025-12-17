import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ShoppingCart, Search, Plus, Minus, Star, Baby, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockProducts = [
  { id: 1, name: "Pampers Diapers (Size 3)", description: "Baby dry, 74 count", price: 1800, category: "Diapers", brand: "Pampers", stock: 50, image: "🍼", rating: 4.9, reviews: 1234 },
  { id: 2, name: "Huggies Diapers (Size 4)", description: "Little movers, 60 count", price: 1700, category: "Diapers", brand: "Huggies", stock: 45, image: "🍼", rating: 4.8, reviews: 987 },
  { id: 3, name: "Baby Wipes (3 Pack)", description: "Sensitive skin wipes", price: 600, category: "Care", brand: "Johnson's", stock: 100, image: "🧼", rating: 4.7, reviews: 678 },
  { id: 4, name: "Baby Formula (900g)", description: "Stage 1, 0-6 months", price: 1400, category: "Feeding", brand: "Nan", stock: 60, image: "🍼", rating: 4.8, reviews: 567 },
  { id: 5, name: "Cerelac (400g)", description: "Mixed fruits & wheat", price: 450, category: "Feeding", brand: "Cerelac", stock: 80, image: "🥣", rating: 4.7, reviews: 789 },
  { id: 6, name: "Baby Lotion (400ml)", description: "Moisturizing lotion", price: 350, category: "Care", brand: "Johnson's", stock: 70, image: "🧴", rating: 4.6, reviews: 456 },
  { id: 7, name: "Baby Shampoo (300ml)", description: "No more tears formula", price: 320, category: "Care", brand: "Johnson's", stock: 65, image: "🧴", rating: 4.7, reviews: 567 },
  { id: 8, name: "Baby Onesie (6-12 months)", description: "Cotton bodysuits, 3 pack", price: 800, category: "Clothing", brand: "Gerber", stock: 40, image: "👶", rating: 4.8, reviews: 345 },
  { id: 9, name: "Baby Feeding Bottle", description: "Anti-colic, 250ml", price: 450, category: "Feeding", brand: "Avent", stock: 55, image: "🍼", rating: 4.8, reviews: 456 },
  { id: 10, name: "Baby Pacifiers (2 Pack)", description: "Orthodontic design", price: 280, category: "Accessories", brand: "Avent", stock: 60, image: "👶", rating: 4.6, reviews: 234 },
  { id: 11, name: "Baby Blanket", description: "Soft fleece blanket", price: 650, category: "Bedding", brand: "Carter's", stock: 30, image: "🛏️", rating: 4.7, reviews: 289 },
  { id: 12, name: "Baby Toys Set", description: "Rattle & teether set", price: 550, category: "Toys", brand: "Fisher-Price", stock: 45, image: "🧸", rating: 4.8, reviews: 378 }
];

const MtaaLoopBabyShop = () => {
  // Get business type from URL or default to 'baby-shop'
  const businessTypeName = 'baby_shop'; // This could come from URL params in a real app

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
          <p>Loading baby shop...</p>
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
        <header className="bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Baby Shop <Baby className="w-8 h-8" /></h1>
                <p className="text-pink-100">Everything for your little one</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Button className="bg-white text-pink-600 hover:bg-pink-50"><ShoppingCart className="w-4 h-4 mr-2" />Cart ({getTotalItems()})</Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="info">Baby Care Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search baby products..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Products Grid */}
            {productsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading baby products...</span>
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
                          <div className="text-4xl">🍼</div>
                          <Badge variant="secondary" className="text-xs">{product.category?.name || 'Baby Shop'}</Badge>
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
                          <div className="text-2xl font-bold text-pink-600">KSh {product.base_price.toLocaleString()}</div>
                          {quantity > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity - 1)}><Minus className="w-4 h-4" /></Button>
                              <span className="font-medium min-w-8 text-center">{quantity}</span>
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity + 1)} disabled={quantity >= (product.stock_quantity || 0)}><Plus className="w-4 h-4" /></Button>
                            </div>
                          ) : (
                            <Button className="w-full bg-pink-600 hover:bg-pink-700" onClick={() => addToCart(product)} disabled={(product.stock_quantity || 0) === 0}>{(product.stock_quantity || 0) === 0 ? "Out of Stock" : "Add to Cart"}</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredProducts.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No baby products found. Please check back later!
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
                        <div className="text-3xl">🍼</div>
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
                <Card className="bg-pink-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-pink-600 hover:bg-pink-700" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Baby Care Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Baby className="w-5 h-5 text-pink-600" />Diaper Tips</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>• Change diapers every 2-3 hours</li>
                  <li>• Check for wetness frequently</li>
                  <li>• Apply diaper rash cream as needed</li>
                  <li>• Size up when red marks appear</li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Feeding Guidelines</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>• Follow formula preparation instructions</li>
                  <li>• Introduce solids at 6 months</li>
                  <li>• Sterilize bottles after each use</li>
                  <li>• Check temperature before feeding</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2 bg-pink-50"><CardHeader><CardTitle>Free Delivery</CardTitle></CardHeader>
                <CardContent><p className="text-sm">Free delivery for orders above KSh 1,500 within the estate. Same-day delivery available for urgent baby needs!</p></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopBabyShop;
