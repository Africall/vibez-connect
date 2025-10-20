import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [deliveryType, setDeliveryType] = useState("asap");
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [instructions, setInstructions] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const deliveryFee = 50;
  const subtotal = getTotal();
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (!agreedToTerms) {
      toast.error("Please agree to Terms & Conditions");
      return;
    }

    const orderId = `MTL${Date.now()}`;
    clearCart();
    toast.success("Order placed successfully!");
    navigate(`/orders/${orderId}`);
  };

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

            <div className="space-y-4">
              <RadioGroup value="saved" defaultValue="saved">
                <div className="flex items-start space-x-2 p-4 border rounded-lg">
                  <RadioGroupItem value="saved" id="saved" />
                  <div className="flex-1">
                    <Label htmlFor="saved" className="font-semibold cursor-pointer">
                      Kilimani, Riara Road
                    </Label>
                    <div className="text-sm text-muted-foreground mt-1">
                      Estate: Riara Heights
                      <br />
                      Phase/Block: Phase 2
                      <br />
                      House Number: B204
                    </div>
                    <Button variant="ghost" size="sm" className="mt-2">
                      Edit
                    </Button>
                  </div>
                </div>
              </RadioGroup>

              <Button variant="outline" className="w-full">
                + Add New Address
              </Button>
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
              <RadioGroup value={deliveryType} onValueChange={setDeliveryType}>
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
            </div>

            <Button className="w-full" onClick={() => setStep(2)}>
              Continue to Payment →
            </Button>
          </Card>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <Card className="p-6 space-y-6">
            <h2 className="text-2xl font-bold">💳 Payment Method</h2>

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
                      <p className="text-sm text-muted-foreground mt-1">Pay via STK Push</p>
                      <p className="text-sm mt-2">Phone: 0712345678 <Button variant="link" className="p-0 h-auto">Edit</Button></p>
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
                    paymentMethod === "cash" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setPaymentMethod("cash")}
                >
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="cash" id="cash" />
                    <div className="flex-1">
                      <Label htmlFor="cash" className="font-semibold cursor-pointer text-base">
                        Cash on Delivery
                      </Label>
                      <p className="text-sm text-warning mt-1">+KSh 20 handling fee</p>
                      <p className="text-sm text-muted-foreground mt-1">⚠️ Exact change appreciated</p>
                    </div>
                  </div>
                </div>
              </div>
            </RadioGroup>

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
                  Riara Heights, Phase 2, B204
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
                  {paymentMethod === "cash" && "Cash on Delivery"}
                </div>
              </div>

              <div>
                <div className="font-semibold mb-2">ESTIMATED ARRIVAL:</div>
                <div className="text-sm">🕐 5-7 minutes after order confirmed</div>
              </div>
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>KSh {subtotal}</span>
              </div>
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
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                ← Back
              </Button>
              <Button onClick={handlePlaceOrder} className="flex-1" size="lg">
                Place Order - Pay KSh {total}
              </Button>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              🔒 Secure payment via M-PESA
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Checkout;
