# Multi-Vendor Order Implementation Guide

## Overview
This guide provides a comprehensive approach to implementing multi-vendor orders in the MtaaLoop Connect platform. Currently, the system creates **separate orders for each vendor**, but this guide will help you consolidate multiple vendor orders into a **single unified order** from the customer's perspective.

---

## Current System Analysis

### Current Implementation
Based on the codebase analysis:

1. **Cart System** (`src/contexts/CartContext.tsx`)
   - ✅ Already groups items by vendor (`vendorGroups`)
   - ✅ Supports multiple vendors in a single cart
   - ✅ Calculates subtotals per vendor
   - ❌ Each vendor group is checked out separately

2. **Checkout Flow** (`src/pages/Checkout.tsx`)
   - ❌ Creates separate orders for each vendor type (premium, minimart, regular)
   - ❌ No parent order concept to link related orders
   - ❌ Payment is processed per vendor, not per customer order

3. **Database Schema** (from provided SQL)
   - ✅ `orders` table has `vendor_id` (single vendor per order)
   - ✅ `deliveries` table links to a single order
   - ❌ No parent-child order relationship
   - ❌ No order grouping mechanism

---

## Recommended Implementation Strategy

### Option 1: Parent-Child Order Model (Recommended)
This approach maintains backward compatibility while adding multi-vendor support.

#### Database Changes Required

```sql
-- 1. Add parent_order_id to orders table
ALTER TABLE public.orders 
ADD COLUMN parent_order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
ADD COLUMN is_parent_order boolean DEFAULT false,
ADD COLUMN order_type text DEFAULT 'single' CHECK (order_type IN ('single', 'parent', 'child'));

-- 2. Create index for performance
CREATE INDEX idx_orders_parent_order_id ON public.orders(parent_order_id);

-- 3. Add order group number for customer reference
ALTER TABLE public.orders 
ADD COLUMN order_group_number text;

-- 4. Create function to generate group order numbers
CREATE OR REPLACE FUNCTION generate_order_group_number()
RETURNS text AS $$
DECLARE
  new_number text;
BEGIN
  new_number := 'GRP-' || to_char(now(), 'YYYYMMDD') || '-' || 
                LPAD(floor(random() * 10000)::text, 4, '0');
  RETURN new_number;
END;
$$ LANGUAGE plpgsql;
```

#### Implementation Steps

##### Step 1: Update Database Schema
Create a new migration file: `supabase/migrations/YYYYMMDD_add_multi_vendor_orders.sql`

```sql
-- Add parent order support
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS parent_order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS is_parent_order boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS order_type text DEFAULT 'single' 
  CHECK (order_type IN ('single', 'parent', 'child')),
ADD COLUMN IF NOT EXISTS order_group_number text;

-- Create index
CREATE INDEX IF NOT EXISTS idx_orders_parent_order_id 
  ON public.orders(parent_order_id);

-- Update RLS policies to include parent orders
CREATE POLICY "Customers view parent orders"
  ON public.orders FOR SELECT
  TO authenticated
  USING (
    customer_id = auth.uid() OR 
    parent_order_id IN (
      SELECT id FROM public.orders WHERE customer_id = auth.uid()
    )
  );
```

##### Step 2: Update CartContext
Modify `src/contexts/CartContext.tsx` to add multi-vendor checkout support:

```typescript
interface CartContextType {
  // ... existing properties
  hasMultipleVendors: () => boolean;
  getVendorGroups: () => CartVendorGroup[];
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  // ... existing code

  const hasMultipleVendors = () => {
    return vendorGroups.length > 1;
  };

  const getVendorGroups = () => {
    return vendorGroups;
  };

  return (
    <CartContext.Provider
      value={{
        // ... existing values
        hasMultipleVendors,
        getVendorGroups,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
```

##### Step 3: Update Checkout Flow
Modify `src/pages/Checkout.tsx` to handle multi-vendor orders:

