In my src/pages/vendor/VendorHome.tsx, it displays well the page but this assumes every vendor is a product/fod-seller. Sometimes i have vendors who are of booking such as gyms and sometimes services like cleaning services. In table vendor_profiles, there is a column called operational_category which always has among these three valuse: inventory, service or booking. The current view in this VendorHome.tsx is made for the value 'inventory'. Can you help me create one for service and booking IF POSSIBLE.(you can add more insights and suggestions). I should add both these three categories appear in products but the two(services and booking)are defined futher in the tables service_definitions and booking_slots respectively. Below are more contexts:

1. vendor_profiles table structure:
create table public.vendor_profiles (
  id uuid not null default gen_random_uuid (),
  user_id uuid not null,
  business_name text not null,
  business_type text not null,
  business_description text null,
  business_phone text not null,
  business_email text null,
  business_address text not null,
  logo_url text null,
  banner_url text null,
  slug text not null,
  is_approved boolean null default false,
  is_active boolean null default true,
  estate_id uuid null,
  rating numeric(3, 2) null default 0.0,
  total_orders integer null default 0,
  created_at timestamp with time zone not null default timezone ('utc'::text, now()),
  updated_at timestamp with time zone not null default timezone ('utc'::text, now()),
  rejection_reason text null,
  tagline text null,
  cover_image_url text null,
  delivery_time text null,
  delivery_fee numeric null,
  is_open boolean null default true,
  open_hours text null,
  years_in_business integer null,
  review_count integer null default 0,
  certifications jsonb null,
  operational_category text null,
  constraint vendor_profiles_pkey primary key (id),
  constraint vendor_profiles_slug_key unique (slug),
  constraint vendor_profiles_user_id_key unique (user_id),
  constraint vendor_profiles_estate_id_fkey foreign KEY (estate_id) references estates (id) on delete set null,
  constraint vendor_profiles_user_id_fkey foreign KEY (user_id) references auth.users (id) on delete CASCADE
) TABLESPACE pg_default;

create trigger on_vendor_profile_created
after INSERT on vendor_profiles for EACH row
execute FUNCTION handle_new_vendor ();

create trigger set_vendor_operational_category BEFORE INSERT
or
update on vendor_profiles for EACH row
execute FUNCTION assign_vendor_operational_category ();

create trigger update_vendor_profiles_updated_at BEFORE
update on vendor_profiles for EACH row
execute FUNCTION update_updated_at_column ();

2. products table data and table structure.
[{"idx":0,"id":"466fb640-624a-4c31-8cbd-5d5ee47ed5b1","vendor_id":"1c2dbdab-a433-42a3-9153-86706c0776d2","name":"Home Cleaning","description":"We clean your whole house.\nCharged per session.","category":"Home Services","price":"5000.00","image_url":null,"is_available":true,"created_at":"2025-11-08 13:35:22.448214+00","updated_at":"2025-11-08 13:35:22.448214+00","stock_quantity":0,"low_stock_threshold":5,"subcategory":"Cleaning Services","customizations":null,"is_popular":false,"is_new":false,"orders_this_week":0,"item_type":"service","fulfillment_mode":"delivery","requires_address":false,"requires_schedule":false,"unit_type":"piece"},{"idx":1,"id":"49eaf13b-71c6-4142-bc32-ac34ce4bbf02","vendor_id":"321fc48b-07e3-4e54-8ff5-31e79dab02c4","name":"Chicken Burger","description":"Chicken Burger Medium","category":"Food & Drinks","price":"550.00","image_url":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbsTircXEKD0-vBNgfYzMNpRiyxuwV9FW1IQ&s","is_available":true,"created_at":"2025-11-04 21:35:55.440425+00","updated_at":"2025-11-04 21:35:55.440425+00","stock_quantity":40,"low_stock_threshold":10,"subcategory":"Fast Food","customizations":null,"is_popular":false,"is_new":false,"orders_this_week":0,"item_type":"inventory","fulfillment_mode":"delivery","requires_address":false,"requires_schedule":false,"unit_type":"piece"},{"idx":2,"id":"5c19fed1-4601-48ef-bdf0-6f7748dc16da","vendor_id":"321fc48b-07e3-4e54-8ff5-31e79dab02c4","name":"Chocolate Bars","description":"Chocolate Bars sold in 5s","category":"Groceries & Essentials","price":"1500.00","image_url":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNrSCH8XvpCGRm5pMtOmAvYqN8FXxxzq-sbw&s","is_available":true,"created_at":"2025-11-04 21:32:28.648424+00","updated_at":"2025-11-04 21:32:28.648424+00","stock_quantity":60,"low_stock_threshold":5,"subcategory":"Mini Marts","customizations":null,"is_popular":false,"is_new":false,"orders_this_week":0,"item_type":"inventory","fulfillment_mode":"delivery","requires_address":false,"requires_schedule":false,"unit_type":"piece"},{"idx":3,"id":"a502993a-ee2d-40c9-9aeb-1101599b97ec","vendor_id":"f2b145ee-e0ed-43b0-b2c0-b5e7884f19fa","name":"3-Month Gold Membership","description":"Unlimited access to all  facilities.\nAccess to all group fitness classes.\nUse of additional facilities like locker services.\nA complimentary personal training session.","category":"Fitness & Sports","price":"20000.00","image_url":null,"is_available":true,"created_at":"2025-11-08 12:49:04.922077+00","updated_at":"2025-11-08 12:49:04.922077+00","stock_quantity":0,"low_stock_threshold":5,"subcategory":"Gym Membership","customizations":null,"is_popular":false,"is_new":false,"orders_this_week":0,"item_type":"booking","fulfillment_mode":"on_site","requires_address":true,"requires_schedule":true,"unit_type":"session"}]

3. booking_slots.
[{"idx":0,"id":"1d06f6cb-317d-46c8-bf8c-a1d2f2b8d986","product_id":"a502993a-ee2d-40c9-9aeb-1101599b97ec","slot_start":"2025-12-01 00:00:00+00","slot_end":"2026-02-28 23:59:00+00","is_available":true,"created_at":"2025-11-08 12:52:05.913243+00"}]

create table public.booking_slots (
  id uuid not null default gen_random_uuid (),
  product_id uuid not null,
  slot_start timestamp with time zone not null,
  slot_end timestamp with time zone not null,
  is_available boolean null default true,
  created_at timestamp with time zone null default now(),
  constraint booking_slots_pkey primary key (id),
  constraint booking_slots_product_id_fkey foreign KEY (product_id) references products (id) on delete CASCADE
) TABLESPACE pg_default;

4. service_definitions
create table public.service_definitions (
  product_id uuid not null,
  duration_minutes integer null,
  pricing_model text null,
  service_radius_km numeric null,
  min_callout_fee numeric(10, 2) null,
  created_at timestamp with time zone null default now(),
  constraint service_definitions_pkey primary key (product_id),
  constraint service_definitions_product_id_fkey foreign KEY (product_id) references products (id) on delete CASCADE
) TABLESPACE pg_default;


so the goal is to create the view for the different types.