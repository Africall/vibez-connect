import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ShoppingCart, Search, Plus, Minus, Star, Shirt, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  { id: 1, name: "Suit Dry Clean", description: "Professional suit cleaning", price: 800, category: "Dry Cleaning", brand: "Premium", stock: 100, image: "🤵", rating: 4.8, reviews: 345 },
  { id: 2, name: "Dress Dry Clean", description: "Delicate dress cleaning", price: 600, category: "Dry Cleaning", brand: "Premium", stock: 100, image: "👗", rating: 4.7, reviews: 289 },
  { id: 3, name: "Wedding Gown Clean", description: "Bridal gown preservation clean", price: 3000, category: "Specialty", brand: "Premium", stock: 50, image: "👰", rating: 4.9, reviews: 156 },
  { id: 4, name: "Coat/Jacket Clean", description: "Winter coat cleaning", price: 700, category: "Dry Cleaning", brand: "Premium", stock: 100, image: "🧥", rating: 4.6, reviews: 234 },
  { id: 5, name: "Shirt Wash & Iron", description: "Professional shirt service", price: 150, category: "Laundry", brand: "Standard", stock: 200, image: "👔", rating: 4.7, reviews: 567 },
  { id: 6, name: "Trouser Wash & Iron", description: "Crease-perfect trousers", price: 200, category: "Laundry", brand: "Standard", stock: 200, image: "👖", rating: 4.6, reviews: 456 },
  { id: 7, name: "Bedding Set Clean", description: "Duvet, sheets & pillowcases", price: 500, category: "Home", brand: "Standard", stock: 100, image: "🛏️", rating: 4.5, reviews: 234 },
  { id: 8, name: "Curtain Cleaning", description: "Heavy curtain cleaning per panel", price: 400, category: "Home", brand: "Standard", stock: 80, image: "🪟", rating: 4.6, reviews: 178 },
  { id: 9, name: "Leather Jacket Clean", description: "Specialized leather care", price: 1500, category: "Specialty", brand: "Premium", stock: 50, image: "🧥", rating: 4.8, reviews: 145 },
  { id: 10, name: "Carpet Cleaning", description: "Per square meter", price: 200, category: "Home", brand: "Standard", stock: 100, image: "🟫", rating: 4.5, reviews: 189 },
  { id: 11, name: "Ironing Only (5 items)", description: "Professional ironing service", price: 300, category: "Laundry", brand: "Standard", stock: 200, image: "♨️", rating: 4.7, reviews: 345 },
  { id: 12, name: "Stain Removal", description: "Stubborn stain treatment", price: 350, category: "Specialty", brand: "Premium", stock: 100, image: "✨", rating: 4.6, reviews: 267 }
];

const MtaaLoopDryCleaner = () => {
  // Get business type from URL or default to 'dry-cleaner'
  const businessTypeName = 'dry_cleaner'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; stock_quantity?: number; [key: string]: unknown }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading dry cleaner...</p>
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

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "All" || service.category?.name === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (service: { id: string | number; name: string; base_price: number }) => {
    const existingItem = cartItems.find(item => item.id === service.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCartItems([...cartItems, { ...service, quantity: 1 }]);
    }
    toast.success(`${service.name} added to order`);
  };

  const updateQuantity = (serviceId: string | number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== serviceId));
    } else {
      setCartItems(cartItems.map(item => item.id === serviceId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.base_price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-sky-600 to-blue-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Dry Cleaner <Shirt className="w-8 h-8" /></h1>
                <p className="text-sky-100">Professional cleaning & laundry services</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Button className="bg-white text-sky-600 hover:bg-sky-50"><ShoppingCart className="w-4 h-4 mr-2" />Order ({getTotalItems()})</Button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="cart">Order ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="info">Pickup & Delivery</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search cleaning services..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading cleaning services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => {
                  const cartItem = cartItems.find(item => item.id === service.id);
                  const quantity = cartItem?.quantity || 0;
                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">🧼</div>
                          <Badge variant="secondary" className="text-xs">{service.category?.name || 'Dry Cleaning'}</Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">{service.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="text-sm text-muted-foreground">
                            <div>Unit: {service.unit}</div>
                            <div>Stock: {service.stock_quantity || 0} available</div>
                          </div>
                          <div className="text-2xl font-bold text-sky-600">KSh {service.base_price.toLocaleString()}</div>
                          {quantity > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(service.id, quantity - 1)}><Minus className="w-4 h-4" /></Button>
                              <span className="font-medium min-w-8 text-center">{quantity}</span>
                              <Button size="sm" variant="outline" onClick={() => updateQuantity(service.id, quantity + 1)} disabled={quantity >= (service.stock_quantity || 0)}><Plus className="w-4 h-4" /></Button>
                            </div>
                          ) : (
                            <Button className="w-full bg-sky-600 hover:bg-sky-700" onClick={() => addToCart(service)} disabled={(service.stock_quantity || 0) === 0}>{(service.stock_quantity || 0) === 0 ? "Out of Stock" : "Add to Order"}</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No cleaning services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Order</h2>
            {cartItems.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Shirt className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">No items in order</h3><p className="text-muted-foreground">Select services to schedule pickup</p></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">🧼</div>
                        <div><h3 className="font-semibold">{item.name}</h3><p className="text-sm font-medium">KSh {item.base_price.toLocaleString()} per item</p></div>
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
                <Card className="bg-sky-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-sky-600 hover:bg-sky-700" size="lg">Schedule Pickup</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Pickup & Delivery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle>Turnaround Times</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Standard Laundry</span><span>24 hours</span></li>
                  <li className="flex justify-between"><span>Dry Cleaning</span><span>48 hours</span></li>
                  <li className="flex justify-between"><span>Specialty Items</span><span>3-5 days</span></li>
                  <li className="flex justify-between"><span>Express Service</span><span>Same day (+50%)</span></li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" />Pickup Schedule</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Morning Pickup</span><span>7:00 AM - 10:00 AM</span></div>
                  <div className="flex justify-between"><span>Evening Pickup</span><span>5:00 PM - 8:00 PM</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Free pickup & delivery for orders above KSh 1,000</p>
                </div></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Our Guarantee</CardTitle></CardHeader>
                <CardContent><ul className="grid grid-cols-2 gap-2 text-sm">
                  <li>✓ Eco-friendly cleaning solutions</li>
                  <li>✓ Color protection guarantee</li>
                  <li>✓ Fabric care expertise</li>
                  <li>✓ Damage protection insurance</li>
                </ul></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopDryCleaner;