```typescript
const handlePlaceOrder = async () => {
  if (!agreedToTerms) {
    toast.error("Please agree to Terms & Conditions");
    return;
  }

  const { hasMultipleVendors, getVendorGroups } = useCart();
  
  if (hasMultipleVendors()) {
    await handleMultiVendorOrder();
  } else {
    // Existing single vendor flow
    await handleSingleVendorOrder();
  }
};

const handleMultiVendorOrder = async () => {
  const vendorGroups = getVendorGroups();
  const parentOrderId = crypto.randomUUID();
  const orderGroupNumber = `GRP-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  
  try {
    // 1. Create parent order (virtual order for grouping)
    const totalAmount = vendorGroups.reduce(
      (sum, group) => sum + group.subtotal + group.deliveryFee, 
      0
    );

    const { error: parentError } = await supabase
      .from("orders")
      .insert([{
        id: parentOrderId,
        customer_id: user?.id,
        vendor_id: null, // No specific vendor for parent
        estate_id: estateId,
        total_amount: totalAmount,
        delivery_address: `${deliveryAddress.estate_name}, ${deliveryAddress.house_number}`,
        customer_notes: instructions,
        is_parent_order: true,
        order_type: 'parent',
        order_group_number: orderGroupNumber,
        house: deliveryAddress.house_number,
        full_name: fullName,
      }]);

    if (parentError) throw parentError;

    // 2. Create child orders for each vendor
    const childOrderPromises = vendorGroups.map(async (group) => {
      const childOrderId = crypto.randomUUID();
      
      // Create child order
      const { error: childError } = await supabase
        .from("orders")
        .insert([{
          id: childOrderId,
          parent_order_id: parentOrderId,
          customer_id: user?.id,
          vendor_id: group.vendorId,
          estate_id: estateId,
          total_amount: group.subtotal + group.deliveryFee,
          delivery_address: `${deliveryAddress.estate_name}, ${deliveryAddress.house_number}`,
          customer_notes: instructions,
          is_parent_order: false,
          order_type: 'child',
          order_group_number: orderGroupNumber,
          house: deliveryAddress.house_number,
          full_name: fullName,
        }]);

      if (childError) throw childError;

      // Create order items for this vendor
      const orderItems = group.items.map((item) => ({
        order_id: childOrderId,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Create delivery for this vendor's order
      const { error: deliveryError } = await supabase
        .from("deliveries")
        .insert({
          order_id: childOrderId,
          estate_id: estateId,
          status: "assigned",
        });

      if (deliveryError) throw deliveryError;

      return childOrderId;
    });

    await Promise.all(childOrderPromises);

    // 3. Process payment for the total amount
    if (paymentMethod === "paystack") {
      const { data, error } = await supabase.functions.invoke(
        "payments-paystack-init",
        { body: { order_id: parentOrderId } }
      );

      if (error) throw error;

      const { authorization_url } = data;
      window.location.href = authorization_url;
    } else if (paymentMethod === "mpesa") {
      // Process M-PESA payment for total amount
      await initiateMpesaPayment({
        phone: mpesaPhone,
        amount: totalAmount,
        orderId: parentOrderId,
      });
    }

    toast.success(`Multi-vendor order placed! Order Group: ${orderGroupNumber}`);
    clearCart();
    setLastOrderId(parentOrderId);
    setShowAnimation(true);

  } catch (error: any) {
    toast.error(`Failed to place multi-vendor order: ${error.message}`);
  }
};
```

##### Step 4: Update Order Display
Create a new component `src/components/order/MultiVendorOrderCard.tsx`:

```typescript
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Store, Package } from "lucide-react";

interface MultiVendorOrderCardProps {
  parentOrder: any;
  childOrders: any[];
}

export const MultiVendorOrderCard = ({ 
  parentOrder, 
  childOrders 
}: MultiVendorOrderCardProps) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold">
            Order Group: {parentOrder.order_group_number}
          </h3>
          <p className="text-sm text-muted-foreground">
            {childOrders.length} vendors • Total: KSh {parentOrder.total_amount}
          </p>
        </div>
        <Badge>{parentOrder.status}</Badge>
      </div>

      <div className="space-y-3">
        {childOrders.map((childOrder) => (
          <div 
            key={childOrder.id} 
            className="flex items-center gap-3 p-3 border rounded-lg"
          >
            <Store className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <p className="font-medium">{childOrder.vendor_name}</p>
              <p className="text-sm text-muted-foreground">
                {childOrder.order_items?.length} items • KSh {childOrder.total_amount}
              </p>
            </div>
            <Badge variant="outline">{childOrder.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
};
```

##### Step 5: Update MyOrders Page
Modify `src/pages/MyOrders.tsx` to display grouped orders:

```typescript
const MyOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      // Fetch parent orders and their children
      const { data: parentOrders, error } = await supabase
        .from("orders")
        .select(`
          *,
          child_orders:orders!parent_order_id(
            *,
            order_items(*),
            deliveries(*)
          )
        `)
        .eq("customer_id", user?.id)
        .or("is_parent_order.eq.true,parent_order_id.is.null")
        .order("created_at", { ascending: false });

      if (error) {
        toast.error("Failed to load orders");
        return;
      }

      setOrders(parentOrders || []);
    };

    if (user) fetchOrders();
  }, [user]);

  return (
    <div className="container py-6">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      
      <div className="space-y-4">
        {orders.map((order) => {
          if (order.is_parent_order && order.child_orders?.length > 0) {
            return (
              <MultiVendorOrderCard
                key={order.id}
                parentOrder={order}
                childOrders={order.child_orders}
              />
            );
          } else {
            return (
              <SingleOrderCard key={order.id} order={order} />
            );
          }
        })}
      </div>
    </div>
  );
};
```

##### Step 6: Update Payment Webhook
Modify payment webhook handlers to update both parent and child orders:

```typescript
// In supabase/functions/payments-paystack-webhook/index.ts
if (event === 'charge.success') {
  const orderId = data.metadata.order_id;
  
  // Check if this is a parent order
  const { data: order } = await supabase
    .from('orders')
    .select('is_parent_order, id')
    .eq('id', orderId)
    .single();

  if (order?.is_parent_order) {
    // Update parent order
    await supabase
      .from('orders')
      .update({ payment_status: 'paid', paid_at: new Date().toISOString() })
      .eq('id', orderId);

    // Update all child orders
    await supabase
      .from('orders')
      .update({ payment_status: 'paid', paid_at: new Date().toISOString() })
      .eq('parent_order_id', orderId);
  } else {
    // Single order payment
    await supabase
      .from('orders')
      .update({ payment_status: 'paid', paid_at: new Date().toISOString() })
      .eq('id', orderId);
  }
}
```

---

## Alternative Approach: Order Items with Multiple Vendors

### Option 2: Flexible Order Items (Simpler but Less Structured)

Instead of parent-child relationships, allow a single order to have items from multiple vendors:

```sql
-- Remove vendor_id constraint from orders
ALTER TABLE public.orders 
ALTER COLUMN vendor_id DROP NOT NULL;

