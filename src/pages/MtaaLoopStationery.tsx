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
  BookOpen,
  Pen,
  Printer,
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
  { id: 1, name: "Exercise Books (Counter Book)", description: "A4 size, 96 pages, 10 pack", price: 450, category: "Books", brand: "Generic", stock: 100, image: "📓", rating: 4.5, reviews: 234 },
  { id: 2, name: "Bic Pens (Blue)", description: "Box of 50 pens", price: 500, category: "Writing", brand: "Bic", stock: 80, image: "🖊️", rating: 4.6, reviews: 312 },
  { id: 3, name: "Mathematical Set", description: "Complete geometry set", price: 350, category: "Instruments", brand: "Helix", stock: 50, image: "📐", rating: 4.7, reviews: 178 },
  { id: 4, name: "Stapler & Staples", description: "Heavy duty stapler with 1000 staples", price: 650, category: "Office", brand: "Kangaro", stock: 40, image: "📎", rating: 4.4, reviews: 145 },
  { id: 5, name: "A4 Printing Paper", description: "Ream of 500 sheets", price: 750, category: "Paper", brand: "Rotatrim", stock: 150, image: "📄", rating: 4.8, reviews: 456 },
  { id: 6, name: "Highlighters Set", description: "5 colors per pack", price: 250, category: "Writing", brand: "Stabilo", stock: 60, image: "🖍️", rating: 4.5, reviews: 189 },
  { id: 7, name: "Calculator (Scientific)", description: "For secondary & university", price: 1500, category: "Instruments", brand: "Casio", stock: 25, image: "🔢", rating: 4.9, reviews: 278 },
  { id: 8, name: "Ruled Foolscap Paper", description: "100 sheets pack", price: 180, category: "Paper", brand: "Generic", stock: 200, image: "📝", rating: 4.3, reviews: 167 },
  { id: 9, name: "School Bag (Backpack)", description: "Durable with multiple compartments", price: 2500, category: "Bags", brand: "Generic", stock: 35, image: "🎒", rating: 4.6, reviews: 234 },
  { id: 10, name: "Pencil Case", description: "Zippered pencil pouch", price: 350, category: "Bags", brand: "Generic", stock: 70, image: "✏️", rating: 4.4, reviews: 156 },
  { id: 11, name: "Correction Fluid (Tipp-Ex)", description: "Quick-dry correction pen", price: 150, category: "Writing", brand: "Tipp-Ex", stock: 90, image: "📝", rating: 4.2, reviews: 198 },
  { id: 12, name: "Sticky Notes (Post-it)", description: "Multi-color pack, 400 sheets", price: 350, category: "Office", brand: "3M", stock: 55, image: "📌", rating: 4.7, reviews: 234 }
];

const MtaaLoopStationery = () => {
  // Get business type from URL or default to 'stationery'
  const businessTypeName = 'stationery'; // This could come from URL params in a real app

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
          <p>Loading stationery...</p>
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
        <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Stationery</h1>
                <p className="text-indigo-100">School supplies, office items & printing</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-indigo-100">Cart Total</div>
              </div>
              <Button className="bg-white text-indigo-600 hover:bg-indigo-50">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="services">Printing Services</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search stationery..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48"><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>
                  {categories.map(category => (<SelectItem key={category} value={category}>{category}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            {productsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading stationery...</span>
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
                          <div className="text-4xl">📓</div>
                          <Badge variant="secondary" className="text-xs">{product.category?.name || 'Stationery'}</Badge>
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
                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-bold text-green-600">KSh {product.base_price.toLocaleString()}</span>
                          </div>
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
                    No stationery found. Please check back later!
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
                        <div className="text-3xl">📓</div>
                        <div><h3 className="font-semibold">{item.name}</h3><p className="text-sm font-medium">KSh {item.base_price.toLocaleString()} each</p></div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="w-4 h-4" /></Button>
                          <span className="font-medium min-w-8 text-center">{item.quantity}</span>
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= (item.stock_quantity || 0)}><Plus className="w-4 h-4" /></Button>
                        </div>
                        <div className="font-bold">KSh {(item.base_price * item.quantity).toLocaleString()}</div>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-gray-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <h2 className="text-2xl font-bold">Printing Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Printer className="w-5 h-5" />Document Printing</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>B&W (per page)</span><span>KSh 10</span></li>
                  <li className="flex justify-between"><span>Color (per page)</span><span>KSh 30</span></li>
                  <li className="flex justify-between"><span>Photo (4x6)</span><span>KSh 50</span></li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="w-5 h-5" />Binding Services</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Spiral Binding</span><span>KSh 150</span></li>
                  <li className="flex justify-between"><span>Hard Cover</span><span>KSh 500</span></li>
                  <li className="flex justify-between"><span>Lamination (A4)</span><span>KSh 100</span></li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Sat</span><span>7:30 AM - 8:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>9:00 AM - 5:00 PM</span></div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopStationery;
