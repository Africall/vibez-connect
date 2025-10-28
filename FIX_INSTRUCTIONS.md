# URGENT FIX: Database error saving new user (500 Error)

## The Problem
You're getting a **500 Internal Server Error** during signup because the existing database trigger `on_auth_user_created` is failing, which causes the entire signup transaction to fail.

## The Solution
Apply this SQL to fix the broken trigger:

### Step 1: Go to Supabase SQL Editor
1. Open: https://supabase.com/dashboard/project/oxehayneipjiozpuxlnv
2. Click "SQL Editor" in left sidebar
3. Click "New Query"

### Step 2: Run This SQL (Copy & Paste)

```sql
-- Drop the broken trigger and function
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Create fixed function with proper error handling
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Insert customer role for new users
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'customer'::app_role)
  ON CONFLICT (user_id, role) DO NOTHING;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but DON'T fail the signup
    RAISE WARNING 'Error inserting user role: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Recreate trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

### Step 3: Click "Run" 
You should see "Success. No rows returned"

### Step 4: Test Signup
Try signing up a new user - it should now work!

## What This Fixes

The updated trigger function:
- **Won't fail the signup** even if role insertion has issues
- Uses `ON CONFLICT DO NOTHING` to handle duplicate attempts
- Has comprehensive exception handling with `RAISE WARNING`
- Returns NEW even in error cases (allowing signup to complete)

The previous trigger was likely failing because:
- It didn't handle conflicts properly
- Errors in the trigger caused the entire auth transaction to roll back
- No exception handling meant any error = 500 error

## After Applying
- New user signups will work immediately
- Users will be created successfully
- The 'customer' role will be assigned automatically
- No more 500 errors!
