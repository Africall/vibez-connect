# MtaaLoop Product Management Guide

## Overview
This guide explains how to add and display products from your database in the MtaaLoop Connect application. The system supports dynamic vendor categories and subcategories, allowing different vendors to have unique product structures.

---

## Database Structure

### Tables Overview

#### 1. **vendor_profiles**
Stores vendor business information:
- `id` (UUID) - Primary key
- `business_name`, `business_type`, `business_description`
- `logo_url`, `cover_image_url`, `banner_url`
- `slug` - For URL routing
- `rating`, `review_count`, `total_orders`
- `delivery_time`, `delivery_fee`
- `is_approved`, `is_active`, `is_open`

#### 2. **products**
Stores individual products:
- `id` (UUID) - Primary key
- `vendor_id` (UUID) - Foreign key to vendor_profiles
- `name`, `description`
- `category`, `subcategory` - Dynamic based on vendor
- `price`, `stock_quantity`, `low_stock_threshold`
- `image_url`
- `is_available`, `is_popular`, `is_new`
- `customizations` (JSONB) - For product options

#### 3. **vendor_categories**
Dynamic categories per vendor:
- `id` (UUID)
- `vendor_id` (UUID)
- `name`, `slug`
- `display_order` - For sorting
- `is_active`

#### 4. **vendor_subcategories**
Subcategories under each category:
- `id` (UUID)
- `vendor_id` (UUID)
- `category_id` (UUID) - Links to vendor_categories
- `name`, `slug`
- `display_order`
- `is_active`

---

## How It Works

### 1. Adding Products (`ProductFormDialog.tsx`)

**Location**: `src/components/vendor/product/ProductFormDialog.tsx`

**Features**:
- ✅ Automatically loads the logged-in vendor's profile
- ✅ Fetches dynamic categories/subcategories from database
- ✅ Validates vendor approval before saving
- ✅ Supports both creating new and editing existing products
- ✅ Image URL preview
- ✅ Stock management with low stock alerts
- ✅ Product availability toggle

**How to Use**:
```tsx
import ProductFormDialog from '@/components/vendor/product/ProductFormDialog';

// In your component
<ProductFormDialog
  product={selectedProduct} // null for new, Product object for edit
  onClose={() => setDialogOpen(false)}
  onSuccess={() => {
    // Refresh product list
    fetchProducts();
  }}
/>
```

**Form Fields**:
- **Product Name*** (required)
- **Category*** (required) - Populated from `vendor_categories` table
- **Subcategory** (optional) - Shown only if category has subcategories
- **Description** (optional)
- **Price*** (required) - In KES
- **Stock Quantity*** (required)
- **Low Stock Alert*** (required) - When to show low stock warning
- **Image URL** (optional) - Direct image link
- **Available** - Toggle to enable/disable product

### 2. Vendor Categories Hook (`useVendorCategories.ts`)

**Location**: `src/hooks/useVendorCategories.ts`

**Purpose**: Fetches categories and subcategories for a specific vendor

**Usage**:
```tsx
const { categories, subcategories, loading, error, refetch } = useVendorCategories(vendorId);
```

**Returns**:
- `categories` - Array of VendorCategory objects
- `subcategories` - Array of VendorSubcategory objects
- `loading` - Boolean loading state
- `error` - Error message if any
- `refetch` - Function to reload data

### 3. Displaying Products on Home Page (`Home.tsx`)

**Location**: `src/pages/Home.tsx`

**Features**:
- ✅ Shows top 6 vendors sorted by rating
- ✅ Filters by user's selected estate/apartment
- ✅ Displays vendor cards with:
  - Cover image or logo
  - Open/Closed status badge
  - Rating with review count
  - Delivery time and fee
  - Business type
  - "Popular" indicator for high-performing vendors
- ✅ Loading skeletons during data fetch
- ✅ Click to navigate to vendor detail page

**Vendor Card Layout**:
```
┌─────────────────────────────┐
│  [Cover Image/Logo]         │
│  🟢 Open Now                │
│  [Logo Overlay if both]     │
├─────────────────────────────┤
│  Vendor Name                │
│  Tagline                    │
│  ⭐ 4.5 (123) • ⏰ 15-20min │
│  [Business Type] KSh 50     │
│  📈 Popular in your building│
└─────────────────────────────┘
```

### 4. Vendor Product Display (`VendorHome.tsx`)

**Location**: `src/pages/vendor/VendorHome.tsx`

