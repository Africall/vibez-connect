import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Star, Smartphone, CreditCard, Clock, ArrowLeftRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useBusinessType,
  useProductCategories,
  useProductsServices,
  getBusinessTypeDisplayName,
  getBusinessTypeDescription
} from "@/hooks/useManagementData";

const mockServices = [
  { id: 1, name: "M-Pesa Deposit", description: "Cash to M-Pesa transfer", price: 0, category: "M-Pesa", fee: "Free", image: "📱", rating: 4.9, reviews: 2345 },
  { id: 2, name: "M-Pesa Withdrawal", description: "M-Pesa to cash", price: 0, category: "M-Pesa", fee: "1%", image: "💵", rating: 4.8, reviews: 1987 },
  { id: 3, name: "Airtel Money Deposit", description: "Cash to Airtel Money", price: 0, category: "Airtel Money", fee: "Free", image: "📱", rating: 4.7, reviews: 567 },
  { id: 4, name: "Airtel Money Withdrawal", description: "Airtel Money to cash", price: 0, category: "Airtel Money", fee: "1%", image: "💵", rating: 4.7, reviews: 456 },
  { id: 5, name: "Till Payment", description: "Pay bills via till number", price: 0, category: "Payments", fee: "Free", image: "🏪", rating: 4.8, reviews: 789 },
  { id: 6, name: "Paybill Payment", description: "Pay utility bills", price: 0, category: "Payments", fee: "Free", image: "📄", rating: 4.8, reviews: 890 },
  { id: 7, name: "Airtime Purchase", description: "Buy airtime all networks", price: 0, category: "Airtime", fee: "Free", image: "📶", rating: 4.9, reviews: 1234 },
  { id: 8, name: "Data Bundle Purchase", description: "Buy internet bundles", price: 0, category: "Airtime", fee: "Free", image: "🌐", rating: 4.8, reviews: 987 },
  { id: 9, name: "Bank Withdrawal", description: "Agent banking cash out", price: 0, category: "Banking", fee: "Varies", image: "🏦", rating: 4.6, reviews: 456 },
  { id: 10, name: "Bank Deposit", description: "Cash deposit to bank", price: 0, category: "Banking", fee: "Free", image: "💰", rating: 4.7, reviews: 567 },
  { id: 11, name: "Fuliza Check", description: "Check Fuliza limit & status", price: 0, category: "M-Pesa", fee: "Free", image: "✅", rating: 4.5, reviews: 345 },
  { id: 12, name: "M-Shwari Withdraw", description: "M-Shwari to M-Pesa", price: 0, category: "M-Pesa", fee: "Free", image: "💳", rating: 4.6, reviews: 234 }
];

