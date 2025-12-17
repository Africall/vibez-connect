import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Star, Smile, Clock, Calendar, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  { id: 1, name: "Dental Checkup", description: "Complete oral examination", price: 1500, category: "Checkup", duration: "30 min", image: "🦷", rating: 4.9, reviews: 678 },
  { id: 2, name: "Teeth Cleaning (Scaling)", description: "Professional dental cleaning", price: 2500, category: "Cleaning", duration: "45 min", image: "✨", rating: 4.8, reviews: 567 },
  { id: 3, name: "Teeth Whitening", description: "Professional bleaching treatment", price: 15000, category: "Cosmetic", duration: "90 min", image: "⚪", rating: 4.9, reviews: 345 },
  { id: 4, name: "Tooth Filling", description: "Composite resin filling", price: 3000, category: "Restoration", duration: "45 min", image: "🦷", rating: 4.7, reviews: 456 },
  { id: 5, name: "Root Canal Treatment", description: "Endodontic therapy", price: 12000, category: "Restoration", duration: "120 min", image: "🩺", rating: 4.8, reviews: 234 },
  { id: 6, name: "Tooth Extraction", description: "Simple tooth removal", price: 2000, category: "Surgery", duration: "30 min", image: "🦷", rating: 4.6, reviews: 389 },
  { id: 7, name: "Dental Crown", description: "Porcelain crown fitting", price: 20000, category: "Restoration", duration: "2 visits", image: "👑", rating: 4.9, reviews: 178 },
  { id: 8, name: "Dental Implant", description: "Permanent tooth replacement", price: 80000, category: "Surgery", duration: "Multiple visits", image: "🦷", rating: 4.9, reviews: 123 },
  { id: 9, name: "Braces Consultation", description: "Orthodontic assessment", price: 2000, category: "Orthodontics", duration: "45 min", image: "😁", rating: 4.8, reviews: 456 },
  { id: 10, name: "Dental X-Ray", description: "Digital radiograph", price: 1500, category: "Diagnostic", duration: "15 min", image: "📸", rating: 4.7, reviews: 567 },
  { id: 11, name: "Gum Treatment", description: "Periodontal therapy", price: 5000, category: "Treatment", duration: "60 min", image: "🩹", rating: 4.7, reviews: 289 },
  { id: 12, name: "Emergency Dental Care", description: "Urgent dental treatment", price: 3000, category: "Emergency", duration: "Varies", image: "🚨", rating: 4.8, reviews: 234 }
];

const MtaaLoopDentalClinic = () => {
  const [services] = useState(mockServices);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookings, setBookings] = useState<Array<{ id: string | number; name: string; base_price: number; quantity: number; unit?: string }>>([]);

  const categories = ["All", "Checkup", "Cleaning", "Cosmetic", "Restoration", "Surgery", "Orthodontics", "Diagnostic", "Treatment", "Emergency"];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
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
    toast.success(`${service.name} appointment booked`);
  };

  const removeBooking = (serviceId: string | number) => {
    setBookings(bookings.filter(item => item.id !== serviceId));
    toast.info("Booking removed");
  };

  const getTotalPrice = () => bookings.reduce((sum, item) => sum + item.base_price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Dental Clinic <Smile className="w-8 h-8" /></h1>
                <p className="text-teal-100">Complete dental care & cosmetic dentistry</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-teal-200">Estimated Total</div>
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Badge className="bg-white text-teal-600">{bookings.length} Appointments</Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">My Appointments ({bookings.length})</TabsTrigger>
            <TabsTrigger value="info">Clinic Info</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search dental services..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <select className="border rounded-md px-3 py-2" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredServices.map((service) => {
                const isBooked = bookings.find(item => item.id === service.id);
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
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{service.duration}</span>
                        </div>
                        <div className="text-2xl font-bold text-teal-600">KSh {service.price.toLocaleString()}</div>
                        {isBooked ? (
                          <Button variant="outline" className="w-full border-teal-600 text-teal-600" onClick={() => removeBooking(service.id)}>Cancel</Button>
                        ) : (
                          <Button className="w-full bg-teal-600 hover:bg-teal-700" onClick={() => bookService({ ...service, base_price: service.price })}>Book Appointment</Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Appointments</h2>
            {bookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Smile className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">No appointments booked</h3><p className="text-muted-foreground">Schedule your dental services</p></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">🦷</div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-teal-600">KSh {item.base_price.toLocaleString()}</div>
                        <Button size="sm" variant="ghost" className="text-red-500" onClick={() => removeBooking(item.id)}>Cancel</Button>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-teal-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Estimated Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <p className="text-sm text-muted-foreground mt-2">* Final cost determined after examination</p>
                  <Button className="w-full mt-4 bg-teal-600 hover:bg-teal-700" size="lg">Confirm Appointments</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Clinic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Fri</span><span>8:00 AM - 6:00 PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span>9:00 AM - 4:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Emergency services available 24/7</p>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Our Dentists</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>✓ Qualified & licensed dentists</li>
                  <li>✓ Specialized in various fields</li>
                  <li>✓ 15+ years combined experience</li>
                  <li>✓ Gentle & patient-friendly care</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Why Choose Us?</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  <div>✓ Modern equipment</div>
                  <div>✓ Sterilization protocols</div>
                  <div>✓ Pain-free procedures</div>
                  <div>✓ Insurance accepted</div>
                  <div>✓ Flexible payment plans</div>
                  <div>✓ Free consultations</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopDentalClinic;
