# MtaaLoop Management Database Schema

## Overview
This document outlines the database tables required for the management side of MtaaLoop businesses. It focuses on unifying products and services while maintaining uniqueness for different business types, and includes comprehensive management features.

## Core Business Tables

### 1. `business_types`
```sql
CREATE TABLE business_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE, -- 'mart', 'salon', 'plumber', 'restaurant', etc.
  display_name TEXT NOT NULL, -- 'Grocery Store', 'Beauty Salon', 'Plumbing Services', etc.
  business_model TEXT NOT NULL DEFAULT 'product', -- 'product', 'service', 'hybrid'
  icon TEXT, -- Icon identifier for UI
  description TEXT,
  requires_booking BOOLEAN DEFAULT false, -- Whether services need appointments
  supports_delivery BOOLEAN DEFAULT true, -- Whether delivery is supported
  supports_inventory BOOLEAN DEFAULT true, -- Whether inventory tracking is needed
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. `vendors`
```sql
CREATE TABLE vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  business_type_id UUID REFERENCES business_types(id),
  description TEXT,
  location TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  operating_hours JSONB, -- {'monday': {'open': '09:00', 'close': '18:00'}, ...}
  delivery_zones JSONB, -- [{'zone': 'CBD', 'fee': 150}, ...]
  delivery_radius_km INTEGER DEFAULT 5,
  minimum_order_amount DECIMAL(10,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  rating DECIMAL(3,2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. `vendor_staff`
```sql
CREATE TABLE vendor_staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'staff', -- 'owner', 'manager', 'staff'
  permissions JSONB DEFAULT '[]', -- ['manage_products', 'manage_orders', 'view_analytics', ...]
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(vendor_id, user_id)
);
```

## Products & Services Tables

### 4. `product_categories`
```sql
CREATE TABLE product_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_type_id UUID REFERENCES business_types(id),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(business_type_id, name)
);
```

### 5. `products_services`
```sql
CREATE TABLE products_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  category_id UUID REFERENCES product_categories(id),
  name TEXT NOT NULL,
  description TEXT,
  item_type TEXT NOT NULL DEFAULT 'product', -- 'product', 'service', 'package'

  -- Pricing
  base_price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2), -- NULL if no sale
  unit TEXT DEFAULT 'unit', -- 'kg', 'liter', 'piece', 'hour', 'session', etc.

  -- Inventory (for products)
  stock_quantity INTEGER,
  low_stock_threshold INTEGER DEFAULT 10,
  track_inventory BOOLEAN DEFAULT true,

  -- Service-specific fields
  duration_minutes INTEGER, -- For services
  requires_booking BOOLEAN DEFAULT false,
  max_capacity INTEGER, -- For services with limited slots
  preparation_time_minutes INTEGER DEFAULT 0,

  -- Media
  images JSONB DEFAULT '[]', -- Array of image URLs
  video_url TEXT,

  -- Status & Visibility
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  availability_status TEXT DEFAULT 'available', -- 'available', 'out_of_stock', 'discontinued'

  -- Analytics
  total_orders INTEGER DEFAULT 0,
  total_revenue DECIMAL(10,2) DEFAULT 0,
  average_rating DECIMAL(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Constraints
  CHECK (item_type IN ('product', 'service', 'package')),
  CHECK (availability_status IN ('available', 'out_of_stock', 'discontinued'))
);
```

### 6. `product_attributes`
```sql
CREATE TABLE product_attributes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_service_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  attribute_name TEXT NOT NULL, -- 'brand', 'size', 'color', 'alcohol_content', 'ingredients', etc.
  attribute_value TEXT NOT NULL,
  attribute_type TEXT DEFAULT 'text', -- 'text', 'number', 'boolean', 'json'
  is_filterable BOOLEAN DEFAULT false, -- Whether this attribute can be used for filtering
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(product_service_id, attribute_name)
);
```

### 7. `product_variants`
```sql
CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_service_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- 'Small', 'Medium', 'Large', 'Red', 'Blue', etc.
  variant_type TEXT NOT NULL, -- 'size', 'color', 'flavor', etc.
  price_modifier DECIMAL(10,2) DEFAULT 0, -- Additional cost for this variant
  stock_quantity INTEGER,
  sku TEXT, -- Stock Keeping Unit
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 8. `product_packages`
```sql
CREATE TABLE product_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  item_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  is_required BOOLEAN DEFAULT true, -- Whether this item is required in the package
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CHECK (package_id != item_id) -- Prevent self-reference
);
```

## Order Management Tables

### 9. `orders`
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL, -- Auto-generated: ORD-20250115-001
  user_id UUID REFERENCES auth.users(id),
  vendor_id UUID REFERENCES vendors(id),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,

  -- Order details
  order_type TEXT DEFAULT 'delivery', -- 'delivery', 'pickup', 'in_store'
  status TEXT DEFAULT 'pending', -- 'pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'
  payment_status TEXT DEFAULT 'pending', -- 'pending', 'paid', 'failed', 'refunded'

  -- Pricing
  subtotal DECIMAL(10,2) NOT NULL,
  delivery_fee DECIMAL(10,2) DEFAULT 0,
  service_fee DECIMAL(10,2) DEFAULT 0,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  discount_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,

  -- Delivery/Pickup details
  delivery_address JSONB,
  delivery_instructions TEXT,
  estimated_delivery_time TIMESTAMP WITH TIME ZONE,
  actual_delivery_time TIMESTAMP WITH TIME ZONE,

  -- Service booking (for service-based businesses)
  booking_date TIMESTAMP WITH TIME ZONE,
  booking_duration_minutes INTEGER,

  -- Metadata
  source TEXT DEFAULT 'app', -- 'app', 'website', 'phone', 'walk_in'
  notes TEXT,
  cancelled_reason TEXT,
  cancelled_by UUID REFERENCES auth.users(id),

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Constraints
  CHECK (order_type IN ('delivery', 'pickup', 'in_store')),
  CHECK (status IN ('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled')),
  CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded'))
);
```

### 10. `order_items`
```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_service_id UUID REFERENCES products_services(id),
  variant_id UUID REFERENCES product_variants(id), -- NULL if no variant selected

  -- Item details
  item_name TEXT NOT NULL, -- Snapshot of name at order time
  item_type TEXT NOT NULL, -- 'product', 'service', 'package'
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,

  -- Customizations
  special_instructions TEXT,
  selected_attributes JSONB, -- {'size': 'Large', 'color': 'Red'}

  -- Service-specific
  booking_date TIMESTAMP WITH TIME ZONE, -- For services
  staff_assigned UUID REFERENCES vendor_staff(id), -- Staff member assigned

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 11. `order_status_history`
```sql
CREATE TABLE order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES auth.users(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Financial Management Tables

### 12. `financial_transactions`
```sql
CREATE TABLE financial_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  order_id UUID REFERENCES orders(id), -- NULL for non-order transactions

  transaction_type TEXT NOT NULL, -- 'sale', 'refund', 'payout', 'fee', 'adjustment'
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'KES',

  -- Payment details
  payment_method TEXT, -- 'mpesa', 'card', 'cash', 'bank_transfer'
  payment_reference TEXT, -- Transaction ID from payment provider
  payment_status TEXT DEFAULT 'completed', -- 'pending', 'completed', 'failed', 'cancelled'

  -- Payout details
  payout_id UUID, -- Reference to payout batch
  payout_date TIMESTAMP WITH TIME ZONE,

  description TEXT,
  metadata JSONB, -- Additional transaction data

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CHECK (transaction_type IN ('sale', 'refund', 'payout', 'fee', 'adjustment')),
  CHECK (payment_status IN ('pending', 'completed', 'failed', 'cancelled'))
);
```

### 13. `vendor_payouts`
```sql
CREATE TABLE vendor_payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  payout_reference TEXT UNIQUE NOT NULL,

  period_start TIMESTAMP WITH TIME ZONE NOT NULL,
  period_end TIMESTAMP WITH TIME ZONE NOT NULL,

  total_sales DECIMAL(10,2) NOT NULL,
  total_fees DECIMAL(10,2) NOT NULL,
  total_refunds DECIMAL(10,2) NOT NULL,
  net_amount DECIMAL(10,2) NOT NULL,

  payout_method TEXT NOT NULL, -- 'mpesa', 'bank_transfer'
  payout_details JSONB, -- Account details for payout
  payout_date TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Customer Management Tables

### 14. `customers`
```sql
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id), -- NULL for guest customers
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,

  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  preferred_language TEXT DEFAULT 'en',

  -- Customer analytics
  total_orders INTEGER DEFAULT 0,
  total_spent DECIMAL(10,2) DEFAULT 0,
  average_order_value DECIMAL(10,2) DEFAULT 0,
  last_order_date TIMESTAMP WITH TIME ZONE,

  -- Preferences
  favorite_categories JSONB DEFAULT '[]',
  dietary_restrictions JSONB DEFAULT '[]',
  allergies JSONB DEFAULT '[]',

  -- Status
  is_active BOOLEAN DEFAULT true,
  is_vip BOOLEAN DEFAULT false,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  UNIQUE(vendor_id, phone),
  UNIQUE(vendor_id, email)
);
```

### 15. `customer_addresses`
```sql
CREATE TABLE customer_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,

  address_type TEXT DEFAULT 'home', -- 'home', 'work', 'other'
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT,
  postal_code TEXT,
  country TEXT DEFAULT 'Kenya',

  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),

  is_default BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Analytics & Reporting Tables