const MtaaLoopMobileMoney = () => {
  // Get business type from URL or default to 'mobile-money'
  const businessTypeName = 'mobile_money'; // This could come from URL params in a real app

  // Database hooks
  const { data: businessType, isLoading: businessTypeLoading } = useBusinessType(businessTypeName);
  const { data: categoriesData = [], isLoading: categoriesLoading } = useProductCategories(businessType?.id);
  const { data: services = [], isLoading: servicesLoading } = useProductsServices(businessType?.id);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Create categories array with "All" option
  const categories = ["All", ...categoriesData.map(cat => cat.name)];

  // Loading state
  if (businessTypeLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading mobile money...</p>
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

  const initiateService = (service: { id: string | number; name: string; base_price: number }) => {
    toast.success(`Initiating ${service.name}...`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance"><Button variant="ghost" size="icon" className="text-white hover:bg-white/20"><ArrowLeft className="h-6 w-6" /></Button></Link>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">MtaaLoop Mobile Money <Smartphone className="w-8 h-8" /></h1>
                <p className="text-green-100">M-Pesa, Airtel Money & Agent Banking</p>
              </div>
            </div>
            <Badge className="bg-white text-green-600 text-lg px-4 py-2">Agent: 123456</Badge>
          </div>
        </header>

        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="rates">Rates & Charges</TabsTrigger>
            <TabsTrigger value="info">Agent Info</TabsTrigger>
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

            {/* Services Grid */}
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Loading mobile money services...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredServices.map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-4xl">📱</div>
                        <Badge variant="secondary" className="text-xs">{service.category?.name || 'Mobile Money'}</Badge>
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
                        <div className="text-2xl font-bold text-green-600">KSh {service.base_price.toLocaleString()}</div>
                        <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => initiateService(service)}>
                          <ArrowLeftRight className="w-4 h-4 mr-2" />Start Transaction
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {filteredServices.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No mobile money services found. Please check back later!
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="rates" className="space-y-6">
            <h2 className="text-2xl font-bold">Transaction Rates & Limits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="text-green-600">M-Pesa Rates</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Deposit</span><span className="text-green-600">FREE</span></li>
                  <li className="flex justify-between"><span>Withdrawal (0-100)</span><span>KSh 11</span></li>
                  <li className="flex justify-between"><span>Withdrawal (101-500)</span><span>KSh 29</span></li>
                  <li className="flex justify-between"><span>Withdrawal (501-1000)</span><span>KSh 29</span></li>
                  <li className="flex justify-between"><span>Withdrawal (1001-1500)</span><span>KSh 29</span></li>
                  <li className="flex justify-between"><span>Withdrawal (1501-2500)</span><span>KSh 29</span></li>
                  <li className="flex justify-between"><span>Withdrawal (2501-3500)</span><span>KSh 52</span></li>
                </ul></CardContent>
              </Card>
              <Card><CardHeader><CardTitle className="text-red-500">Airtel Money Rates</CardTitle></CardHeader>
                <CardContent><ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span>Deposit</span><span className="text-green-600">FREE</span></li>
                  <li className="flex justify-between"><span>Withdrawal (50-500)</span><span>KSh 27</span></li>
                  <li className="flex justify-between"><span>Withdrawal (501-1000)</span><span>KSh 30</span></li>
                  <li className="flex justify-between"><span>Withdrawal (1001-1500)</span><span>KSh 30</span></li>
                  <li className="flex justify-between"><span>Withdrawal (1501-2500)</span><span>KSh 30</span></li>
                  <li className="flex justify-between"><span>Withdrawal (2501-3500)</span><span>KSh 55</span></li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2"><CardHeader><CardTitle>Transaction Limits</CardTitle></CardHeader>
                <CardContent><div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="font-medium">Daily Limit:</span> KSh 300,000</div>
                  <div><span className="font-medium">Per Transaction:</span> KSh 150,000</div>
                  <div><span className="font-medium">Min Deposit:</span> KSh 50</div>
                  <div><span className="font-medium">Min Withdrawal:</span> KSh 50</div>
                </div></CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Agent Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" />Operating Hours</CardTitle></CardHeader>
                <CardContent><div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Mon - Sat</span><span>6:00 AM - 9:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>8:00 AM - 6:00 PM</span></div>
                  <div className="flex justify-between"><span>Public Holidays</span><span>8:00 AM - 4:00 PM</span></div>
                </div></CardContent>
              </Card>
              <Card><CardHeader><CardTitle>Supported Services</CardTitle></CardHeader>
                <CardContent><ul className="grid grid-cols-2 gap-2 text-sm">
                  <li className="flex items-center gap-1">✅ M-Pesa</li>
                  <li className="flex items-center gap-1">✅ Airtel Money</li>
                  <li className="flex items-center gap-1">✅ KCB Agent</li>
                  <li className="flex items-center gap-1">✅ Equity Agent</li>
                  <li className="flex items-center gap-1">✅ Coop Agent</li>
                  <li className="flex items-center gap-1">✅ NCBA Agent</li>
                </ul></CardContent>
              </Card>
              <Card className="md:col-span-2 bg-yellow-50 border-yellow-200"><CardContent className="p-6">
                <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Important Notice</h3>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Always verify recipient details before confirming transactions</li>
                  <li>• Never share your PIN with anyone including our agents</li>
                  <li>• Request for a receipt for all transactions</li>
                  <li>• Report any suspicious activity immediately</li>
                </ul>
              </CardContent></Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoopMobileMoney;
