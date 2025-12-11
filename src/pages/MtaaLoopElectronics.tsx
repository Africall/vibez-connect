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
  Smartphone,
  Laptop,
  Headphones,
  Tv
} from "lucide-react";
import { toast } from "sonner";

const mockProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    description: "Latest Apple smartphone, 256GB",
    price: 189000,
    category: "Phones",
    brand: "Apple",
    warranty: "1 year",
    stock: 5,
    image: "📱",
    rating: 4.9,
    reviews: 234
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android phone, 256GB",
    price: 165000,
    category: "Phones",
    brand: "Samsung",
    warranty: "1 year",
    stock: 8,
    image: "📱",
    rating: 4.8,
    reviews: 189
  },
  {
    id: 3,
    name: "HP Pavilion Laptop 15",
    description: "Intel i5, 8GB RAM, 512GB SSD",
    price: 75000,
    category: "Laptops",
    brand: "HP",
    warranty: "1 year",
    stock: 12,
    image: "💻",
    rating: 4.6,
    reviews: 156
  },
  {
    id: 4,
    name: "MacBook Air M2",
    description: "Apple Silicon, 8GB RAM, 256GB",
    price: 145000,
    category: "Laptops",
    brand: "Apple",
    warranty: "1 year",
    stock: 6,
    image: "💻",
    rating: 4.9,
    reviews: 278
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Headphones",
    description: "Wireless noise-cancelling",
    price: 45000,
    category: "Accessories",
    brand: "Sony",
    warranty: "1 year",
    stock: 15,
    image: "🎧",
    rating: 4.8,
    reviews: 312
  },
  {
    id: 6,
    name: "Samsung 43\" Smart TV",
    description: "4K UHD, Smart Hub",
    price: 55000,
    category: "TVs",
    brand: "Samsung",
    warranty: "2 years",
    stock: 8,
    image: "📺",
    rating: 4.7,
    reviews: 145
  },
  {
    id: 7,
    name: "JBL Bluetooth Speaker",
    description: "Portable waterproof speaker",
    price: 8500,
    category: "Accessories",
    brand: "JBL",
    warranty: "1 year",
    stock: 25,
    image: "🔊",
    rating: 4.5,
    reviews: 234
  },
  {
    id: 8,
    name: "Apple AirPods Pro 2",
    description: "Wireless earbuds with ANC",
    price: 35000,
    category: "Accessories",
    brand: "Apple",
    warranty: "1 year",
    stock: 20,
    image: "🎧",
    rating: 4.8,
    reviews: 289
  },
  {
    id: 9,
    name: "Techno Spark 20 Pro",
    description: "Budget smartphone, 128GB",
    price: 25000,
    category: "Phones",
    brand: "Techno",
    warranty: "1 year",
    stock: 30,
    image: "📱",
    rating: 4.3,
    reviews: 178
  },
  {
    id: 10,
    name: "Dell Monitor 24\"",
    description: "Full HD, IPS display",
    price: 22000,
    category: "Computers",
    brand: "Dell",
    warranty: "3 years",
    stock: 15,
    image: "🖥️",
    rating: 4.6,
    reviews: 112
  },
  {
    id: 11,
    name: "Power Bank 20000mAh",
    description: "Fast charging, dual USB",
    price: 3500,
    category: "Accessories",
    brand: "Anker",
    warranty: "6 months",
    stock: 50,
    image: "🔋",
    rating: 4.5,
    reviews: 345
  },
  {
    id: 12,
    name: "USB-C Charging Cable",
    description: "Fast charge, 2m length",
    price: 800,
    category: "Accessories",
    brand: "Generic",
    warranty: "3 months",
    stock: 100,
    image: "🔌",
    rating: 4.2,
    reviews: 456
  }
];

const MtaaLoopElectronics = () => {
  const [products] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);

  const categories = ["All", "Phones", "Laptops", "TVs", "Computers", "Accessories"];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: any) => {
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

  const updateQuantity = (productId: number, newQuantity: number) => {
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
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Phones": return <Smartphone className="w-5 h-5" />;
      case "Laptops": return <Laptop className="w-5 h-5" />;
      case "Accessories": return <Headphones className="w-5 h-5" />;
      case "TVs": return <Tv className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-slate-800 to-slate-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop Electronics</h1>
                <p className="text-slate-300">Phones, laptops, accessories & repairs</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-slate-300">Cart Total</div>
              </div>
              <Button className="bg-white text-slate-800 hover:bg-slate-100 relative">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="services">Repair Services</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search electronics..."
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const cartItem = cartItems.find(item => item.id === product.id);
                const quantity = cartItem?.quantity || 0;

                return (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-4xl">{product.image}</div>
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{product.brand} • {product.warranty} warranty</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{product.rating}</span>
                          <span className="text-muted-foreground">({product.reviews})</span>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          <div>Stock: {product.stock} available</div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-green-600">
                            KSh {product.price.toLocaleString()}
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
                              disabled={quantity >= product.stock}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => addToCart(product)}
                            disabled={product.stock === 0}
                          >
                            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Cart</h2>

            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-600">Add some electronics to get started!</p>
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
                            <p className="text-sm text-muted-foreground">{item.brand}</p>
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
                              disabled={item.quantity >= item.stock}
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
                        <span>KSh 500</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-3">
                        <span>Total</span>
                        <span>KSh {(getTotalPrice() + 500).toLocaleString()}</span>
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

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <h2 className="text-2xl font-bold">Repair Services</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5" />
                    Phone Repairs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Screen Replacement</span><span>From KSh 3,000</span></li>
                    <li className="flex justify-between"><span>Battery Replacement</span><span>From KSh 1,500</span></li>
                    <li className="flex justify-between"><span>Charging Port</span><span>From KSh 1,000</span></li>
                    <li className="flex justify-between"><span>Software Issues</span><span>From KSh 500</span></li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Laptop className="w-5 h-5" />
                    Laptop Repairs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Screen Replacement</span><span>From KSh 8,000</span></li>
                    <li className="flex justify-between"><span>Keyboard Replacement</span><span>From KSh 3,000</span></li>
                    <li className="flex justify-between"><span>RAM/SSD Upgrade</span><span>From KSh 2,000</span></li>
                    <li className="flex justify-between"><span>Virus Removal</span><span>From KSh 1,000</span></li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Service Info
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>• Free diagnosis for all devices</li>
                    <li>• Same-day repairs (most issues)</li>
                    <li>• 30-day warranty on repairs</li>
                    <li>• Genuine spare parts used</li>
                    <li>• Pick-up & delivery available</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopElectronics;
