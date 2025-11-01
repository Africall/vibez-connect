# Vendor Products & Dynamic Categories Implementation Guide

## Overview

This implementation provides a complete solution for managing vendor products with dynamic categories and subcategories in MtaaLoop. Each vendor can have their own unique category structure (e.g., a car wash's categories differ from a food vendor's categories).

## Architecture

### Database Structure

1. **vendor_profiles** - Stores vendor information
2. **products** - Stores all products with vendor_id reference
3. **vendor_categories** - Dynamic categories per vendor
4. **vendor_subcategories** - Dynamic subcategories per vendor

### Key Features

- ✅ Dynamic categories per vendor (each vendor defines their own)
- ✅ Optional subcategories under each category
- ✅ Product management with stock tracking
- ✅ Image support for products
- ✅ Popular and new product badges
- ✅ Low stock alerts
- ✅ Real-time updates

## Setup Instructions

### 1. Run Database Migration

```bash
# Apply the migration to create vendor_categories and vendor_subcategories tables
supabase db push

# Or if using Supabase CLI locally:
supabase migration up
```

### 2. Create Vendor Categories (First Time Setup)

Each vendor needs to set up their categories before adding products. Here's how:

```sql
-- Example: Food vendor categories
INSERT INTO vendor_categories (vendor_id, name, slug, display_order)
VALUES
  ('your-vendor-id', 'Main Dishes', 'main-dishes', 1),
  ('your-vendor-id', 'Sides', 'sides', 2),
  ('your-vendor-id', 'Beverages', 'beverages', 3);

-- Example: Car wash categories
INSERT INTO vendor_categories (vendor_id, name, slug, display_order)
VALUES
  ('car-wash-vendor-id', 'Exterior Services', 'exterior-services', 1),
  ('car-wash-vendor-id', 'Interior Services', 'interior-services', 2),
  ('car-wash-vendor-id', 'Detailing', 'detailing', 3);
```

### 3. Create Subcategories (Optional)

```sql
-- Get category_id first
SELECT id, name FROM vendor_categories WHERE vendor_id = 'your-vendor-id';

-- Add subcategories
INSERT INTO vendor_subcategories (vendor_id, category_id, name, slug, display_order)
VALUES
  ('your-vendor-id', 'main-dishes-category-id', 'Rice Dishes', 'rice-dishes', 1),
  ('your-vendor-id', 'main-dishes-category-id', 'Stews', 'stews', 2);
```

## Using the ProductFormDialog

### In Your Vendor Dashboard

```tsx
import ProductFormDialog from '@/components/vendor/product/ProductFormDialog';
import { useState } from 'react';

function VendorDashboard() {
  const [showDialog, setShowDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  return (
    <div>
      <button onClick={() => setShowDialog(true)}>
        Add Product
      </button>

      {showDialog && (
        <ProductFormDialog
          product={editingProduct}
          onClose={() => {
            setShowDialog(false);
            setEditingProduct(null);
          }}
          onSuccess={() => {
            setShowDialog(false);
            setEditingProduct(null);
            // Refresh your products list
          }}
        />
      )}
    </div>
  );
}
```

### Features of ProductFormDialog

- **Automatic vendor detection** - Fetches logged-in vendor's profile
- **Dynamic categories** - Loads vendor-specific categories from database
- **Dynamic subcategories** - Shows subcategories based on selected category
- **Stock management** - Track quantity and low stock thresholds
- **Image preview** - Preview product images before saving
- **Availability toggle** - Enable/disable products without deleting

## Displaying Products on Home Page

### Method 1: Using VendorProductGrid Component

```tsx
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { VendorProductGrid } from '@/components/VendorProductGrid';

function Home() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVendorsWithProducts() {
      try {
        // Fetch vendors
        const { data: vendorsData } = await supabase
          .from('vendor_profiles')
          .select('*')
          .eq('is_approved', true)
          .eq('is_active', true)
          .eq('is_open', true);

        // Fetch products for each vendor
        const vendorsWithProducts = await Promise.all(
          vendorsData.map(async (vendor) => {
            const { data: products } = await supabase
              .from('products')
              .select('*')
              .eq('vendor_id', vendor.id)
              .eq('is_available', true)
              .order('is_popular', { ascending: false })
              .order('created_at', { ascending: false })
              .limit(6);

            return {
              ...vendor,
              products: products || [],
            };
          })
        );

        setVendors(vendorsWithProducts.filter(v => v.products.length > 0));
      } catch (error) {
        console.error('Error loading vendors:', error);
      } finally {
        setLoading(false);
      }
    }

    loadVendorsWithProducts();
  }, []);

  return (
    <div>
      <h1>Featured Vendors & Products</h1>
      <VendorProductGrid vendors={vendors} loading={loading} />
    </div>
  );
}
```

### Method 2: Using Custom Hooks

```tsx
import { useVendorProducts } from '@/hooks/useVendorProducts';

function CategoryPage() {
  const { products, loading, refetch } = useVendorProducts();

  return (
    <div>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))
      )}
    </div>
  );
}
```

