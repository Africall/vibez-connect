import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Search, Star, Scissors, Clock, Calendar } from "lucide-react";
import { toast } from "sonner";

const mockServices = [
  { id: 1, name: "Basic Haircut", description: "Clean cut, clipper finish", price: 200, category: "Haircuts", duration: "20 min", image: "✂️", rating: 4.8, reviews: 1234 },
  { id: 2, name: "Premium Haircut", description: "Styled cut with finish", price: 350, category: "Haircuts", duration: "30 min", image: "💈", rating: 4.9, reviews: 987 },
  { id: 3, name: "Kids Haircut", description: "Special care for children", price: 150, category: "Haircuts", duration: "15 min", image: "👦", rating: 4.7, reviews: 567 },
  { id: 4, name: "Beard Trim", description: "Professional beard shaping", price: 150, category: "Grooming", duration: "15 min", image: "🧔", rating: 4.8, reviews: 789 },
  { id: 5, name: "Full Shave", description: "Hot towel & clean shave", price: 250, category: "Grooming", duration: "25 min", image: "🪒", rating: 4.9, reviews: 456 },
  { id: 6, name: "Hair Coloring", description: "Professional hair dye", price: 800, category: "Styling", duration: "60 min", image: "🎨", rating: 4.7, reviews: 234 },
  { id: 7, name: "Dreadlock Maintenance", description: "Retwist & maintenance", price: 1000, category: "Styling", duration: "90 min", image: "👨‍🦱", rating: 4.8, reviews: 345 },
  { id: 8, name: "Lineup/Edge Up", description: "Clean edges & lineup", price: 100, category: "Grooming", duration: "10 min", image: "✨", rating: 4.6, reviews: 678 },
  { id: 9, name: "Hair Design/Art", description: "Custom hair patterns", price: 500, category: "Styling", duration: "45 min", image: "🎭", rating: 4.9, reviews: 289 },
  { id: 10, name: "Massage & Treatment", description: "Scalp massage & treatment", price: 300, category: "Spa", duration: "20 min", image: "💆", rating: 4.7, reviews: 456 }
];

const MtaaLoopBarbershop = () => {
  const [services] = useState(mockServices);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookings, setBookings] = useState<any[]>([]);

  const categories = ["All", "Haircuts", "Grooming", "Styling", "Spa"];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const bookService = (service: any) => {
    const existingBooking = bookings.find(item => item.id === service.id);
    if (existingBooking) {
      toast.error("Service already booked");
      return;
    }
    setBookings([...bookings, service]);
    toast.success(`${service.name} booked`);
  };

  const removeBooking = (serviceId: number) => {
    setBookings(bookings.filter(item => item.id !== serviceId));
    toast.info("Booking removed");
  };

  const getTotalPrice = () => bookings.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Barbershop <Scissors className="w-8 h-8" /></h1>
                <p className="text-red-100">Professional cuts & grooming</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-red-200">Total</div>
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
              </div>
              <Badge className="bg-white text-red-600">{bookings.length} Services</Badge>
            </div>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings ({bookings.length})</TabsTrigger>
            <TabsTrigger value="info">About Us</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input type="text" placeholder="Search services..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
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
                        <div className="text-2xl font-bold text-red-600">KSh {service.price.toLocaleString()}</div>
                        {isBooked ? (
                          <Button variant="outline" className="w-full border-red-600 text-red-600" onClick={() => removeBooking(service.id)}>Remove</Button>
                        ) : (
                          <Button className="w-full bg-red-600 hover:bg-red-700" onClick={() => bookService(service)}>Book Now</Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Bookings</h2>
            {bookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Scissors className="w-16 h-16 text-gray-400 mx-auto mb-4" /><h3 className="text-lg font-medium">No bookings yet</h3><p className="text-muted-foreground">Select services to book</p></CardContent></Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((item) => (
                  <Card key={item.id}><CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="text-3xl">{item.image}</div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="w-4 h-4" />{item.duration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-red-600">KSh {item.price.toLocaleString()}</div>
                        <Button size="sm" variant="ghost" className="text-red-500" onClick={() => removeBooking(item.id)}>Remove</Button>
                      </div>
                    </div>
                  </CardContent></Card>
                ))}
                <Card className="bg-red-50"><CardContent className="p-6">
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span>KSh {getTotalPrice().toLocaleString()}</span></div>
                  <Button className="w-full mt-4 bg-red-600 hover:bg-red-700" size="lg">Confirm Booking</Button>
                </CardContent></Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">About Our Shop</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Sat</span><span>8:00 AM - 8:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>10:00 AM - 6:00 PM</span></div>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Our Barbers</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li>✓ 5 professional barbers</li>
                  <li>✓ 10+ years combined experience</li>
                  <li>✓ Trained in modern techniques</li>
                  <li>✓ Friendly & professional service</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Why Choose Us?</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-3 text-sm">
                  <div>✓ Clean & hygienic tools</div>
                  <div>✓ No appointment needed (walk-ins welcome)</div>
                  <div>✓ Quality hair products</div>
                  <div>✓ Comfortable waiting area</div>
                  <div>✓ Affordable prices</div>
                  <div>✓ Free WiFi</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopBarbershop;