### 16. `vendor_analytics`
```sql
CREATE TABLE vendor_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  date DATE NOT NULL,

  -- Sales metrics
  total_orders INTEGER DEFAULT 0,
  total_revenue DECIMAL(10,2) DEFAULT 0,
  average_order_value DECIMAL(10,2) DEFAULT 0,

  -- Product performance
  top_products JSONB DEFAULT '[]', -- [{'product_id': '...', 'orders': 10, 'revenue': 1500}]

  -- Customer metrics
  new_customers INTEGER DEFAULT 0,
  returning_customers INTEGER DEFAULT 0,

  -- Operational metrics
  average_delivery_time_minutes INTEGER,
  order_completion_rate DECIMAL(5,2), -- Percentage

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(vendor_id, date)
);
```

### 17. `product_analytics`
```sql
CREATE TABLE product_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_service_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  date DATE NOT NULL,

  views INTEGER DEFAULT 0,
  orders INTEGER DEFAULT 0,
  revenue DECIMAL(10,2) DEFAULT 0,
  conversion_rate DECIMAL(5,2), -- orders/views * 100

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(product_service_id, date)
);
```

## Inventory Management Tables

### 18. `inventory_transactions`
```sql
CREATE TABLE inventory_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_service_id UUID REFERENCES products_services(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES product_variants(id), -- NULL if no variant

  transaction_type TEXT NOT NULL, -- 'stock_in', 'stock_out', 'adjustment', 'return'
  quantity INTEGER NOT NULL, -- Positive for stock_in, negative for stock_out
  previous_stock INTEGER NOT NULL,
  new_stock INTEGER NOT NULL,

  reference_type TEXT, -- 'order', 'purchase', 'adjustment', 'return'
  reference_id UUID, -- Order ID, purchase ID, etc.

  reason TEXT, -- 'sale', 'restock', 'damage', 'expiry', etc.
  notes TEXT,

  performed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CHECK (transaction_type IN ('stock_in', 'stock_out', 'adjustment', 'return'))
);
```

