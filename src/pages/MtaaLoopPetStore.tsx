import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ShoppingCart, Search, Plus, Minus, Star, Clock, Heart, PawPrint } from "lucide-react";
import { toast } from "sonner";

const mockProducts = [
  { id: 1, name: "Dog Food (Adult) 10kg", description: "Premium dry dog food", price: 3500, category: "Dog Food", brand: "Royal Canin", stock: 20, image: "🐕", rating: 4.8, reviews: 234 },
  { id: 2, name: "Cat Food (Adult) 3kg", description: "Complete cat nutrition", price: 1800, category: "Cat Food", brand: "Whiskas", stock: 25, image: "🐱", rating: 4.7, reviews: 189 },
  { id: 3, name: "Dog Collar & Leash Set", description: "Adjustable nylon set", price: 850, category: "Accessories", brand: "Generic", stock: 30, image: "🦮", rating: 4.5, reviews: 145 },
  { id: 4, name: "Cat Litter 5kg", description: "Clumping cat litter", price: 750, category: "Cat Supplies", brand: "Fresh Step", stock: 40, image: "🐱", rating: 4.6, reviews: 178 },
  { id: 5, name: "Pet Shampoo 500ml", description: "Gentle pet wash", price: 650, category: "Grooming", brand: "Pet Head", stock: 35, image: "🧴", rating: 4.4, reviews: 156 },
  { id: 6, name: "Dog Bed (Medium)", description: "Comfortable pet bed", price: 2500, category: "Accessories", brand: "Generic", stock: 15, image: "🛏️", rating: 4.7, reviews: 134 },
  { id: 7, name: "Bird Seed Mix 1kg", description: "Nutritious bird food", price: 450, category: "Bird Supplies", brand: "Generic", stock: 50, image: "🐦", rating: 4.5, reviews: 89 },
  { id: 8, name: "Fish Food Flakes", description: "Tropical fish food", price: 350, category: "Fish Supplies", brand: "TetraMin", stock: 60, image: "🐠", rating: 4.6, reviews: 112 },
  { id: 9, name: "Pet Carrier (Small)", description: "Travel-safe carrier", price: 3500, category: "Accessories", brand: "Generic", stock: 12, image: "🧳", rating: 4.8, reviews: 98 },
  { id: 10, name: "Flea & Tick Treatment", description: "Monthly protection", price: 1200, category: "Health", brand: "Frontline", stock: 30, image: "💊", rating: 4.9, reviews: 267 },
  { id: 11, name: "Pet Toy Bundle", description: "5 assorted toys", price: 800, category: "Toys", brand: "Generic", stock: 40, image: "🎾", rating: 4.4, reviews: 189 },
  { id: 12, name: "Puppy Training Pads", description: "50 pads pack", price: 1500, category: "Dog Supplies", brand: "Generic", stock: 25, image: "🐶", rating: 4.5, reviews: 145 }
];

const MtaaLoopPetStore = () => {
  const [products] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);

  const categories = ["All", "Dog Food", "Cat Food", "Accessories", "Grooming", "Health", "Toys", "Cat Supplies", "Dog Supplies", "Bird Supplies", "Fish Supplies"];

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
        <header className="bg-gradient-to-r from-amber-500 to-orange-400 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Pet Store</h1>
                <p className="text-amber-100">Pet food, toys, grooming & veterinary supplies</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-amber-100">Cart Total</div>
              </div>
              <Button className="bg-white text-amber-600 hover:bg-amber-50"><ShoppingCart className="w-4 h-4 mr-2" />Cart ({getTotalItems()})</Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="services">Pet Services</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search pet products..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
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
                        <div className="text-2xl font-bold text-green-600">KSh {product.price.toLocaleString()}</div>
                        {quantity > 0 ? (
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity - 1)}><Minus className="w-4 h-4" /></Button>
                            <span className="font-medium min-w-8 text-center">{quantity}</span>
                            <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity + 1)}><Plus className="w-4 h-4" /></Button>
                          </div>
                        ) : (
                          <Button className="w-full" onClick={() => addToCart(product)}>Add to Cart</Button>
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
              <Card><CardContent className="p-8 text-center"><PawPrint className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">Your cart is empty</h3></CardContent></Card>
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
                <Card className="bg-gray-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <h2 className="text-2xl font-bold">Pet Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><PawPrint className="w-5 h-5" />Pet Grooming</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Dog Bath & Brush</span><span>KSh 1,500</span></li>
                  <li className="flex justify-between"><span>Full Grooming (Dog)</span><span>KSh 2,500</span></li>
                  <li className="flex justify-between"><span>Cat Grooming</span><span>KSh 1,800</span></li>
                  <li className="flex justify-between"><span>Nail Trimming</span><span>KSh 500</span></li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Heart className="w-5 h-5" />Vet Services</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Consultation</span><span>KSh 1,000</span></li>
                  <li className="flex justify-between"><span>Vaccination</span><span>From KSh 800</span></li>
                  <li className="flex justify-between"><span>Deworming</span><span>KSh 500</span></li>
                  <li className="flex justify-between"><span>Microchipping</span><span>KSh 2,000</span></li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Sat</span><span>8:00 AM - 7:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>10:00 AM - 4:00 PM</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Vet services by appointment</p>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopPetStore;
