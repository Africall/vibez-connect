import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, ShoppingCart, Search, Plus, Minus, Star, Shirt } from "lucide-react";
import { toast } from "sonner";

const mockProducts = [
  { id: 1, name: "Floral Maxi Dress", description: "Summer collection, sizes S-XL", price: 3500, category: "Dresses", brand: "Fashion Nova", stock: 15, image: "👗", rating: 4.8, reviews: 345 },
  { id: 2, name: "Denim Jeans (Skinny Fit)", description: "Premium quality denim", price: 2800, category: "Bottoms", brand: "Levi's", stock: 25, image: "👖", rating: 4.7, reviews: 456 },
  { id: 3, name: "Leather Handbag", description: "Genuine leather, multiple colors", price: 4500, category: "Accessories", brand: "Michael Kors Style", stock: 12, image: "👜", rating: 4.9, reviews: 234 },
  { id: 4, name: "High Heels (Black)", description: "Elegant evening heels", price: 3200, category: "Shoes", brand: "Zara", stock: 18, image: "👠", rating: 4.6, reviews: 289 },
  { id: 5, name: "Chiffon Blouse", description: "Elegant office wear", price: 1800, category: "Tops", brand: "H&M", stock: 30, image: "👚", rating: 4.7, reviews: 378 },
  { id: 6, name: "Ankara Dress", description: "African print, custom fit", price: 4000, category: "Dresses", brand: "Local Designer", stock: 10, image: "👗", rating: 4.9, reviews: 178 },
  { id: 7, name: "Sneakers (White)", description: "Comfortable casual sneakers", price: 2500, category: "Shoes", brand: "Adidas Style", stock: 22, image: "👟", rating: 4.8, reviews: 567 },
  { id: 8, name: "Statement Necklace", description: "Gold-plated jewelry", price: 1200, category: "Accessories", brand: "Forever 21", stock: 20, image: "📿", rating: 4.5, reviews: 234 },
  { id: 9, name: "Leather Jacket", description: "Premium faux leather", price: 5500, category: "Outerwear", brand: "Zara", stock: 8, image: "🧥", rating: 4.8, reviews: 156 },
  { id: 10, name: "Sunglasses (Cat Eye)", description: "UV protection, trendy", price: 800, category: "Accessories", brand: "Ray-Ban Style", stock: 25, image: "🕶️", rating: 4.6, reviews: 289 },
  { id: 11, name: "Pencil Skirt", description: "Office wear, stretch fabric", price: 1500, category: "Bottoms", brand: "Mango", stock: 20, image: "👗", rating: 4.7, reviews: 234 },
  { id: 12, name: "Evening Clutch", description: "Elegant party bag", price: 1800, category: "Accessories", brand: "Guess", stock: 15, image: "👛", rating: 4.7, reviews: 178 }
];

const MtaaLoopBoutique = () => {
  const [products] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);

  const categories = ["All", "Dresses", "Tops", "Bottoms", "Shoes", "Accessories", "Outerwear"];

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
        <header className="bg-gradient-to-r from-rose-600 to-pink-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Boutique <Shirt className="w-8 h-8" /></h1>
                <p className="text-rose-100">Trendy fashion, clothing & accessories</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Button className="bg-white text-rose-600 hover:bg-rose-50"><ShoppingCart className="w-4 h-4 mr-2" />Cart ({getTotalItems()})</Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Shop</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="info">Store Info</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search fashion items..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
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
                        <div className="text-2xl font-bold text-rose-600">KSh {product.price.toLocaleString()}</div>
                        {quantity > 0 ? (
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity - 1)}><Minus className="w-4 h-4" /></Button>
                            <span className="font-medium min-w-8 text-center">{quantity}</span>
                            <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, quantity + 1)}><Plus className="w-4 h-4" /></Button>
                          </div>
                        ) : (
                          <Button className="w-full bg-rose-600 hover:bg-rose-700" onClick={() => addToCart(product)}>Add to Cart</Button>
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
                <Card className="bg-rose-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-rose-600 hover:bg-rose-700" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Store Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle>New Arrivals</CardTitle></CardHeader>
                <CardContent><p className="text-sm">Fresh fashion pieces arrive every week! Follow us to stay updated on the latest trends and exclusive collections.</p></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Size Guide</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>• S: UK 8-10 / US 4-6</li>
                  <li>• M: UK 12-14 / US 8-10</li>
                  <li>• L: UK 16-18 / US 12-14</li>
                  <li>• XL: UK 20-22 / US 16-18</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Shop Benefits</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-3 text-sm">
                  <div>✓ Quality guaranteed fashion</div>
                  <div>✓ Free alterations on purchase</div>
                  <div>✓ 7-day return policy</div>
                  <div>✓ Personal styling service</div>
                  <div>✓ Loyalty rewards program</div>
                  <div>✓ Custom order available</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopBoutique;