**Features**:
- ✅ Hero banner with vendor branding
- ✅ Vendor info card with rating, delivery info
- ✅ Tabbed category navigation
- ✅ Product cards with:
  - Product image or emoji fallback
  - Name and description
  - Price
  - Popular/New badges
  - Add to cart button
- ✅ Handles both database vendors and mock data vendors

**Category Tabs**:
- "All" - Shows all products
- "Popular" - Products marked as `is_popular`
- "New Items" - Products marked as `is_new`
- Dynamic categories from database

---

## Step-by-Step: Adding Your First Product

### Prerequisites
1. Have an approved vendor account in `vendor_profiles` table
2. Set up categories in `vendor_categories` table
3. (Optional) Set up subcategories in `vendor_subcategories` table

### Example: Adding Categories for a Restaurant

```sql
-- Add main categories
INSERT INTO vendor_categories (vendor_id, name, slug, display_order, is_active)
VALUES 
  ('your-vendor-id', 'Main Dishes', 'main-dishes', 1, true),
  ('your-vendor-id', 'Beverages', 'beverages', 2, true),
  ('your-vendor-id', 'Desserts', 'desserts', 3, true);

-- Add subcategories for Main Dishes
INSERT INTO vendor_subcategories (vendor_id, category_id, name, slug, display_order, is_active)
VALUES 
  ('your-vendor-id', 'main-dishes-category-id', 'Rice Dishes', 'rice-dishes', 1, true),
  ('your-vendor-id', 'main-dishes-category-id', 'Pasta', 'pasta', 2, true);
```

### Adding a Product via UI
1. Navigate to your vendor dashboard
2. Click "Add Product" button
3. Fill in the form:
   - **Name**: "Chicken Biryani"
   - **Category**: Select "Main Dishes"
   - **Subcategory**: Select "Rice Dishes"
   - **Description**: "Aromatic basmati rice with tender chicken pieces..."
   - **Price**: 450
   - **Stock**: 50
   - **Low Stock Alert**: 5
   - **Image URL**: `https://example.com/biryani.jpg`
   - **Available**: ✓ (checked)
4. Click "Create Product"

### Result
The product will appear:
- On your vendor page under "Rice Dishes" tab
- In "All" tab
- In search results
- On home page if your vendor is featured

---

## Advanced Features

### 1. Product Customizations (JSONB)
Store product options as JSON:

```json
{
  "sizes": ["Small", "Medium", "Large"],
  "extras": ["Extra Cheese", "Extra Sauce"],
  "spice_levels": ["Mild", "Medium", "Hot"]
}
```

### 2. Popular & New Products
Mark products for special display:
```sql
UPDATE products 
SET is_popular = true, is_new = true
WHERE id = 'product-id';
```

### 3. Stock Management
Products with `stock_quantity <= low_stock_threshold` can show low stock warnings.

### 4. Product Availability
Toggle `is_available` to temporarily disable products without deleting them.

---

## Common Scenarios

### Scenario 1: Car Wash Services
**Categories**: Exterior, Interior, Packages, Add-ons
**Products**: 
- Basic Wash (Exterior)
- Interior Vacuuming (Interior)
- Full Detail Package (Packages)
- Tire Shine (Add-ons)

### Scenario 2: Traditional Food Mama
**Categories**: Staples, Proteins, Vegetables, Beverages
**Products**:
- Ugali (Staples)
- Fish Fry (Proteins)
- Sukuma Wiki (Vegetables)
- Fresh Juice (Beverages)

### Scenario 3: Beauty Salon
**Categories**: Hair, Nails, Massage, Makeup
**Products**:
- Box Braids (Hair > Braiding)
- Gel Manicure (Nails > Manicure)
- Swedish Massage (Massage)
- Bridal Makeup (Makeup > Special Occasions)

---

## Testing Checklist

- [ ] Vendor profile is approved (`is_approved = true`)
- [ ] Categories exist for vendor
- [ ] ProductFormDialog opens and loads categories
- [ ] Can create a new product
- [ ] Product appears on vendor page
- [ ] Product appears in correct category tab
- [ ] Can edit existing product
- [ ] Stock quantity updates correctly
- [ ] Image preview works
- [ ] Vendor appears on home page
- [ ] Clicking vendor card navigates to vendor page
- [ ] Products display with correct formatting

---

## Troubleshooting

### Issue: Categories not loading
**Solution**: Check that `vendor_categories` table has entries for your vendor with `is_active = true`

### Issue: Products not appearing
**Solution**: 
1. Verify `is_available = true` on product
2. Check `vendor_id` matches your vendor profile
