import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ShoppingCart, Search, Plus, Minus, Star, Armchair } from "lucide-react";
import { toast } from "sonner";

const mockProducts = [
  { id: 1, name: "3-Seater Sofa", description: "Modern fabric sofa, grey", price: 45000, category: "Living Room", brand: "HomeComfort", stock: 5, image: "🛋️", rating: 4.8, reviews: 234 },
  { id: 2, name: "Dining Table Set (6 seats)", description: "Wooden table with 6 chairs", price: 35000, category: "Dining", brand: "Oak Style", stock: 3, image: "🪑", rating: 4.7, reviews: 178 },
  { id: 3, name: "Queen Size Bed Frame", description: "Solid wood, modern design", price: 28000, category: "Bedroom", brand: "SleepWell", stock: 4, image: "🛏️", rating: 4.9, reviews: 345 },
  { id: 4, name: "Orthopedic Mattress", description: "Queen size, memory foam", price: 32000, category: "Bedroom", brand: "Vitafoam", stock: 8, image: "🛏️", rating: 4.8, reviews: 567 },
  { id: 5, name: "Wardrobe (3 Door)", description: "Spacious wooden wardrobe", price: 38000, category: "Bedroom", brand: "StoragePlus", stock: 4, image: "🚪", rating: 4.6, reviews: 189 },
  { id: 6, name: "Coffee Table", description: "Glass top, modern legs", price: 8500, category: "Living Room", brand: "ModernHome", stock: 10, image: "🪑", rating: 4.7, reviews: 234 },
  { id: 7, name: "TV Stand", description: "Holds up to 55\" TV", price: 12000, category: "Living Room", brand: "MediaCenter", stock: 6, image: "📺", rating: 4.6, reviews: 178 },
  { id: 8, name: "Study Desk & Chair", description: "Ergonomic office setup", price: 15000, category: "Office", brand: "WorkSpace", stock: 7, image: "🪑", rating: 4.7, reviews: 289 },
  { id: 9, name: "Bookshelf (5 Tier)", description: "Wooden display shelf", price: 9500, category: "Office", brand: "StoragePlus", stock: 8, image: "📚", rating: 4.5, reviews: 156 },
  { id: 10, name: "Dressing Table", description: "With mirror and drawers", price: 18000, category: "Bedroom", brand: "Elegance", stock: 5, image: "🪞", rating: 4.8, reviews: 234 },
  { id: 11, name: "Kids Bunk Bed", description: "Safe and sturdy design", price: 32000, category: "Kids", brand: "SafeSleep", stock: 3, image: "🛏️", rating: 4.7, reviews: 178 },
  { id: 12, name: "Recliner Chair", description: "Comfortable leather recliner", price: 22000, category: "Living Room", brand: "RelaxPlus", stock: 4, image: "🛋️", rating: 4.9, reviews: 145 }
];

const MtaaLoopFurnitureStore = () => {
  const [products] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);

  const categories = ["All", "Living Room", "Bedroom", "Dining", "Office", "Kids"];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: any) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Furniture Store <Armchair className="w-8 h-8" /></h1>
                <p className="text-amber-100">Quality furniture, mattresses & home decor</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Button className="bg-white text-amber-700 hover:bg-amber-50"><ShoppingCart className="w-4 h-4 mr-2" />Cart ({getTotalItems()})</Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Shop Furniture</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="info">Delivery & Assembly</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search furniture..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const cartItem = cartItems.find(item => item.id === product.id);
                const quantity = cartItem?.quantity || 0;
                return (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-4xl">{product.image}</div>
                        <Badge variant="secondary" className="text-xs">{product.category}</Badge>
                      </div>
                      <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{product.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{product.rating}</span>
                          <span className="text-muted-foreground">({product.reviews})</span>
                        </div>
                        <Badge variant="outline" className="text-xs">{product.brand}</Badge>
                        <div className="text-2xl font-bold text-amber-700">KSh {product.price.toLocaleString()}</div>
                        {quantity > 0 ? (
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity - 1)}><Minus className="w-4 h-4" /></Button>
                            <span className="font-medium min-w-8 text-center">{quantity}</span>
                            <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity + 1)}><Plus className="w-4 h-4" /></Button>
                          </div>
                        ) : (
                          <Button className="w-full bg-amber-700 hover:bg-amber-800" onClick={() => addToCart(product)}>Add to Cart</Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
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
                        <div className="text-3xl">{item.image}</div>
                        <div><h3 className="font-semibold">{item.name}</h3><p className="text-sm font-medium">KSh {item.price.toLocaleString()}</p></div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="w-4 h-4" /></Button>
                          <span className="font-medium">{item.quantity}</span>
                          <Button size="sm" variant="outline" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="w-4 h-4" /></Button>
                        </div>
                        <div className="font-bold">KSh {(item.price * item.quantity).toLocaleString()}</div>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-amber-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-amber-700 hover:bg-amber-800" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Delivery & Assembly Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle>Delivery Charges</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Within Estate</span><span>KSh 1,000</span></li>
                  <li className="flex justify-between"><span>Within 5km</span><span>KSh 2,000</span></li>
                  <li className="flex justify-between"><span>5-10km</span><span>KSh 3,500</span></li>
                  <li className="text-green-600 font-medium">Free delivery for orders above KSh 50,000</li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Assembly Service</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>• Professional furniture assembly</li>
                  <li>• Installation included with delivery</li>
                  <li>• Tools & expertise provided</li>
                  <li>• Free assembly for orders above KSh 30,000</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Shop Benefits</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-3 text-sm">
                  <div>✓ Quality guaranteed furniture</div>
                  <div>✓ 12-month warranty</div>
                  <div>✓ Flexible payment plans</div>
                  <div>✓ Exchange within 7 days</div>
                  <div>✓ Custom orders accepted</div>
                  <div>✓ Interior design consultation</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopFurnitureStore;
