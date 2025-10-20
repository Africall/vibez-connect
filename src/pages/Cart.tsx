import { Link } from "react-router-dom";
import { ArrowLeft, Trash2, Edit, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";

const Cart = () => {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCart();
  const deliveryFee = 50;
  const freeDeliveryThreshold = 450;
  const subtotal = getTotal();
  const needsForFree = Math.max(0, freeDeliveryThreshold - subtotal);
  const actualDeliveryFee = subtotal >= freeDeliveryThreshold ? 0 : deliveryFee;
  const total = subtotal + actualDeliveryFee;
  const loyaltyPoints = Math.floor(total / 50);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
          <p className="text-muted-foreground">Add some delicious items to get started!</p>
          <Link to="/">
            <Button>Browse Vendors</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">🛒 Your Cart</h1>
        </div>

        <div className="space-y-6">
          {/* Items */}
          {items.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex gap-4">
                {item.image && (
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">From {item.vendorName}</p>

                  {item.customizations && (
                    <div className="text-sm text-muted-foreground space-y-1">
                      {item.customizations.spiceLevel && (
                        <div>• {item.customizations.spiceLevel} spice</div>
                      )}
                      {item.customizations.protein?.map((p) => <div key={p}>• {p}</div>)}
                      {item.customizations.sides?.map((s) => <div key={s}>• {s}</div>)}
                    </div>
                  )}

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2 border rounded-lg">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </Button>
                      <span className="font-medium w-8 text-center">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                    </div>

                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-bold text-primary">
                    KSh {item.price * item.quantity}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    KSh {item.price} each
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {/* Smart Savings */}
          {needsForFree > 0 && (
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  💡 Smart Savings
                </h3>
                <p className="text-sm">
                  Add <span className="font-bold text-primary">KSh {needsForFree}</span> more to
                  unlock:
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-success">
                  🎁 Free Delivery
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {Math.round((subtotal / freeDeliveryThreshold) * 100)}% to goal
                </p>
              </div>
            </Card>
          )}

          {/* Summary */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Summary</h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal ({getItemCount()} items)</span>
                <span>KSh {subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className={actualDeliveryFee === 0 ? "text-success line-through" : ""}>
                  KSh {deliveryFee}
                </span>
              </div>
              {actualDeliveryFee === 0 && (
                <div className="text-sm text-success">🎁 Free delivery applied!</div>
              )}
            </div>

            <div className="pt-4 border-t flex justify-between items-center mb-4">
              <span className="text-xl font-bold">TOTAL</span>
              <span className="text-2xl font-bold text-primary">KSh {total}</span>
            </div>

            <div className="text-sm text-muted-foreground mb-4">
              💚 You'll earn {loyaltyPoints} points with this order
            </div>

            <Link to="/checkout">
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;
