# MtaaLoop Businesses Database Integration Guide

## Overview
This guide explains how to connect the MtaaLoop business pages (Liquor Store, Pharmacy, Restaurant, etc.) to a Supabase database instead of using mock data, with minimal table requirements.

## Database Schema (Minimal Tables)

### Core Tables

#### 1. `vendors`
```sql
CREATE TABLE vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'liquor_store', 'pharmacy', 'restaurant', 'salon', etc.
  business_model TEXT NOT NULL DEFAULT 'product', -- 'product' or 'service'
  description TEXT,
  location TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  operating_hours JSONB, -- Store hours as JSON
  delivery_zones JSONB, -- Delivery zones and fees as JSON (null for in-person services)
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 2. `products_services`
```sql
CREATE TABLE products_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category TEXT NOT NULL,
  item_type TEXT NOT NULL DEFAULT 'product', -- 'product' or 'service'
  stock INTEGER DEFAULT NULL, -- NULL for services, quantity for products
  duration_minutes INTEGER DEFAULT NULL, -- For services (e.g., 60 for 1-hour service)
  image_url TEXT,
  rating DECIMAL(3,2) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  requires_booking BOOLEAN DEFAULT false, -- For services that need appointment
  max_capacity INTEGER DEFAULT NULL, -- For services with limited slots
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 3. `item_attributes`
```sql
CREATE TABLE item_attributes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  attribute_name TEXT NOT NULL, -- 'brand', 'size', 'alcohol_content', 'duration', etc.
  attribute_value TEXT NOT NULL,
  UNIQUE(item_id, attribute_name)
);
```

#### 4. `categories`
```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- Business type this category belongs to
  icon TEXT, -- Icon identifier
  sort_order INTEGER DEFAULT 0,
  UNIQUE(name, type)
);
```

#### 5. `orders`
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  vendor_id UUID REFERENCES vendors(id),
  status TEXT DEFAULT 'pending', -- 'pending', 'confirmed', 'preparing', 'delivered', 'cancelled'
  total_amount DECIMAL(10,2) NOT NULL,
  delivery_fee DECIMAL(10,2) DEFAULT 0,
  delivery_address JSONB,
  special_instructions TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 6. `order_items`
```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  item_id UUID REFERENCES products_services(id),
  item_type TEXT NOT NULL DEFAULT 'product', -- 'product' or 'service'
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  booking_date TIMESTAMP WITH TIME ZONE DEFAULT NULL, -- For services requiring booking
  special_requests TEXT -- For service customizations
);
```

## Integration Steps

### 1. Create Database Tables
Run the SQL above in your Supabase SQL editor to create the tables.

### 2. Seed Initial Data
```sql
-- Insert sample vendors
INSERT INTO vendors (name, type, description, location) VALUES
('MtaaLoop Liquor Store', 'liquor_store', 'Premium beverages delivery', 'Nairobi CBD'),
('MtaaLoop Pharmacy', 'pharmacy', '24/7 medication delivery', 'Nairobi CBD'),
('MtaaLoop Restaurant', 'restaurant', 'Fresh local cuisine', 'Nairobi CBD');

-- Insert categories
INSERT INTO categories (name, type, icon) VALUES
('Beer', 'liquor_store', 'beer'),
('Wine', 'liquor_store', 'wine'),
('Spirits', 'liquor_store', 'martini'),
('Medicines', 'pharmacy', 'pill'),
('Supplements', 'pharmacy', 'capsule'),
('Main Course', 'restaurant', 'utensils'),
('Beverages', 'restaurant', 'coffee');
```

### 3. Create Supabase Client Hook
Create `src/hooks/useSupabaseData.ts`:

```typescript
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';

export const useItemsByVendorType = (vendorType: string) => {
  return useQuery({
    queryKey: ['items', vendorType],
    queryFn: async () => {
      // Get vendor
      const { data: vendor } = await supabase
        .from('vendors')
        .select('id, business_model')
        .eq('type', vendorType)
        .single();

      if (!vendor) return [];

      // Get products/services with attributes
      const { data: items } = await supabase
        .from('products_services')
        .select(`
          *,
          item_attributes (
            attribute_name,
            attribute_value
          )
        `)
        .eq('vendor_id', vendor.id)
        .eq('is_available', true);

      // Transform data to match mock structure
      return items?.map(item => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        itemType: item.item_type, // 'product' or 'service'
        stock: item.stock, // null for services
        duration: item.duration_minutes, // for services
        requiresBooking: item.requires_booking,
        maxCapacity: item.max_capacity,
        image: item.image_url || (item.item_type === 'service' ? '🛍️' : '📦'),
        rating: item.rating,
        reviews: item.reviews_count,
        // Extract attributes
        brand: item.item_attributes?.find(attr => attr.attribute_name === 'brand')?.attribute_value,
        size: item.item_attributes?.find(attr => attr.attribute_name === 'size')?.attribute_value,
        alcoholContent: item.item_attributes?.find(attr => attr.attribute_name === 'alcohol_content')?.attribute_value,
      })) || [];
    }
  });
};

export const useCategoriesByType = (vendorType: string) => {
  return useQuery({
    queryKey: ['categories', vendorType],
    queryFn: async () => {
      const { data } = await supabase
        .from('categories')
        .select('*')
        .eq('type', vendorType)
        .order('sort_order');
      return data || [];
    }
  });
};
```

