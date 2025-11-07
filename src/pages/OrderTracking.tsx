import { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { ArrowLeft, Phone, MessageCircle, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

interface OrderData {
  id: string;
  vendor_id: string;
  customer_id: string;
  estate_id: string | null;
  total_amount: number;
  status: string;
  delivery_address: string;
  customer_notes: string | null;
  created_at: string;
  vendor_name?: string;
  order_items?: Array<{
    id: string;
    product_name: string;
    quantity: number;
    price: number;
  }>;
}

interface DeliveryData {
  id: string;
  order_id: string;
  rider_id: string | null;
  status: string;
  delivery_fee: number;
  created_at: string;
}

const OrderTracking = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const { user } = useAuth();

  const [progress, setProgress] = useState(0);
  const [isDelivered, setIsDelivered] = useState(false);
  const [orderStatus, setOrderStatus] = useState("pending");
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null);
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [deliveryData, setDeliveryData] = useState<DeliveryData | null>(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // initial load
  useEffect(() => {
    if (orderId && user) {
      initializeOrder();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, user]);

  // realtime subscriptions
  useEffect(() => {
    if (!orderId) return;

    console.log("[OrderTracking] subscribing to realtime for order", orderId);

    const orderChannel = supabase
      .channel(`order-${orderId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "orders",
          filter: `id=eq.${orderId}`,
        },
        (payload) => {
          console.log("[Realtime] order update payload:", payload);
          const newStatus = payload.new.status as string;
          setOrderStatus(newStatus);
          updateProgressFromStatus(newStatus);

          if (newStatus === "delivered") {
            setIsDelivered(true);
            toast.success("Order delivered!");
          }
        }
      )
      .subscribe();

    const deliveryChannel = supabase
      .channel(`delivery-${orderId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "deliveries",
          filter: `order_id=eq.${orderId}`,
        },
        (payload) => {
          console.log("[Realtime] delivery update payload:", payload);
          const newStatus = payload.new.status as string;
          setDeliveryStatus(newStatus);
          if (newStatus === "delivered") {
            setIsDelivered(true);
            setProgress(100);
          }
        }
      )
      .subscribe();

    return () => {
      console.log("[OrderTracking] unsubscribing realtime");
      supabase.removeChannel(orderChannel);
      supabase.removeChannel(deliveryChannel);
    };
  }, [orderId]);

  const initializeOrder = async () => {
    try {
      console.log("[initializeOrder] orderId =", orderId, "location.state =", location.state);

      // try to load existing order
      const { data: existingOrder, error: fetchError } = await supabase
        .from("orders")
        .select(
          `
          *,
          order_items (
            id,
            product_name,
            quantity,
            price
          )
        `
        )
        .eq("id", orderId)
        .single();

      console.log("[initializeOrder] existingOrder =", existingOrder, "fetchError =", fetchError);

      // if it's some other error (not "no rows"), throw
      if (fetchError && fetchError.code !== "PGRST116") {
        throw fetchError;
      }

      if (existingOrder) {
        await loadExistingOrder(existingOrder);
      } else {
        // no order in DB → create from state
        if (location.state?.orderDetails) {
          console.log("[initializeOrder] no existing order, creating from location.state.orderDetails");
          await createOrder(location.state.orderDetails);
        } else {
          console.warn("[initializeOrder] no order details in location.state");
          setError("No order details found");
          toast.error("Order details not found");
        }
      }
    } catch (err) {
      console.error("[initializeOrder] Failed to load order:", err);
      setError("Failed to load order");
      toast.error("Failed to load order");
    }
  };

  const loadExistingOrder = async (order: any) => {
    console.log("[loadExistingOrder] order =", order);
    setOrderData({
      ...order,
      items: order.order_items ?? [],
    });
    setOrderStatus(order.status);
    updateProgressFromStatus(order.status);

    const { data: delivery, error } = await supabase
      .from("deliveries")
      .select("*")
      .eq("order_id", order.id)
      .single();

    console.log("[loadExistingOrder] delivery =", delivery, "error =", error);

    if (delivery) {
      setDeliveryData(delivery);
      setDeliveryStatus(delivery.status);
    }
  };

  const createOrder = async (orderDetails: any) => {
  setIsCreatingOrder(true);
  console.log("[createOrder] incoming orderDetails =", orderDetails);
  try {
    const { data: newOrder, error: orderError } = await supabase
      .from("orders")
      .insert({
        id: orderId, // you’re controlling the id
        customer_id: user!.id,
        vendor_id: orderDetails.vendorId,
        estate_id: orderDetails.estateId || null,
        total_amount: orderDetails.totalAmount,
        status: "pending",
        delivery_address: orderDetails.deliveryAddress,
        customer_notes: orderDetails.customerNotes || null,
      })
      .select()
      .single();

    // 👇 if we get duplicate key, it means the order already exists — just load it instead of failing
    if (orderError && orderError.code === "23505") {
      console.warn("[createOrder] order already exists, fetching instead");
      const { data: existingOrder, error: existingErr } = await supabase
        .from("orders")
        .select(
          `
          *,
          order_items (
            id,
            product_name,
            quantity,
            price
          )
        `
        )
        .eq("id", orderId)
        .single();

      if (existingErr) {
        throw existingErr;
      }

      setOrderData({
        ...existingOrder,
        items: existingOrder.order_items ?? [],
      });
      setOrderStatus(existingOrder.status);
      updateProgressFromStatus(existingOrder.status);

      // and we’re done
      toast.success("Order loaded.");
      return;
    }

    if (orderError) throw orderError;

    // Insert order items
    const orderItems = orderDetails.items.map((item: any) => ({
      order_id: newOrder.id,
      product_id: item.product_id,
      product_name: item.name,
      quantity: item.quantity,
      price: item.price,
    }));

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems);

    if (itemsError) {
      // If items fail, it's best to log it but not block the user,
      // as the main order is already created. This could be improved
      // with a transaction later.
      console.error("Failed to insert order items:", itemsError);
      toast.error("Could not save order items, but your order was placed.");
    }

    // Refetch the full order data to update the UI
    await loadExistingOrder(newOrder);
    toast.success("Order created successfully!");
  } catch (err) {
    console.error("[createOrder] Error creating order:", err);
    setError("Failed to create order");
    toast.error("Failed to create order");
  } finally {
    setIsCreatingOrder(false);
  }
};


  const updateProgressFromStatus = (status: string) => {
    console.log("[updateProgressFromStatus] status =", status);
    switch (status) {
      case "pending":
        setProgress(10);
        break;
      case "accepted":
        setProgress(25);
        break;
      case "preparing":
        setProgress(50);
        break;
      case "ready":
        setProgress(65);
        break;
      case "in_transit":
        setProgress(80);
        break;
      case "delivered":
        setProgress(100);
        setIsDelivered(true);
        break;
      default:
        setProgress(0);
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "Waiting for vendor to accept";
      case "accepted":
        return "Vendor accepted your order";
      case "preparing":
        return "Preparing your food";
      case "ready":
        return "Ready for pickup";
      case "in_transit":
        return "Out for delivery";
      case "delivered":
        return "Delivered";
      case "cancelled":
        return "Order cancelled";
      default:
        return "Processing order";
    }
  };

  const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <label className={`text-sm font-medium ${className}`}>{children}</label>
  );

  // ==== RENDERING ====

  if (isCreatingOrder) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4 animate-pulse">
            <Clock className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Creating Your Order...</h2>
          <p className="text-muted-foreground">Please wait while we process your order</p>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container px-4 py-6 max-w-3xl mx-auto">
          <Card className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2 text-destructive">Error</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button asChild>
              <Link to="/account">Go to Orders</Link>
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4 animate-pulse">
            <Clock className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Loading Order...</h2>
        </Card>
      </div>
    );
  }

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
          <div className="space-y-6">
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-success/10 mb-6">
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
          <div className="space-y-6">
            <Card className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4">
                <span className="text-4xl">
                  {orderStatus === "pending"
                    ? "⏰"
                    : orderStatus === "accepted" || orderStatus === "preparing"
                    ? "👨‍🍳"
                    : "🚴"}
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-2">{getStatusLabel(orderStatus)}</h2>
              <p className="text-muted-foreground mb-4">
                {orderStatus === "pending" && "Your order will be confirmed shortly"}
                {orderStatus === "accepted" && "The vendor is preparing your order"}
                {orderStatus === "preparing" && "Your food is being prepared with care"}
                {orderStatus === "ready" && "Your order is ready for pickup"}
                {orderStatus === "in_transit" && "Arriving soon"}
              </p>
              <Progress value={progress} className="h-2" />
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-4">Order Timeline</h3>
              <div className="space-y-4">
                {[
                  { label: "Order Placed", status: "pending", done: true },
                  {
                    label: "Vendor Confirmed",
                    status: "accepted",
                    done: ["accepted", "preparing", "ready", "in_transit"].includes(orderStatus),
                  },
                  {
                    label: "Preparing Your Food",
                    status: "preparing",
                    done: ["preparing", "ready", "in_transit"].includes(orderStatus),
                  },
                  {
                    label: "Ready for Pickup",
                    status: "ready",
                    done: ["ready", "in_transit"].includes(orderStatus),
                  },
                  {
                    label: "Out for Delivery",
                    status: "in_transit",
                    done: orderStatus === "in_transit",
                  },
                  { label: "Arriving Soon", status: "arriving", done: false },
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
                      {step.done && (
                        <div className="text-sm text-muted-foreground">
                          {new Date(orderData.created_at).toLocaleTimeString()}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {deliveryData?.rider_id && (
              <Card className="p-6">
                <h3 className="font-bold mb-4">Your Rider</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    👤
                  </div>
                  <div>
                    <div className="font-semibold">Rider Assigned</div>
                    <div className="text-sm text-muted-foreground">⭐ On the way</div>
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
            )}

            <Card className="p-6">
              <h3 className="font-bold mb-4">Your Order</h3>
              <p className="text-sm text-muted-foreground mb-2">From: {orderData.vendor_name || "Vendor"}</p>
              <ul className="space-y-1 text-sm mb-4">
                {(orderData.order_items || orderData.items || []).map((item: any) => (
                  <li key={item.id}>
                    • {item.quantity}x {item.product_name} (KSh {item.price})
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>KSh {orderData.total_amount - (deliveryData?.delivery_fee || 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>KSh {deliveryData?.delivery_fee || 0}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>KSh {orderData.total_amount}</span>
                </div>
                <div className="text-sm text-muted-foreground mt-2">Payment: M-PESA (Paid)</div>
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

export default OrderTracking;
