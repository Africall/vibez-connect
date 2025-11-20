In @/src/pages/Checkout.tsx I want when placing an order for normal and premium order to also fill the column full_name in both of them.(the sql strucure is provided below). The full name is the customer's name you can understand how to retrieve the full_name by reading the file @/src/pages/Account.tsx. The one that works is the Fallback to user metadata if profile doesn't exist yet -- since there is not table cutomer_profiles. Help me do this please.

//premium_orders table

create table public.premium_orders (
  id uuid not null default gen_random_uuid (),
  customer_id uuid null,
  estate_id uuid null,
  total_amount numeric(10, 2) not null,
  base_amount numeric(10, 2) not null,
  profit_amount numeric GENERATED ALWAYS as ((total_amount - base_amount)) STORED (10, 2) null,
  status text null default 'pending'::text,
  delivery_address text not null,
  customer_notes text null,
  created_at timestamp with time zone null default now(),
  updated_at timestamp with time zone null default now(),
  order_number text null,
  payment_status text null default 'pending'::text,
  rated boolean not null default false,
  customer_signature text null,
  delivered_at timestamp with time zone null,
  cancellation_reason text null,
  cancelled_at timestamp with time zone null,
  vendor_id uuid null,
  house text null,
  full_name text null,
  constraint premium_orders_pkey primary key (id),
  constraint premium_orders_customer_id_fkey foreign KEY (customer_id) references auth.users (id) on delete set null,
  constraint premium_orders_estate_id_fkey foreign KEY (estate_id) references estates (id) on delete set null,
  constraint premium_orders_vendor_id_fkey foreign KEY (vendor_id) references vendor_profiles (id) on delete set null
) TABLESPACE pg_default;

create index IF not exists idx_premium_orders_customer_id on public.premium_orders using btree (customer_id) TABLESPACE pg_default;

create index IF not exists idx_premium_orders_status on public.premium_orders using btree (status) TABLESPACE pg_default;

create index IF not exists idx_premium_orders_created_at on public.premium_orders using btree (created_at) TABLESPACE pg_default;

create index IF not exists idx_premium_orders_estate_id on public.premium_orders using btree (estate_id) TABLESPACE pg_default;

create index IF not exists idx_premium_orders_vendor_id on public.premium_orders using btree (vendor_id) TABLESPACE pg_default;

create trigger trg_update_premium_product_stock_on_delivered
after
update OF status on premium_orders for EACH row
execute FUNCTION update_premium_product_stock_on_delivered ();                          

//orders table

 create table public.orders (
  id uuid not null default gen_random_uuid (),
  customer_id uuid null,
  vendor_id uuid null,
  estate_id uuid null,
  total_amount numeric(10, 2) not null,
  status text null default 'pending'::text,
  delivery_address text not null,
  customer_notes text null,
  created_at timestamp with time zone null default now(),
  updated_at timestamp with time zone null default now(),
  order_number text null,
  payment_status text null default 'pending'::text,
  rated boolean not null default false,
  customer_signature text null,
  delivered_at timestamp with time zone null,
  cancellation_reason text null,
  cancelled_at timestamp with time zone null,
  category text null,
  house text null,
  full_name text null,
  constraint orders_pkey primary key (id),
  constraint orders_customer_id_fkey foreign KEY (customer_id) references auth.users (id) on delete set null,
  constraint orders_estate_id_fkey foreign KEY (estate_id) references estates (id) on delete set null,
  constraint orders_vendor_id_fkey foreign KEY (vendor_id) references vendor_profiles (id) on delete set null
) TABLESPACE pg_default;

create index IF not exists idx_orders_customer_id on public.orders using btree (customer_id) TABLESPACE pg_default;

create index IF not exists idx_orders_vendor_id on public.orders using btree (vendor_id) TABLESPACE pg_default;

create index IF not exists idx_orders_status on public.orders using btree (status) TABLESPACE pg_default;

create index IF not exists idx_orders_estate_id on public.orders using btree (estate_id) TABLESPACE pg_default;

create trigger trg_update_product_stock_on_delivered
after
update OF status on orders for EACH row
execute FUNCTION update_product_stock_on_order_delivered ();