### 4. Update Business Pages
Replace mock data in each MtaaLoop page. Example for `MtaaLoopLiquorStore.tsx`:

```typescript
// Replace imports
import { useItemsByVendorType, useCategoriesByType } from '@/hooks/useSupabaseData';

// Replace mock data usage
const MtaaLoopLiquorStore = () => {
  const { data: items = [], isLoading } = useItemsByVendorType('liquor_store');
  const { data: categories = [] } = useCategoriesByType('liquor_store');

  // Filter products vs services if needed
  const products = items.filter(item => item.itemType === 'product');
  const services = items.filter(item => item.itemType === 'service');

  // Rest of component remains the same
  // Just replace mockProducts with products
  // And categories array with dynamic categories
};
```

### 5. Add Loading States
```typescript
if (isLoading) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
        <p>Loading products...</p>
      </div>
    </div>
  );
}
```

### 6. Cart Integration
Create cart context that syncs with database:

```typescript
// In cart context, add order creation
const createOrder = async (cartItems: CartItem[], deliveryAddress: any) => {
  const { data: order } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      vendor_id: cartItems[0].vendor_id, // Assuming single vendor per order
      total_amount: getTotalPrice(),
      delivery_address: deliveryAddress
    })
    .select()
    .single();

  const orderItems = cartItems.map(item => ({
    order_id: order.id,
    item_id: item.id,
    item_type: item.itemType, // 'product' or 'service'
    quantity: item.quantity,
    unit_price: item.price,
    total_price: item.price * item.quantity,
    booking_date: item.bookingDate || null, // For services
    special_requests: item.specialRequests || null
  }));

  await supabase.from('order_items').insert(orderItems);
};
```

## Benefits of This Minimal Schema

1. **Unified Items Table**: Single `products_services` table handles both products and services for all business types
2. **Flexible Attributes**: `item_attributes` table handles varying properties (brand, size, alcohol content, duration, etc.)
3. **Unified Categories**: Categories table supports all business types with proper relationships
4. **Service Support**: Built-in support for service bookings, duration, capacity limits
5. **Scalable**: Easy to add new business types, products, or services without schema changes
6. **Normalized**: Proper relationships between entities with referential integrity

## Business Type Mapping

| Page Component | Vendor Type |
|----------------|-------------|
| MtaaLoopLiquorStore | liquor_store |
| MtaaLoopPharmacy | pharmacy |
| MtaaLoopRestaurant | restaurant |
| MtaaLoopButchery | butchery |
| MtaaLoopHardware | hardware |
| MtaaLoopSalon | salon |
| MtaaLoopGym | gym |
| MtaaLoopCarWash | car_wash |
| MtaaLoopElectronics | electronics |
| MtaaLoopStationery | stationery |
| MtaaLoopGasStation | gas_station |
| MtaaLoopPetStore | pet_store |
| MtaaLoopBakery | bakery |
| MtaaLoopGreengrocery | greengrocery |
| MtaaLoopTailor | tailor |
| MtaaLoopDryCleaner | dry_cleaner |
| MtaaLoopCybercafe | cybercafe |
| MtaaLoopMobileMoney | mobile_money |
| MtaaLoopWaterStation | water_station |
| MtaaLoopBarbershop | barbershop |
| MtaaLoopSpa | spa |
| MtaaLoopDentalClinic | dental_clinic |
| MtaaLoopOpticalShop | optical_shop |
| MtaaLoopBabyShop | baby_shop |
| MtaaLoopBoutique | boutique |
| MtaaLoopFurnitureStore | furniture_store |
| MtaaLoopPlumber | plumber |
| MtaaLoopElectrician | electrician |
| MtaaLoopMechanic | mechanic |
| MtaaLoopTutor | tutor |
| MtaaLoopDaycare | daycare |
| MtaaLoopCaterer | caterer |
| MtaaLoopFlorist | florist |
| MtaaLoopCourier | courier |
| MtaaLoopLocksmith | locksmith |
| MtaaLoopPestControl | pest_control |
| MtaaLoopCleaningService | cleaning_service |
| MtaaLoopEventPlanner | event_planner |

## Next Steps

1. Implement the database schema
2. Create the Supabase hooks
3. Update each MtaaLoop page to use database data
4. Add proper error handling and loading states
5. Implement cart persistence and order management
6. Add real-time inventory updates
7. Implement vendor management interfaces
