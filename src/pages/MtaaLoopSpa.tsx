import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Star, Sparkles, Clock, Calendar, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  { id: 1, name: "Swedish Massage (60 min)", description: "Full body relaxation massage", price: 3500, category: "Massage", duration: "60 min", image: "💆", rating: 4.9, reviews: 567 },
  { id: 2, name: "Deep Tissue Massage", description: "Target muscle tension", price: 4000, category: "Massage", duration: "60 min", image: "💆‍♂️", rating: 4.8, reviews: 456 },
  { id: 3, name: "Hot Stone Massage", description: "Heated stone therapy", price: 4500, category: "Massage", duration: "75 min", image: "🪨", rating: 4.9, reviews: 389 },
  { id: 4, name: "Facial Treatment", description: "Deep cleansing facial", price: 2500, category: "Facial", duration: "45 min", image: "✨", rating: 4.8, reviews: 678 },
  { id: 5, name: "Anti-Aging Facial", description: "Collagen boost treatment", price: 3500, category: "Facial", duration: "60 min", image: "💫", rating: 4.9, reviews: 234 },
  { id: 6, name: "Body Scrub", description: "Exfoliating body treatment", price: 3000, category: "Body Treatment", duration: "45 min", image: "🧖", rating: 4.7, reviews: 345 },
  { id: 7, name: "Manicure & Pedicure", description: "Complete nail care", price: 1500, category: "Nails", duration: "60 min", image: "💅", rating: 4.8, reviews: 789 },
  { id: 8, name: "Gel Nails", description: "Long-lasting gel polish", price: 2000, category: "Nails", duration: "60 min", image: "💅", rating: 4.7, reviews: 567 },
  { id: 9, name: "Aromatherapy Session", description: "Essential oil therapy", price: 3000, category: "Therapy", duration: "60 min", image: "🌸", rating: 4.9, reviews: 456 },
  { id: 10, name: "Couple's Massage", description: "Relaxing massage for two", price: 7000, category: "Massage", duration: "90 min", image: "💑", rating: 4.9, reviews: 234 },
  { id: 11, name: "Sauna Session", description: "Steam room relaxation", price: 1000, category: "Therapy", duration: "30 min", image: "🧖‍♀️", rating: 4.6, reviews: 456 },
  { id: 12, name: "Full Spa Package", description: "Complete spa experience", price: 8000, category: "Packages", duration: "180 min", image: "🎁", rating: 4.9, reviews: 178 }
];

const MtaaLoopSpa = () => {
  // Get business type from URL or default to 'spa'
  const businessTypeName = 'spa'; // This could come from URL params in a real app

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
          <p>Loading spa...</p>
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
        <header className="bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Spa <Sparkles className="w-8 h-8" /></h1>
                <p className="text-purple-100">Relaxation & rejuvenation services</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-purple-200">Total</div>
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Badge className="bg-white text-purple-600">{bookings.length} Services</Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings ({bookings.length})</TabsTrigger>
            <TabsTrigger value="info">Spa Info</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search spa services..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading spa services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => {
                  const isBooked = bookings.find(item => item.id === service.id);
                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">💆</div>
                          <Badge variant="secondary" className="text-xs">{service.category?.name || 'Spa'}</Badge>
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
                          <div className="text-2xl font-bold text-purple-600">KSh {service.base_price.toLocaleString()}</div>
                          {isBooked ? (
                            <Button variant="outline" className="w-full border-purple-600 text-purple-600" onClick={() => removeBooking(service.id)}>Remove</Button>
                          ) : (
                            <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={() => bookService(service)}>Book Now</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No spa services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Bookings</h2>
            {bookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">No bookings yet</h3><p className="text-muted-foreground">Select services to book your spa day</p></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">💆</div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-purple-600">KSh {item.base_price.toLocaleString()}</div>
                        <Button size="sm" variant="ghost" className="text-red-500" onClick={() => removeBooking(item.id)}>Remove</Button>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-purple-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-purple-600 hover:bg-purple-700" size="lg">Schedule Appointment</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Spa Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Sat</span><span>9:00 AM - 8:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>10:00 AM - 6:00 PM</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Appointments required - walk-ins welcome if available</p>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Facilities</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>✓ 4 private treatment rooms</li>
                  <li>✓ Couple's suite available</li>
                  <li>✓ Sauna & steam room</li>
                  <li>✓ Relaxation lounge</li>
                  <li>✓ Premium spa products</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2 bg-purple-50"><CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-purple-600" />Membership Benefits</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-3 text-sm">
                  <div>✓ 15% discount on all services</div>
                  <div>✓ Priority booking</div>
                  <div>✓ Free birthday spa session</div>
                  <div>✓ Complimentary refreshments</div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">Monthly membership: KSh 5,000</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopSpa;
