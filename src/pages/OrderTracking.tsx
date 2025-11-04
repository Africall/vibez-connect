import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import DeliveryMap from "@/components/DeliveryMap";
import { supabase } from "@/integrations/supabase/client";

const OrderTracking = () => {
  const { orderId } = useParams();
  const [progress, setProgress] = useState(80);
  const [isDelivered, setIsDelivered] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState('in_transit');
  const [orderData, setOrderData] = useState<{
    vendorName: string;
    items: string[];
    total: number;
  } | null>(null);

  // Mock vendor and customer locations (replace with real data from API)
  const vendorLocation = { lat: -1.2864, lng: 36.8172 }; // Nairobi CBD
  const customerLocation = { lat: -1.2921, lng: 36.8219 }; // Westlands area

  useEffect(() => {
    // Fetch order data and delivery status
    fetchOrderData();

    // Subscribe to delivery status updates
    const channel = supabase
      .channel(`order-${orderId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'deliveries',
          filter: `order_id=eq.${orderId}`
        },
        (payload) => {
          const newStatus = payload.new.status;
          setDeliveryStatus(newStatus);

          if (newStatus === 'delivered') {
            setIsDelivered(true);
            setProgress(100);
          }
        }
      )
      .subscribe();

    // Simulate delivery completion after 10 seconds (for demo)
    const timer = setTimeout(() => {
      setIsDelivered(true);
      setProgress(100);
      setDeliveryStatus('delivered');
    }, 10000);

    return () => {
      clearTimeout(timer);
      supabase.removeChannel(channel);
    };
  }, [orderId]);

  const fetchOrderData = async () => {
    try {
      // Mock order data - replace with real API call
      setOrderData({
        vendorName: 'Traditional Stews',
        items: ['Githeri & Yellow Beans (customized)', 'Fresh Passion Juice'],
        total: 420
      });
    } catch (error) {
      console.error('Error fetching order data:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/account">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Order #{orderId}</h1>
            <p className="text-sm text-muted-foreground">Track your order in real-time</p>
          </div>
        </div>

        {isDelivered ? (
          // Delivered State
          <div className="space-y-6">
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-success/10 mb-6 animate-scale-in">
                <CheckCircle className="w-16 h-16 text-success" />
              </div>
              <h2 className="text-3xl font-bold mb-2">✅ Order Delivered!</h2>
              <p className="text-muted-foreground">
                Delivered at {new Date().toLocaleTimeString()}
              </p>
              <p className="text-sm text-muted-foreground mt-1">Total time: 15 minutes</p>
            </div>

            <Card className="p-6">
              <div className="text-center mb-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-4">
                  💚 You earned 8 loyalty points!
                </div>
              </div>

              <h3 className="text-xl font-bold text-center mb-6">Rate Your Experience</h3>

              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block">How was the food?</Label>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} className="text-3xl hover:scale-110 transition-transform">
                        ⭐
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">How was delivery?</Label>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} className="text-3xl hover:scale-110 transition-transform">
                        ⭐
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full mt-4">Submit Review</Button>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/vendor/traditional-stews">Order Again</Link>
              </Button>
              <Button variant="outline" className="flex-1">
                View Receipt
              </Button>
            </div>
          </div>
        ) : (
          // Active Delivery State
          <div className="space-y-6">
            <Card className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4 animate-pulse-glow">
                <span className="text-4xl">🚴</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Out for Delivery</h2>
              <p className="text-muted-foreground mb-4">Arriving in ~3 minutes</p>
              <Progress value={progress} className="h-2" />
            </Card>

            {/* Live Delivery Map */}
            <DeliveryMap
              orderId={orderId!}
              vendorLocation={vendorLocation}
              customerLocation={customerLocation}
              deliveryStatus={deliveryStatus}
            />

            {/* Timeline */}
            <Card className="p-6">
              <h3 className="font-bold mb-4">Order Timeline</h3>
              <div className="space-y-4">
                {[
                  { label: "Order Placed", time: "10:23 AM", done: true },
                  { label: "Vendor Confirmed", time: "10:24 AM", done: true },
                  { label: "Preparing Your Food", time: "10:25 AM", done: true },
                  { label: "Ready for Pickup", time: "10:30 AM", done: true },
                  { label: "Out for Delivery", time: "10:32 AM", done: true },
                  { label: "Arriving Soon", time: "", done: false },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        step.done ? "bg-success text-white" : "bg-muted"
                      }`}
                    >
                      {step.done ? "✓" : "⏳"}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{step.label}</div>
                      {step.time && <div className="text-sm text-muted-foreground">{step.time}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Rider Info */}
            <Card className="p-6">
              <h3 className="font-bold mb-4">Your Rider</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <div className="font-semibold">John M.</div>
                  <div className="text-sm text-muted-foreground">⭐ 4.9 (235 deliveries)</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Rider
                </Button>
                <Button variant="outline" className="flex-1">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat
                </Button>
              </div>
            </Card>

            {/* Order Summary */}
            <Card className="p-6">
              <h3 className="font-bold mb-4">Your Order</h3>
              <p className="text-sm text-muted-foreground mb-2">From: Traditional Stews</p>
              <ul className="space-y-1 text-sm mb-4">
                <li>• Githeri & Yellow Beans (customized)</li>
                <li>• Fresh Passion Juice</li>
              </ul>
              <div className="pt-4 border-t space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>KSh 420</span>
                </div>
                <div className="text-sm text-muted-foreground">Payment: M-PESA (Paid)</div>
              </div>
            </Card>

            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Need help?</p>
              <div className="flex gap-3 justify-center">
                <Button variant="outline" size="sm">
                  Chat with Support
                </Button>
                <Button variant="outline" size="sm">
                  Call Support
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <label className={`text-sm font-medium ${className}`}>{children}</label>
);

export default OrderTracking;