## API Usage Examples

### Fetch Products by Vendor

```typescript
const { data: products } = await supabase
  .from('products')
  .select('*')
  .eq('vendor_id', vendorId)
  .eq('is_available', true);
```

### Fetch Products by Category

```typescript
const { data: products } = await supabase
  .from('products')
  .select('*')
  .eq('category', 'Main Dishes')
  .eq('is_available', true);
```

### Fetch Popular Products

```typescript
const { data: products } = await supabase
  .from('products')
  .select('*')
  .eq('is_popular', true)
  .eq('is_available', true)
  .order('orders_this_week', { ascending: false })
  .limit(10);
```

### Fetch Products with Low Stock

```typescript
const { data: products } = await supabase
  .from('products')
  .select('*')
  .eq('vendor_id', vendorId)
  .lte('stock_quantity', supabase.raw('low_stock_threshold'));
```

## Best Practices

### 1. Category Management

- Set up categories BEFORE adding products
- Use clear, descriptive category names
- Keep category structure simple (max 2 levels: category → subcategory)
- Use display_order to control category sequence

### 2. Product Management

- Always provide good product descriptions
- Use high-quality images (recommended: 800x800px)
- Set realistic stock quantities
- Configure low_stock_threshold appropriately (typically 5-10 units)
- Mark seasonal or trending items as "is_popular"
- Mark recently added items as "is_new"

### 3. Performance

- Use pagination for large product lists
- Cache vendor categories (they don't change often)
- Optimize images before uploading
- Use indexes on frequently queried fields

### 4. Security

- RLS (Row Level Security) is enabled on all tables
- Vendors can only manage their own products/categories
- Public users can only view active products

## Troubleshooting

### Products Not Showing in ProductFormDialog

**Issue**: Category dropdown is empty

**Solution**:
1. Verify vendor has created categories in `vendor_categories` table
2. Check that categories have `is_active = true`
3. Ensure vendor profile is approved (`is_approved = true`)

### Categories Not Loading

**Issue**: `useVendorCategories` hook returns empty array

**Solution**:
```sql
-- Check if categories exist
SELECT * FROM vendor_categories WHERE vendor_id = 'your-vendor-id';

-- Check if they're active
SELECT * FROM vendor_categories WHERE vendor_id = 'your-vendor-id' AND is_active = true;
```

### Products Not Displaying on Home Page

**Issue**: No products visible

**Checklist**:
- [ ] Products have `is_available = true`
- [ ] Products have positive `stock_quantity`
- [ ] Vendor profile has `is_active = true` and `is_approved = true`
- [ ] Products are assigned to valid categories

## Migration from Mock Data

If you want to migrate from `vendors.ts` mock data to database:

```typescript
// migration-script.ts
import { vendors } from './src/data/vendors';
import { supabase } from './src/integrations/supabase/client';

async function migrateVendorData() {
  for (const vendor of vendors) {
    // 1. Create/update vendor profile
    const { data: vendorProfile } = await supabase
      .from('vendor_profiles')
      .upsert({
        business_name: vendor.name,
        slug: vendor.slug,
        tagline: vendor.tagline,
        rating: vendor.rating,
        // ... other fields
      })
      .select()
      .single();

    // 2. Create categories if vendorCategories exist
    if (vendor.vendorCategories) {
      for (const cat of vendor.vendorCategories) {
        const { data: category } = await supabase
          .from('vendor_categories')
          .insert({
            vendor_id: vendorProfile.id,
            name: cat.name,
            slug: cat.slug,
            display_order: cat.productCount,
          })
          .select()
          .single();

        // 3. Create subcategories
        if (cat.subcategories) {
          for (const sub of cat.subcategories) {
            await supabase
              .from('vendor_subcategories')
              .insert({
                vendor_id: vendorProfile.id,
                category_id: category.id,
                name: sub.name,
                slug: sub.slug,
              });
          }
        }
      }
    }

    // 4. Migrate products/menu items
    for (const item of vendor.menu) {
      await supabase
        .from('products')
        .insert({
          vendor_id: vendorProfile.id,
          name: item.name,
          description: item.description,
          price: item.price,
          category: item.category,
          image_url: item.image,
          is_popular: item.isPopular,
          is_new: item.isNew,
          orders_this_week: item.ordersThisWeek,
        });
    }
  }
}
```

## Next Steps

1. **Create Category Management UI** - Build a vendor dashboard page to manage categories
2. **Add Category Icons** - Support custom icons for categories
3. **Product Analytics** - Track views, orders, and revenue per product
4. **Bulk Import** - CSV import for products
5. **Product Variants** - Support size/color variations
6. **Product Reviews** - Customer ratings and reviews

## Support

For questions or issues, refer to:
- Database schema: `supabase/migrations/20250101120000_vendor_categories_schema.sql`
- Type definitions: `src/types/database.ts`
- Hooks: `src/hooks/useVendorCategories.ts`, `src/hooks/useVendorProducts.ts`
