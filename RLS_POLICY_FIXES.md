# RLS Policy Fixes for Orders Table

## Issue
Infinite recursion detected in policy for relation "orders" when customers try to update their orders (e.g., setting `rated: true`).

## Current Policies Analysis
The "Vendors update their orders" policy has a `using_expression` but no `check_expression`, which can cause RLS evaluation issues.

## Required Fixes

### 1. Add CHECK Expression to "Vendors update their orders" Policy
**Current Policy:**
- Command: UPDATE
- Using: `(EXISTS (SELECT 1 FROM vendor_profiles WHERE (vendor_profiles.id = orders.vendor_id) AND (vendor_profiles.user_id = auth.uid())))`
- Check: `null`

**Fix:** Add a matching check expression to ensure consistency:

```sql
ALTER POLICY "Vendors update their orders" ON orders
TO PERMISSIVE
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM vendor_profiles
    WHERE vendor_profiles.id = orders.vendor_id
    AND vendor_profiles.user_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM vendor_profiles
    WHERE vendor_profiles.id = orders.vendor_id
    AND vendor_profiles.user_id = auth.uid()
  )
);
```

### 2. Ensure Customer Update Permissions
Customers should be able to update their own orders for fields like `rated`. Add or modify policy:

```sql
-- Allow customers to update their own orders (limited fields)
CREATE POLICY "Customers update their own orders"
ON orders
FOR UPDATE
TO authenticated
USING (auth.uid() = customer_id)
WITH CHECK (auth.uid() = customer_id);
```

### 3. Migration Script
Create a new migration file: `supabase/migrations/20251104170001_fix_orders_rls_policies.sql`

```sql
-- Fix infinite recursion in orders RLS policies

-- Drop and recreate the vendors update policy with proper check expression
DROP POLICY IF EXISTS "Vendors update their orders" ON orders;

CREATE POLICY "Vendors update their orders"
ON orders
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM vendor_profiles
    WHERE vendor_profiles.id = orders.vendor_id
    AND vendor_profiles.user_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM vendor_profiles
    WHERE vendor_profiles.id = orders.vendor_id
    AND vendor_profiles.user_id = auth.uid()
  )
);

-- Allow customers to update their own orders
CREATE POLICY "Customers update their own orders"
ON orders
FOR UPDATE
TO authenticated
USING (auth.uid() = customer_id)
WITH CHECK (auth.uid() = customer_id);
```

## Testing
After applying these fixes:
1. Test customer updating their order (setting `rated: true`)
2. Test vendor updating order status
3. Test rider updating linked orders
4. Ensure no infinite recursion errors occur
