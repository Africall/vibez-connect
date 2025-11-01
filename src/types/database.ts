// Database types for products and vendor categories
export interface Product {
  id: string;
  vendor_id: string;
  name: string;
  description: string | null;
  category: string;
  subcategory: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  customizations: any | null;
  is_popular: boolean;
  is_new: boolean;
  orders_this_week: number;
  created_at: string;
  updated_at: string;
}

export interface VendorProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type: string;
  business_description: string | null;
  business_phone: string;
  business_email: string | null;
  business_address: string;
  logo_url: string | null;
  banner_url: string | null;
  cover_image_url: string | null;
  slug: string;
  is_approved: boolean;
  is_active: boolean;
  is_open: boolean;
  estate_id: string | null;
  rating: number;
  review_count: number;
  total_orders: number;
  tagline: string | null;
  delivery_time: string | null;
  delivery_fee: number | null;
  open_hours: string | null;
  years_in_business: number | null;
  certifications: any | null;
  created_at: string;
  updated_at: string;
}

export interface VendorCategory {
  id: string;
  vendor_id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface VendorSubcategory {
  id: string;
  vendor_id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface VendorWithProducts extends VendorProfile {
  products?: Product[];
  vendor_categories?: VendorCategory[];
  vendor_subcategories?: VendorSubcategory[];
}