-- Add vendor tracking to order_items
ALTER TABLE public.order_items 
ADD COLUMN vendor_id uuid REFERENCES vendor_profiles(id);

-- Create vendor-specific deliveries
ALTER TABLE public.deliveries
ADD COLUMN vendor_id uuid REFERENCES vendor_profiles(id);
```

**Pros:**
- Simpler database structure
- Single order ID for customer

**Cons:**
- Harder to track vendor-specific order status
- Complex delivery coordination
- Difficult to handle vendor-specific cancellations

---

## Key Considerations

### 1. Payment Distribution
- **Single Payment**: Customer pays once for all vendors
- **Backend Split**: System distributes payment to each vendor
- **Vendor Payout**: Track `vendor_payout_amount` per child order

### 2. Delivery Coordination
- Each vendor's items need separate delivery tracking
- Consider using the existing `deliveries` table per child order
- Rider may need to pick up from multiple vendors

### 3. Order Status Management
- Parent order status = aggregate of child order statuses
- If any child is "pending", parent is "pending"
- Parent becomes "delivered" only when all children are delivered

### 4. Cancellations
- Allow partial cancellations (cancel specific vendor's items)
- Update parent order total when child is cancelled
- Handle refunds proportionally

### 5. Notifications
- Notify customer about overall order status
- Notify each vendor only about their items
- Send consolidated updates to customer

---

## Testing Checklist

- [ ] Add items from 2+ vendors to cart
- [ ] Verify cart shows grouped vendors correctly
- [ ] Complete checkout with multi-vendor cart
- [ ] Verify parent order is created
- [ ] Verify child orders are created for each vendor
- [ ] Verify order items are correctly assigned
- [ ] Test payment processing for total amount
- [ ] Verify payment status updates all orders
- [ ] Test order tracking shows all vendors
- [ ] Test individual vendor order status updates
- [ ] Test partial cancellation
- [ ] Test delivery tracking per vendor
- [ ] Verify vendor receives only their order items
- [ ] Test notifications for multi-vendor orders

---

## Migration Path

### Phase 1: Database Updates (Week 1)
1. Create migration file with parent-child order support
2. Run migration on staging environment
3. Test backward compatibility with existing orders

### Phase 2: Backend Logic (Week 2)
1. Update checkout flow to create parent/child orders
2. Update payment webhooks
3. Update order queries to include parent-child relationships

### Phase 3: Frontend Updates (Week 3)
1. Update cart display
2. Update checkout UI
3. Update order history page
4. Add multi-vendor order card component

### Phase 4: Testing & Deployment (Week 4)
1. End-to-end testing
2. User acceptance testing
3. Deploy to production
4. Monitor for issues

---

## Summary

The **Parent-Child Order Model (Option 1)** is recommended because it:
- ✅ Maintains backward compatibility
- ✅ Provides clear vendor separation
- ✅ Simplifies delivery tracking
- ✅ Enables flexible order management
- ✅ Supports partial cancellations
- ✅ Scales well for future features

Start with the database migration, then progressively update the checkout flow, and finally enhance the UI to display multi-vendor orders elegantly.

---

## Additional Resources

- **Database Schema**: See `supabase/migrations/20251028145213_vendor_portal_schema_v1.sql`
- **Cart Context**: `src/contexts/CartContext.tsx`
- **Checkout Flow**: `src/pages/Checkout.tsx`
- **Order Display**: `src/pages/MyOrders.tsx`

For questions or clarifications, refer to the existing codebase patterns and maintain consistency with the current architecture.
