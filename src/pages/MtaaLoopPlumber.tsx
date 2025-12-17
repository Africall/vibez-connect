import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Star, Wrench, Clock, Phone, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  { id: 1, name: "Burst Pipe Repair", description: "Emergency pipe fixing", price: 2000, category: "Emergency", duration: "1-2 hours", image: "🚰", rating: 4.9, reviews: 456 },
  { id: 2, name: "Drain Unblocking", description: "Clear blocked drains", price: 1500, category: "Maintenance", duration: "1 hour", image: "🚿", rating: 4.8, reviews: 567 },
  { id: 3, name: "Toilet Installation", description: "Complete toilet fitting", price: 3000, category: "Installation", duration: "2-3 hours", image: "🚽", rating: 4.7, reviews: 234 },
  { id: 4, name: "Water Heater Repair", description: "Fix water heater issues", price: 2500, category: "Repair", duration: "2 hours", image: "🔥", rating: 4.8, reviews: 345 },
  { id: 5, name: "Sink Installation", description: "Kitchen/bathroom sink fitting", price: 2000, category: "Installation", duration: "1-2 hours", image: "🚰", rating: 4.7, reviews: 289 },
  { id: 6, name: "Tap Replacement", description: "Install new taps/faucets", price: 800, category: "Installation", duration: "30 min", image: "🚿", rating: 4.6, reviews: 456 },
  { id: 7, name: "Pipe Leak Detection", description: "Find hidden leaks", price: 1500, category: "Diagnostic", duration: "1 hour", image: "🔍", rating: 4.8, reviews: 234 },
  { id: 8, name: "Sewer Line Repair", description: "Fix main sewer issues", price: 5000, category: "Emergency", duration: "3-4 hours", image: "🚰", rating: 4.7, reviews: 178 },
  { id: 9, name: "Shower Installation", description: "Complete shower fitting", price: 3500, category: "Installation", duration: "2-3 hours", image: "🚿", rating: 4.8, reviews: 267 },
  { id: 10, name: "Water Pump Repair", description: "Fix water pump problems", price: 3000, category: "Repair", duration: "2 hours", image: "⚙️", rating: 4.7, reviews: 189 },
  { id: 11, name: "General Plumbing Inspection", description: "Full system checkup", price: 1000, category: "Maintenance", duration: "1 hour", image: "🔧", rating: 4.6, reviews: 345 },
  { id: 12, name: "Emergency Callout", description: "24/7 emergency service", price: 3500, category: "Emergency", duration: "ASAP", image: "🚨", rating: 4.9, reviews: 234 }
];

const MtaaLoopPlumber = () => {
  // Get business type from URL or default to 'plumber'
  const businessTypeName = 'plumber'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookings, setBookings] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; unit?: string }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading plumber...</p>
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

  const bookService = (service: { id: string | number; name: string; base_price: number }) => {
    const existingBooking = bookings.find(item => item.id === service.id);
    if (existingBooking) {
      toast.error("Service already booked");
      return;
    }
    setBookings([...bookings, { ...service, quantity: 1 }]);
    toast.success(`${service.name} booked`);
  };

  const removeBooking = (serviceId: string | number) => {
    setBookings(bookings.filter(item => item.id !== serviceId));
    toast.info("Booking removed");
  };

  const getTotalPrice = () => bookings.reduce((sum, item) => sum + item.base_price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Plumber <Wrench className="w-8 h-8" /></h1>
                <p className="text-blue-100">24/7 plumbing services & repairs</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-blue-200">Estimated</div>
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Badge className="bg-white text-blue-700">{bookings.length} Services</Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings ({bookings.length})</TabsTrigger>
            <TabsTrigger value="info">Contact & Info</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 text-red-800">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">Emergency? Call: 0712 345 678 (24/7)</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search plumbing services..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading plumbing services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => {
                  const isBooked = bookings.find(item => item.id === service.id);
                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">🔧</div>
                          <Badge variant={service.category?.name === "Emergency" ? "destructive" : "secondary"} className="text-xs">{service.category?.name || 'Plumber'}</Badge>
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
                          <div className="text-2xl font-bold text-blue-700">KSh {service.base_price.toLocaleString()}</div>
                          {isBooked ? (
                            <Button variant="outline" className="w-full border-blue-700 text-blue-700" onClick={() => removeBooking(service.id)}>Cancel</Button>
                          ) : (
                            <Button className="w-full bg-blue-700 hover:bg-blue-800" onClick={() => bookService(service)}>Book Service</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No plumbing services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Bookings</h2>
            {bookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Wrench className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">No bookings yet</h3></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">🔧</div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-700">KSh {item.base_price.toLocaleString()}</div>
                        <Button size="sm" variant="ghost" className="text-red-500" onClick={() => removeBooking(item.id)}>Cancel</Button>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-blue-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Estimated Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <p className="text-sm text-muted-foreground mt-2">* Final cost after inspection</p>
                  <Button className="w-full mt-4 bg-blue-700 hover:bg-blue-800" size="lg">Confirm Booking</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Plumber Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Phone className="w-5 h-5" />Emergency Contact</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>24/7 Hotline</span><span className="font-bold">0712 345 678</span></div>
                  <div className="flex justify-between"><span>WhatsApp</span><span className="font-bold">0798 765 432</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Average response time: 30-45 minutes</p>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Service Areas</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>✓ All estate apartments</li>
                  <li>✓ Within 5km radius</li>
                  <li>✓ Emergency callouts</li>
                  <li>✓ Commercial properties</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Why Choose Us?</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-3 text-sm">
                  <div>✓ Licensed plumbers</div>
                  <div>✓ Quality parts guaranteed</div>
                  <div>✓ 24/7 emergency service</div>
                  <div>✓ 30-day workmanship warranty</div>
                  <div>✓ Transparent pricing</div>
                  <div>✓ Same-day service available</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopPlumber;
