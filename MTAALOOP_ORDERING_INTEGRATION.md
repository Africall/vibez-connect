# MtaaLoop Business Pages Ordering Integration

## Overview
This document explains how MtaaLoop business pages (Liquor Store, Pharmacy, etc.) are integrated with the ordering and checkout system.

## Architecture

### Database Structure

#### Extended Tables
1. **orders** table - Extended with:
   - `business_type_id` - References the MtaaLoop business type
   - `is_mtaaloop_managed` - Boolean flag for MtaaLoop orders
   - `mtaaloop_delivery_type` - Delivery type (standard/express/scheduled)

2. **order_items** table - Extended with:
   - `product_service_id` - References products_services table

3. **mtaaloop_deliveries** table - New table for MtaaLoop-specific delivery tracking:
   - Separate from regular vendor deliveries
   - Tracks pickup, transit, and delivery status
   - Stores rider information and earnings
   - Includes delivery photos and signatures

### Key Design Decisions

1. **Unified Cart System**: Uses existing CartContext for all items
2. **MtaaLoop-Managed**: Orders are managed directly by MtaaLoop (like MtaaLoopMart)
3. **Separate Delivery Flow**: Different from regular vendor deliveries
4. **Existing Checkout**: Reuses existing Checkout.tsx with modifications

## Implementation Guide

### Step 1: Database Migration

Run the migration file:
```sql
supabase/migrations/20240118_mtaaloop_orders_integration.sql
```

This creates:
- Extended order tables
- mtaaloop_deliveries table
- Indexes for performance
- Analytics view

### Step 2: MtaaLoop Page Integration (Example: Liquor Store)

#### Cart Item Format
When adding items to cart from MtaaLoop pages:

```typescript
const cartItem = {
  id: product.id,
  name: product.name,
  price: product.base_price,
  quantity: 1,
  image: "🍺",
  vendorId: "MtaaLoopLiquorStore",
  vendorName: "MtaaLoop Liquor Store",
  category: "Liquor Store",
  businessTypeId: businessType?.id,
  isMtaaLoopManaged: true,
  productServiceId: product.id, // Links to products_services
};
```

#### Key Features
- Uses `useCart()` hook from CartContext
- Fetches products from `products_services` table via `useProductsServices()` hook
- Navigates to `/checkout` on "Proceed to Checkout"
- Displays real-time cart totals

### Step 3: Checkout Flow Modifications

The Checkout.tsx needs to handle MtaaLoop orders:

```typescript
// Detect MtaaLoop items
const mtaaLoopItems = items.filter(item => item.isMtaaLoopManaged);

if (mtaaLoopItems.length > 0) {
  await handleMtaaLoopOrder(mtaaLoopItems);
}
```

#### MtaaLoop Order Creation
```typescript
const handleMtaaLoopOrder = async (mtaaLoopItems) => {
  const orderId = crypto.randomUUID();
  
  // Create order
  const { data: newOrder, error: orderError } = await supabase
    .from("orders")
    .insert([{
      id: orderId,
      customer_id: user.id,
      business_type_id: mtaaLoopItems[0].businessTypeId,
      is_mtaaloop_managed: true,
      total_amount: totalAmount,
      delivery_address: deliveryAddress,
      customer_notes: instructions,
      status: "pending",
    }])
    .select()
    .single();

  // Create order items
  const orderItems = mtaaLoopItems.map(item => ({
    order_id: orderId,
    product_service_id: item.productServiceId,
    product_name: item.name,
    quantity: item.quantity,
    price: item.price,
  }));

  await supabase.from("order_items").insert(orderItems);

  // Create MtaaLoop delivery
  await supabase.from("mtaaloop_deliveries").insert({
    order_id: orderId,
    business_type_id: mtaaLoopItems[0].businessTypeId,
    estate_id: estateId,
    status: "pending",
    delivery_address: deliveryAddress,
    delivery_fee: 200,
  });
};
```

### Step 4: Order Tracking

OrderTracking.tsx should detect MtaaLoop orders and show appropriate status:

```typescript
// Check if order is MtaaLoop-managed
if (orderData.is_mtaaloop_managed) {
  // Fetch mtaaloop_deliveries instead of deliveries
  const { data: delivery } = await supabase
    .from("mtaaloop_deliveries")
    .select("*")
    .eq("order_id", orderId)
    .single();
}
```

#### MtaaLoop Delivery Statuses
- `pending` - Order placed, awaiting rider assignment
- `assigned` - Rider assigned to pickup
- `picked_up` - Rider has picked up from business
- `in_transit` - On the way to customer
- `delivered` - Successfully delivered
- `cancelled` - Order cancelled

## Replication to Other MtaaLoop Pages

To add ordering to other MtaaLoop pages (Pharmacy, Hardware, etc.):

### 1. Update the Page Component

```typescript
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";

const MtaaLoopPharmacy = () => {
  const navigate = useNavigate();
  const { items: cartItems, addItem, updateQuantity, getTotal } = useCart();
  const businessTypeName = 'pharmacy'; // Change per business
  
  const handleAddToCart = (product) => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.base_price,
      quantity: 1,
      image: "💊", // Change icon per business
      vendorId: "MtaaLoopPharmacy",
      vendorName: "MtaaLoop Pharmacy",
      category: "Pharmacy",
      businessTypeId: businessType?.id,
      isMtaaLoopManaged: true,
      productServiceId: product.id,
    };
    
    addItem(cartItem);
    toast.success(`${product.name} added to cart`);
  };
  
  // Add checkout button
  <Button onClick={() => navigate('/checkout')}>
    Proceed to Checkout
  </Button>
};
```

### 2. Business-Specific Customizations

Each business type can have:
- Custom icons/emojis
- Specific delivery notes (e.g., age verification for liquor)
- Different delivery fees
- Business-specific categories

## Testing Checklist

- [ ] Products load from database
- [ ] Add to cart works
- [ ] Cart displays correct items and totals
- [ ] Checkout navigation works
- [ ] Order creation succeeds
- [ ] Order items are saved correctly
- [ ] MtaaLoop delivery record is created
- [ ] Order tracking shows correct status
- [ ] Real-time updates work
- [ ] Payment integration works

## Benefits

1. **Unified Experience**: Same cart and checkout for all items
2. **Scalable**: Easy to add new MtaaLoop businesses
3. **Flexible**: Different delivery flows for different business types
4. **Trackable**: Separate delivery tracking for MtaaLoop orders
5. **Analytics**: Built-in analytics view for business performance

## Next Steps

1. ✅ Database migration created
2. ✅ MtaaLoopLiquorStore integrated
3. ⏳ Update Checkout.tsx to handle MtaaLoop orders
4. ⏳ Update OrderTracking.tsx for MtaaLoop deliveries
5. ⏳ Test complete flow
6. ⏳ Replicate to other MtaaLoop pages:
   - MtaaLoopPharmacy
   - MtaaLoopHardware
   - MtaaLoopStationery
   - MtaaLoopElectronics
   - etc.

## Support

For questions or issues, refer to:
- `MTAALOOP_DATABASE_INTEGRATION.md` - Database schema details
- `MTAALOOP_BUSINESS_PAGES_GUIDE.md` - Business pages guide
- `MULTI_VENDOR_ORDER_IMPLEMENTATION.md` - Multi-vendor order handling
