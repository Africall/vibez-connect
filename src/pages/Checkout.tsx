import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Edit2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import TimeSlotPicker from "@/components/TimeSlotPicker";
import PromoCodeInput from "@/components/PromoCodeInput";
import { toast } from "sonner";
import { initiateMpesaPayment, checkPaymentStatus } from "@/services/paymentService";
import OrderAnimation from "@/components/order/OrderAnimation";

interface TimeSlot {
  date: string;
  time: string;
  available: boolean;
}

interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  description: string;
}

interface PaymentSplit {
  method: string;
  amount: number;
}

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart, removeItem } = useCart();
  const { user } = useAuth();
  const [deliveryAddress, setDeliveryAddress] = useState({
    estate_name: "",
    house_number: "",
  });
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [deliveryType, setDeliveryType] = useState("asap");
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [instructions, setInstructions] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [paymentSplits, setPaymentSplits] = useState<PaymentSplit[]>([]);
  const [showTimeSlotPicker, setShowTimeSlotPicker] = useState(false);
  const [showSplitPayment, setShowSplitPayment] = useState(false);
  const [mpesaPhone, setMpesaPhone] = useState("");
  const [paybillNumber, setPaybillNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [tillNumber, setTillNumber] = useState("");
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [tempPhone, setTempPhone] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [estateId, setEstateId] = useState<string | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [lastOrderDetails, setLastOrderDetails] = useState<any>(null);
  const [fullName, setFullName] = useState<string>("");


  useEffect(() => {
    const fetchPreferencesAndAddress = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const metadata = user.user_metadata;
          const fetchedFullName =
            metadata?.full_name ||
            metadata?.name ||
            user.email?.split("@")[0] ||
            "MtaaLoop User";
          setFullName(fetchedFullName);
          // Fetch user preferences
          const { data: preferences, error: preferencesError } = await supabase
            .from("user_preferences")
            .select("mpesa_number, estate_id, apartment_name")
            .eq("user_id", user.id)
            .single();

          if (preferencesError && preferencesError.code !== "PGRST116") {
            throw preferencesError;
          }

          if (preferences) {
            if (preferences.mpesa_number) {
              setMpesaPhone("0" + preferences.mpesa_number.toString());
            }
            if (preferences.estate_id) {
              setEstateId(preferences.estate_id);
            }
            if (preferences.apartment_name) {
              setDeliveryAddress((prev) => ({
                ...prev,
                estate_name: preferences.apartment_name,
              }));
            }
          }

          // Fetch user address
          const { data: address, error: addressError } = await supabase
            .from("customer_addresses")
            .select("house_number")
            .eq("user_id", user.id)
            .single();

          if (addressError && addressError.code !== "PGRST116") {
            throw addressError;
          }

          if (address) {
            setDeliveryAddress((prev) => ({
              ...prev,
              house_number: address.house_number || "",
            }));
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchPreferencesAndAddress();
  }, []);

  const deliveryFee = 50;
  const subtotal = getTotal();
  const discount = appliedPromo ? (appliedPromo.type === 'percentage' ? Math.round((subtotal * appliedPromo.discount) / 100) : Math.min(appliedPromo.discount, subtotal)) : 0;
  const discountedSubtotal = subtotal - discount;
  const total = discountedSubtotal + deliveryFee;

  const validatePhoneNumber = (phone: string) => {
    const kenyaPhoneRegex = /^(\+254|0)[17]\d{8}$/;
    return kenyaPhoneRegex.test(phone);
  };

  const handleEditPhone = () => {
    setTempPhone(mpesaPhone);
    setIsEditingPhone(true);
  };

  const handleSavePhone = () => {
    if (validatePhoneNumber(tempPhone)) {
      setMpesaPhone(tempPhone);
      setIsEditingPhone(false);
      toast.success("Phone number updated successfully");
    } else {
      toast.error("Please enter a valid Kenyan phone number (e.g., 0712345678 or +254712345678)");
    }
  };

  const handleCancelEdit = () => {
    setTempPhone("");
    setIsEditingPhone(false);
  };

  const handlePlaceOrder = async () => {
    if (!agreedToTerms) {
      toast.error("Please agree to Terms & Conditions");
      return;
    }

    const mtaaLoopMartItems = items.filter(item => item.vendorId === 'MtaaLoopMart');
    const minimartItems = items.filter(item => item.category === 'Minimart');
    const otherItems = items.filter(item => item.vendorId !== 'MtaaLoopMart' && item.category !== 'Minimart');

    if (mtaaLoopMartItems.length > 0) {
      await handlePremiumOrder(mtaaLoopMartItems);
    }

    if (minimartItems.length > 0) {
      await handleMinimartOrder(minimartItems);
    }

    if (otherItems.length > 0) {
      await handleRegularOrder(otherItems);
    }
  };

  const handlePremiumOrder = async (premiumItems) => {
    if (!user) {
      toast.error("You must be logged in to place a premium order.");
      return;
    }

    const orderId = crypto.randomUUID();
    const totalAmount = premiumItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const baseAmount = premiumItems.reduce((sum, item) => sum + (item.base_price || item.price) * item.quantity, 0);

    try {
      const { data: newOrder, error: orderError } = await supabase
        .from('premium_orders')
        .insert([
          {
            customer_id: user.id,
            estate_id: estateId,
            total_amount: totalAmount,
            base_amount: baseAmount,
            delivery_address: `${deliveryAddress.estate_name}, ${deliveryAddress.house_number}`,
            customer_notes: instructions,
            house: deliveryAddress.house_number,
            full_name: fullName,
          },
        ])
        .select('*')
        .single();

      if (orderError) throw orderError;

      const orderItems = premiumItems.map(item => ({
        premium_order_id: newOrder.id,
        product_id: item.id,
        product_name: item.name,
        clean_name: item.name, // Assuming clean_name is same as name for now
        base_price: item.base_price || item.price,
        markup_price: item.price,
        quantity: item.quantity,
        image_url: item.image,
      }));

      const { error: itemError } = await supabase.from('premium_order_items').insert(orderItems);

      if (itemError) throw itemError;

      // Create a premium delivery record
      const { error: deliveryError } = await supabase.from('premium_deliveries').insert({
        premium_order_id: newOrder.id,
        estate_id: estateId,
        status: 'pending',
        rider_reimbursement: baseAmount,
      });

      if (deliveryError) throw deliveryError;

      toast.success("Premium order placed successfully!");
      // Clear only the premium items from the cart
      premiumItems.forEach(item => removeItem(item.id));
      setLastOrderId(newOrder.id);
      setShowAnimation(true);

    } catch (error) {
      toast.error(`Failed to place premium order: ${error.message}`);
    }
  };

  const handleMinimartOrder = async (minimartItems) => {
    if (!user) {
      toast.error("You must be logged in to place a minimart order.");
      return;
    }

    const orderId = crypto.randomUUID();
    const totalAmount = minimartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const baseAmount = totalAmount; // For minimart, base_amount is the same as totalAmount
    const vendorId = minimartItems[0]?.vendorId;

    try {
      const { data: newOrder, error: orderError } = await supabase
        .from('premium_orders')
        .insert([
          {
            customer_id: user.id,
            estate_id: estateId,
            total_amount: totalAmount,
            base_amount: baseAmount,
            delivery_address: `${deliveryAddress.estate_name}, ${deliveryAddress.house_number}`,
            customer_notes: instructions,
            vendor_id: vendorId,
            house: deliveryAddress.house_number,
            full_name: fullName,
          },
        ])
        .select('*')
        .single();

      if (orderError) throw orderError;

      const orderItems = minimartItems.map(item => ({
        premium_order_id: newOrder.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        base_price: item.price,
        markup_price: item.price,
        image_url: item.image,
      }));

      const { error: itemError } = await supabase.from('premium_order_items').insert(orderItems);
      if (itemError) throw itemError;

      // Create a premium delivery record
      const { error: deliveryError } = await supabase.from('premium_deliveries').insert({
        premium_order_id: newOrder.id,
        estate_id: estateId,
        status: 'pending',
        rider_reimbursement: baseAmount,
      });

      if (deliveryError) throw deliveryError;

      toast.success("Minimart order placed successfully!");
      minimartItems.forEach(item => removeItem(item.id));
      setLastOrderId(newOrder.id);
      setShowAnimation(true);

    } catch (error) {
      toast.error(`Failed to place minimart order: ${error.message}`);
    }
  };

  const handleRegularOrder = async (regularItems) => {
    const orderId = crypto.randomUUID();
    
    let category = null;
    if (regularItems.length > 0) {
      const firstItemId = regularItems[0].id;
      try {
        const { data: product, error } = await supabase
          .from('products')
          .select('category')
          .eq('id', firstItemId)
          .single();

        if (error) {
          console.error('Error fetching product category:', error);
        } else if (product) {
          category = product.category;
        }
      } catch (error) {
        console.error('Error in fetching product category:', error);
      }
    }

    const orderDetails = {
      vendorId: regularItems[0]?.vendorId,
      vendorName: regularItems[0]?.vendorName,
      estateId: estateId,
      totalAmount: total,
      deliveryAddress: `${deliveryAddress.estate_name}, ${deliveryAddress.house_number}`,
      customerNotes: instructions || null,
      deliveryFee: deliveryFee,
      category: category,
      items: regularItems.map(item => ({
        productId: null,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    try {
      const { data: newOrder, error: orderError } = await supabase
        .from('orders')
        .insert([
          {
            id: orderId,
            customer_id: user.id,
            vendor_id: orderDetails.vendorId,
            estate_id: orderDetails.estateId,
            total_amount: orderDetails.totalAmount,
            delivery_address: orderDetails.deliveryAddress,
            customer_notes: orderDetails.customerNotes,
            category: orderDetails.category,
            house: deliveryAddress.house_number,
            full_name: fullName,
          },
        ]);

      if (orderError) throw orderError;

      const orderItems = regularItems.map(item => ({
        order_id: orderId,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemError } = await supabase.from('order_items').insert(orderItems);

      if (itemError) throw itemError;

    } catch (error) {
      toast.error(`Failed to place order: ${error.message}`);
      return;
    }

    if (paymentMethod === "mpesa") {
      setIsProcessingPayment(true);
      setPaymentStatus('processing');
      toast.info("Initiating M-PESA payment...");

      try {
        const response = await initiateMpesaPayment({
          phone: mpesaPhone,
          amount: total,
          orderId,
        });

        if (response.success) {
          toast.success("M-PESA STK Push sent! Please complete the payment on your phone.");
          setPaymentStatus('success');

          // Poll for payment status (simplified - in real app, use websockets or periodic checks)
          setTimeout(async () => {
            const statusResponse = await checkPaymentStatus({ transactionId: response.transactionId! });
            if (statusResponse.status === 'success') {
              clearCart();
              toast.success("Payment successful! Order placed.");
              setLastOrderId(orderId);
              setLastOrderDetails(orderDetails);
              setShowAnimation(true);
            } else if (statusResponse.status === 'failed') {
              toast.error("Payment failed. Please try again.");
              setPaymentStatus('failed');
            } else {
              toast.warning("Payment is still processing. Please check your M-PESA messages.");
              // Still navigate to order tracking even if processing
              clearCart();
              setLastOrderId(orderId);
              setLastOrderDetails(orderDetails);
              setShowAnimation(true);
            }
          }, 30000); // Check after 30 seconds

        } else {
          toast.error(response.message);
          setPaymentStatus('failed');
        }
      } catch (error) {
        toast.error("Failed to initiate payment. Please try again.");
        setPaymentStatus('failed');
      } finally {
        setIsProcessingPayment(false);
      }
    } else {
      // Handle other payment methods
      clearCart();
      toast.success("Order placed successfully!");
      setLastOrderId(orderId);
      setLastOrderDetails(orderDetails);
      setShowAnimation(true);
    }
  };

  const handleAnimationComplete = () => {
        if (lastOrderId) {
          navigate(`/orders/${lastOrderId}`, { state: { orderDetails: lastOrderDetails } });
        }
  };

  if (showAnimation) {
    return <OrderAnimation onAnimationComplete={handleAnimationComplete} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  s <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 ${s < step ? "bg-primary" : "bg-muted"}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Delivery */}
        {step === 1 && (
          <Card className="p-6 space-y-6">
            <h2 className="text-2xl font-bold">📍 Delivery Details</h2>

            <div className="space-y-3">
              <Label htmlFor="estate_name">Estate Name</Label>
              <Input
                id="estate_name"
                placeholder="e.g. Greenpark Estate"
                value={deliveryAddress.estate_name}
                readOnly
                className="bg-muted"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="house_number">House/Apartment Number</Label>
              <Input
                id="house_number"
                placeholder="e.g. House 123A"
                value={deliveryAddress.house_number}
                onChange={(e) =>
                  setDeliveryAddress({
                    ...deliveryAddress,
                    house_number: e.target.value,
                  })
                }
              />
            </div>

            <div className="space-y-3">
              <Label>📝 Delivery Instructions</Label>
              <Textarea
                placeholder='Example: "Ring doorbell twice" or "Leave at door if no answer"'
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <Label>⏰ Delivery Time</Label>
              <RadioGroup value={deliveryType} onValueChange={(value) => {
                setDeliveryType(value);
                if (value === "schedule") {
                  setShowTimeSlotPicker(true);
                }
              }}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="asap" id="asap" />
                  <Label htmlFor="asap" className="cursor-pointer">
                    ASAP (5-7 minutes)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="schedule" id="schedule" />
                  <Label htmlFor="schedule" className="cursor-pointer">
                    Schedule for later
                  </Label>
                </div>
              </RadioGroup>

              {selectedTimeSlot && (
                <div className="p-3 bg-primary/10 rounded-lg">
                  <p className="text-sm font-medium">
                    📅 Scheduled for: {new Date(selectedTimeSlot.date).toLocaleDateString()} at{' '}
                    {new Date(`2000-01-01T${selectedTimeSlot.time}`).toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true
                    })}
                  </p>
                </div>
              )}
            </div>

            {showTimeSlotPicker && (
              <TimeSlotPicker
                onSelect={(slot) => {
                  setSelectedTimeSlot(slot);
                  setShowTimeSlotPicker(false);
                }}
              />
            )}

            <Button className="w-full" onClick={() => {
              if (!deliveryAddress.house_number.trim()) {
                toast.error("Please enter your House/Apartment Number");
                return;
              }
              setStep(2);
            }}>
              Continue to Payment →
            </Button>
          </Card>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <Card className="p-6 space-y-6">
            <h2 className="text-2xl font-bold">💳 Payment Method</h2>

            <PromoCodeInput
              subtotal={subtotal}
              onApply={(promo) => setAppliedPromo(promo)}
              onRemove={() => setAppliedPromo(null)}
            />

            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="space-y-4">
                <div
                  className={`p-4 border-2 rounded-lg cursor-pointer ${
                    paymentMethod === "mpesa" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setPaymentMethod("mpesa")}
                >
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="mpesa" id="mpesa" />
                    <div className="flex-1">
                      <Label htmlFor="mpesa" className="font-semibold cursor-pointer text-base">
                        M-PESA
                      </Label>
                      <div className="mt-2 space-y-2">
                        <div className="text-sm flex items-center gap-2">
                          Phone:
                          {isEditingPhone ? (
                            <div className="flex items-center gap-1">
                              <Input
                                value={tempPhone}
                                onChange={(e) => setTempPhone(e.target.value)}
                                placeholder="0712345678"
                                className="w-32 h-6 text-xs"
                              />
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0"
                                onClick={handleSavePhone}
                              >
                                <Check className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0"
                                onClick={handleCancelEdit}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <>
                              {mpesaPhone}
                              <Button
                                variant="link"
                                className="p-0 h-auto text-xs"
                                onClick={handleEditPhone}
                              >
                                <Edit2 className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-success mt-2">💚 Secure • Fast • Trusted</p>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-4 border-2 rounded-lg cursor-pointer ${
                    paymentMethod === "wallet" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setPaymentMethod("wallet")}
                >
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="wallet" id="wallet" />
                    <div className="flex-1">
                      <Label htmlFor="wallet" className="font-semibold cursor-pointer text-base">
                        MtaaLoop Wallet
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">Balance: KSh 450</p>
                      <p className="text-sm text-success mt-2">✅ Sufficient for this order</p>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-4 border-2 rounded-lg cursor-pointer ${
                    paymentMethod === "mpesa_buygoods" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setPaymentMethod("mpesa_buygoods")}
                >
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="mpesa_buygoods" id="mpesa_buygoods" />
                    <div className="flex-1">
                      <Label htmlFor="mpesa_buygoods" className="font-semibold cursor-pointer text-base">
                        M-PESA Buy Goods
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">Pay using Buy Goods option</p>
                      <p className="text-sm text-success mt-2">💚 Secure • Fast • Trusted</p>
                    </div>
                  </div>
                </div>

                <div
                  className={`p-4 border-2 rounded-lg cursor-pointer ${
                    paymentMethod === "split" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => {
                    setPaymentMethod("split");
                    setShowSplitPayment(true);
                  }}
                >
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="split" id="split" />
                    <div className="flex-1">
                      <Label htmlFor="split" className="font-semibold cursor-pointer text-base">
                        Split Payment
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">Use multiple payment methods</p>
                      <p className="text-sm text-primary mt-2">💳 Combine M-PESA + Wallet</p>
                    </div>
                    <Plus className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </RadioGroup>

            {showSplitPayment && paymentMethod === "split" && (
              <Card className="p-4 border-dashed">
                <Label className="text-base font-semibold mb-3">Split Payment Details</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>M-PESA</span>
                    <Badge variant="secondary">KSh {Math.round(total * 0.6)}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>MtaaLoop Wallet</span>
                    <Badge variant="secondary">KSh {Math.round(total * 0.4)}</Badge>
                  </div>
                  <div className="border-t pt-2 flex items-center justify-between font-semibold">
                    <span>Total</span>
                    <span>KSh {total}</span>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                ← Back
              </Button>
              <Button onClick={() => setStep(3)} className="flex-1">
                Continue to Review →
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <Card className="p-6 space-y-6">
            <h2 className="text-2xl font-bold">✅ Review Your Order</h2>

            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="font-semibold mb-1">FROM: {items[0]?.vendorName}</div>
                <div className="text-sm text-muted-foreground">📍 200m away • 🕐 5-7 min delivery</div>
              </div>

              <div>
                <div className="font-semibold mb-2">YOUR ORDER:</div>
                <ul className="space-y-1 text-sm">
                  {items.map((item) => (
                    <li key={item.id}>
                      • {item.quantity}x {item.name}
                      {item.customizations && " (customized)"}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-semibold mb-2">DELIVERING TO:</div>
                <div className="text-sm">
                  {deliveryAddress.estate_name}, {deliveryAddress.house_number}
                  {instructions && (
                    <div className="text-muted-foreground mt-1">"{instructions}"</div>
                  )}
                </div>
              </div>

              <div>
                <div className="font-semibold mb-2">PAYMENT:</div>
                <div className="text-sm">
                  {paymentMethod === "mpesa" && "M-PESA (0712345678)"}
                  {paymentMethod === "wallet" && "MtaaLoop Wallet"}
                  {paymentMethod === "mpesa_buygoods" && "M-PESA Buy Goods"}
                  {paymentMethod === "split" && "Split Payment (M-PESA + Wallet)"}
                </div>
                {appliedPromo && (
                  <div className="mt-2 p-2 bg-green-50 rounded text-sm">
                    🎟️ {appliedPromo.code} applied: Save KSh {discount}
                  </div>
                )}
              </div>

              <div>
                <div className="font-semibold mb-2">ESTIMATED ARRIVAL:</div>
                <div className="text-sm">
                  {selectedTimeSlot
                    ? `📅 ${new Date(selectedTimeSlot.date).toLocaleDateString()} at ${new Date(`2000-01-01T${selectedTimeSlot.time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`
                    : "🕐 5-7 minutes after order confirmed"
                  }
                </div>
              </div>
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>KSh {subtotal}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({appliedPromo.code})</span>
                  <span>-KSh {discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>KSh {deliveryFee}</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-2 border-t">
                <span>TOTAL</span>
                <span className="text-primary">KSh {total}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm cursor-pointer">
                I agree to Terms & Conditions
              </Label>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1" disabled={isProcessingPayment}>
                ← Back
              </Button>
              <Button
                onClick={handlePlaceOrder}
                className="flex-1"
                size="lg"
                disabled={isProcessingPayment || !agreedToTerms}
              >
                {isProcessingPayment ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⏳</span>
                    Processing Payment...
                  </span>
                ) : (
                  `Place Order - Pay KSh ${total}`
                )}
              </Button>
            </div>

            {isProcessingPayment && (
              <Card className="p-6 bg-primary/5 border-primary/20">
                <div className="text-center space-y-3">
                  <div className="text-4xl animate-bounce">📱</div>
                  <h3 className="font-bold text-lg">Check Your Phone</h3>
                  <p className="text-sm text-muted-foreground">
                    Enter your M-PESA PIN to complete the payment
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-primary">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Waiting for confirmation...
                  </div>
                </div>
              </Card>
            )}

            <p className="text-center text-sm text-muted-foreground">
              🔒 Secure payment via M-PESA
              {import.meta.env.VITE_DEMO_PAYMENT_MODE === 'true' && (
                <span className="block text-warning mt-1">⚠️ Demo Mode: Payments are simulated</span>
              )}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Checkout;
