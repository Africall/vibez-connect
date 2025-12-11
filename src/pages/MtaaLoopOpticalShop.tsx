import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Search, Star, Eye, Clock, Calendar } from "lucide-react";
import { toast } from "sonner";

const mockServices = [
  { id: 1, name: "Eye Examination", description: "Complete eye health checkup", price: 1500, category: "Checkup", duration: "30 min", image: "👁️", rating: 4.9, reviews: 567 },
  { id: 2, name: "Contact Lens Fitting", description: "Professional lens fitting", price: 2000, category: "Lenses", duration: "45 min", image: "👓", rating: 4.8, reviews: 345 },
  { id: 3, name: "Reading Glasses", description: "Single vision reading glasses", price: 3500, category: "Glasses", brand: "Standard", image: "👓", rating: 4.7, reviews: 789 },
  { id: 4, name: "Progressive Lenses", description: "Multifocal progressive lenses", price: 8500, category: "Glasses", brand: "Premium", image: "👓", rating: 4.9, reviews: 234 },
  { id: 5, name: "Prescription Sunglasses", description: "UV protection sunglasses", price: 5000, category: "Sunglasses", brand: "Premium", image: "🕶️", rating: 4.8, reviews: 456 },
  { id: 6, name: "Blue Light Glasses", description: "Screen protection glasses", price: 4000, category: "Glasses", brand: "Standard", image: "👓", rating: 4.7, reviews: 567 },
  { id: 7, name: "Contact Lenses (Monthly)", description: "1 month supply", price: 2500, category: "Lenses", brand: "Acuvue", image: "⚪", rating: 4.8, reviews: 678 },
  { id: 8, name: "Colored Contact Lenses", description: "Fashion color lenses", price: 3000, category: "Lenses", brand: "Freshlook", image: "🎨", rating: 4.6, reviews: 289 },
  { id: 9, name: "Kids Glasses", description: "Durable children's frames", price: 3000, category: "Kids", brand: "Standard", image: "👦", rating: 4.7, reviews: 345 },
  { id: 10, name: "Sports Goggles", description: "Impact-resistant sports eyewear", price: 4500, category: "Sports", brand: "Premium", image: "🥽", rating: 4.8, reviews: 234 },
  { id: 11, name: "Lens Cleaning Kit", description: "Complete cleaning solution", price: 500, category: "Accessories", brand: "Standard", image: "🧴", rating: 4.6, reviews: 456 },
  { id: 12, name: "Eyeglass Case", description: "Protective hard case", price: 300, category: "Accessories", brand: "Standard", image: "📦", rating: 4.5, reviews: 567 }
];

const MtaaLoopOpticalShop = () => {
  const [services] = useState(mockServices);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);

  const categories = ["All", "Checkup", "Glasses", "Sunglasses", "Lenses", "Kids", "Sports", "Accessories"];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (service: any) => {
    const existingItem = cartItems.find(item => item.id === service.id);
    if (existingItem) {
      toast.error("Item already in cart");
      return;
    }
    setCartItems([...cartItems, service]);
    toast.success(`${service.name} added to cart`);
  };

  const removeFromCart = (serviceId: number) => {
    setCartItems(cartItems.filter(item => item.id !== serviceId));
    toast.info("Item removed");
  };

  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Optical Shop <Eye className="w-8 h-8" /></h1>
                <p className="text-blue-100">Eye care & prescription eyewear</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-blue-200">Total</div>
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Badge className="bg-white text-blue-600">{cartItems.length} Items</Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products & Services</TabsTrigger>
            <TabsTrigger value="cart">My Cart ({cartItems.length})</TabsTrigger>
            <TabsTrigger value="info">Eye Care Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search products..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredServices.map((service) => {
                const inCart = cartItems.find(item => item.id === service.id);
                return (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-4xl">{service.image}</div>
                        <Badge variant="secondary" className="text-xs">{service.category}</Badge>
                      </div>
                      <CardTitle className="text-lg leading-tight">{service.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{service.rating}</span>
                          <span className="text-muted-foreground">({service.reviews})</span>
                        </div>
                        {service.duration && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{service.duration}</span>
                          </div>
                        )}
                        <div className="text-2xl font-bold text-blue-600">KSh {service.price.toLocaleString()}</div>
                        {inCart ? (
                          <Button variant="outline" className="w-full border-blue-600 text-blue-600" onClick={() => removeFromCart(service.id)}>Remove</Button>
                        ) : (
                          <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => addToCart(service)}>Add to Cart</Button>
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
              <Card><CardContent className="p-8 text-center"><Eye className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">Cart is empty</h3><p className="text-muted-foreground">Add products and services</p></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">{item.image}</div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-600">KSh {item.price.toLocaleString()}</div>
                        <Button size="sm" variant="ghost" className="text-red-500" onClick={() => removeFromCart(item.id)}>Remove</Button>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-blue-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700" size="lg">Proceed to Checkout</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Eye Care Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Sat</span><span>9:00 AM - 7:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>10:00 AM - 4:00 PM</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Eye exams by appointment</p>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Our Services</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>✓ Comprehensive eye exams</li>
                  <li>✓ Prescription eyewear</li>
                  <li>✓ Contact lens fitting</li>
                  <li>✓ Frame adjustments (free)</li>
                  <li>✓ Lens replacement service</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2 bg-blue-50"><CardHeader><CardTitle className="flex items-center gap-2"><Eye className="w-5 h-5 text-blue-600" />Eye Health Tips</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-3 text-sm">
                  <div>✓ Annual eye exams recommended</div>
                  <div>✓ Take breaks from screens (20-20-20 rule)</div>
                  <div>✓ Protect eyes from UV rays</div>
                  <div>✓ Maintain proper lighting when reading</div>
                  <div>✓ Stay hydrated for eye moisture</div>
                  <div>✓ Eat vitamin A-rich foods</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopOpticalShop;