### 19. `purchase_orders`
```sql
CREATE TABLE purchase_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,

  supplier_name TEXT NOT NULL,
  supplier_contact TEXT,
  order_number TEXT UNIQUE,

  status TEXT DEFAULT 'draft', -- 'draft', 'ordered', 'received', 'cancelled'
  total_amount DECIMAL(10,2) DEFAULT 0,

  expected_delivery_date DATE,
  actual_delivery_date DATE,

  notes TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 20. `purchase_order_items`
```sql
CREATE TABLE purchase_order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_order_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
  product_service_id UUID REFERENCES products_services(id),

  quantity_ordered INTEGER NOT NULL,
  quantity_received INTEGER DEFAULT 0,
  unit_cost DECIMAL(10,2) NOT NULL,
  total_cost DECIMAL(10,2) NOT NULL,

  received_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Indexes for Performance

```sql
-- Core business indexes
CREATE INDEX idx_vendors_business_type ON vendors(business_type_id);
CREATE INDEX idx_vendors_user ON vendors(user_id);
CREATE INDEX idx_products_services_vendor ON products_services(vendor_id);
CREATE INDEX idx_products_services_category ON products_services(category_id);
CREATE INDEX idx_orders_vendor ON orders(vendor_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_customers_vendor ON customers(vendor_id);

-- Performance indexes
CREATE INDEX idx_products_services_active ON products_services(is_active) WHERE is_active = true;
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_vendor_analytics_date ON vendor_analytics(date);
CREATE INDEX idx_inventory_transactions_product ON inventory_transactions(product_service_id);

-- Full-text search indexes
CREATE INDEX idx_products_services_search ON products_services USING gin(to_tsvector('english', name || ' ' || description));
CREATE INDEX idx_vendors_search ON vendors USING gin(to_tsvector('english', business_name || ' ' || description));
```

## Business Type Specific Configurations

### Product-Based Businesses (Mart, Pharmacy, Hardware, etc.)
- `track_inventory = true`
- `requires_booking = false`
- `supports_delivery = true`

### Service-Based Businesses (Salon, Plumber, Electrician, etc.)
- `track_inventory = false` (or minimal)
- `requires_booking = true`
- `supports_delivery = false` (services performed on-site)

### Hybrid Businesses (Restaurant, Bakery, etc.)
- `track_inventory = true` (for ingredients)
- `requires_booking = false` (but can support reservations)
- `supports_delivery = true`

## Data Validation Rules

1. **Stock Management**: Products cannot be ordered if `stock_quantity < quantity` and `track_inventory = true`
2. **Service Booking**: Services with `requires_booking = true` must have `booking_date` set in orders
3. **Business Hours**: Orders cannot be placed outside vendor operating hours
4. **Delivery Zones**: Delivery orders must be within vendor's delivery radius
5. **Minimum Orders**: Order subtotal must meet vendor's minimum order amount

## Migration Strategy

1. Create all tables in order
2. Insert business types and categories
3. Migrate existing vendor data
4. Migrate existing product/service data
5. Migrate existing order data
6. Update application code to use new schema
7. Add data validation triggers
8. Create initial analytics data

This schema provides a unified yet flexible foundation for managing all MtaaLoop business types while maintaining the unique requirements of each business model.
