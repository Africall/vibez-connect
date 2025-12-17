import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Star, Scissors, Clock, Calendar, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  { id: 1, name: "Suit Tailoring", description: "Custom fitted business suit", price: 15000, category: "Men", duration: "2 weeks", image: "🤵", rating: 4.9, reviews: 234 },
  { id: 2, name: "Trouser Alteration", description: "Hemming and fitting adjustments", price: 500, category: "Alterations", duration: "2 days", image: "👖", rating: 4.7, reviews: 456 },
  { id: 3, name: "Dress Repair", description: "Zipper, hem, and seam repairs", price: 350, category: "Repairs", duration: "1 day", image: "👗", rating: 4.6, reviews: 345 },
  { id: 4, name: "Wedding Dress", description: "Custom bridal gown design", price: 50000, category: "Women", duration: "4 weeks", image: "👰", rating: 4.9, reviews: 89 },
  { id: 5, name: "School Uniform", description: "Complete school uniform set", price: 2500, category: "Kids", duration: "1 week", image: "👔", rating: 4.8, reviews: 567 },
  { id: 6, name: "Shirt Tailoring", description: "Custom fitted dress shirt", price: 2000, category: "Men", duration: "1 week", image: "👕", rating: 4.7, reviews: 312 },
  { id: 7, name: "Kitenge Dress", description: "African print dress design", price: 3500, category: "Women", duration: "1 week", image: "👗", rating: 4.8, reviews: 289 },
  { id: 8, name: "Curtain Making", description: "Custom window curtains", price: 2000, category: "Home", duration: "3 days", image: "🪟", rating: 4.6, reviews: 178 },
  { id: 9, name: "Jacket Repair", description: "Zipper replacement & relining", price: 800, category: "Repairs", duration: "2 days", image: "🧥", rating: 4.5, reviews: 145 },
  { id: 10, name: "Kids Outfit", description: "Custom children's clothing", price: 1500, category: "Kids", duration: "5 days", image: "👶", rating: 4.7, reviews: 234 },
  { id: 11, name: "Bridesmaid Dress", description: "Matching bridesmaid outfits", price: 8000, category: "Women", duration: "2 weeks", image: "👗", rating: 4.8, reviews: 123 },
  { id: 12, name: "Coat Alteration", description: "Sleeve and body adjustments", price: 1200, category: "Alterations", duration: "3 days", image: "🧥", rating: 4.6, reviews: 167 }
];

const MtaaLoopTailor = () => {
  // Get business type from URL or default to 'tailor'
  const businessTypeName = 'tailor'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookings, setBookings] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; unit?: string; [key: string]: unknown }>>([]);

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading tailor...</p>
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
    toast.success(`${service.name} booked for consultation`);
  };

  const removeBooking = (serviceId: string | number) => {
    setBookings(bookings.filter(item => item.id !== serviceId));
    toast.info("Booking removed");
  };

  const getTotalPrice = () => bookings.reduce((sum, item) => sum + item.base_price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-violet-600 to-purple-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Tailor <Scissors className="w-8 h-8" /></h1>
                <p className="text-violet-100">Custom tailoring, alterations & repairs</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-violet-200">Estimated Total</div>
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Badge className="bg-white text-violet-600">{bookings.length} Bookings</Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings ({bookings.length})</TabsTrigger>
            <TabsTrigger value="info">How It Works</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search tailoring services..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading tailoring services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => {
                  const isBooked = bookings.find(item => item.id === service.id);
                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-4xl">✂️</div>
                          <Badge variant="secondary" className="text-xs">{service.category?.name || 'Tailoring'}</Badge>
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
                          <div className="text-2xl font-bold text-violet-600">KSh {service.base_price.toLocaleString()}</div>
                          {isBooked ? (
                            <Button variant="outline" className="w-full border-violet-600 text-violet-600" onClick={() => removeBooking(service.id)}>Cancel Booking</Button>
                          ) : (
                            <Button className="w-full bg-violet-600 hover:bg-violet-700" onClick={() => bookService(service)}>Book Consultation</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No tailoring services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Bookings</h2>
            {bookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Scissors className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">No bookings yet</h3><p className="text-muted-foreground">Browse our services and book a consultation</p></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">✂️</div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-violet-600">KSh {item.base_price.toLocaleString()}</div>
                        <Button size="sm" variant="ghost" className="text-red-500" onClick={() => removeBooking(item.id)}>Remove</Button>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-violet-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Estimated Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <p className="text-sm text-muted-foreground mt-2">* Final price confirmed after measurements</p>
                  <Button className="w-full mt-4 bg-violet-600 hover:bg-violet-700" size="lg">Schedule Appointment</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card><CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-xl font-bold text-violet-600">1</span></div>
                <h3 className="font-semibold mb-2">Book Consultation</h3>
                <p className="text-sm text-muted-foreground">Select your service and schedule a fitting appointment</p>
              </CardContent></Card>
              <Card><CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-xl font-bold text-violet-600">2</span></div>
                <h3 className="font-semibold mb-2">Get Measured</h3>
                <p className="text-sm text-muted-foreground">Visit our shop or we come to you for precise measurements</p>
              </CardContent></Card>
              <Card><CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-xl font-bold text-violet-600">3</span></div>
                <h3 className="font-semibold mb-2">Collect Order</h3>
                <p className="text-sm text-muted-foreground">Pick up or get your perfectly tailored items delivered</p>
              </CardContent></Card>
            </div>
            <Card><CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
              <CardContent><div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="font-medium">Mon - Sat:</span> 8:00 AM - 7:00 PM</div>
                <div><span className="font-medium">Sunday:</span> 10:00 AM - 4:00 PM</div>
              </div></CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopTailor;
