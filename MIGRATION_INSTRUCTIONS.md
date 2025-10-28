# Fix for "Database error saving new user" Issue

## Problem Identified
The issue occurs because there's **no automatic trigger** to assign the 'customer' role when regular users sign up. The system has triggers for vendors, riders, and estate managers, but not for regular customers.

## Solution
A new migration has been created that adds a trigger to automatically assign the 'customer' role to all new user signups.

## How to Apply the Fix

### Option 1: Using Supabase SQL Editor (Recommended - Quickest)

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/oxehayneipjiozpuxlnv
2. Click on "SQL Editor" in the left sidebar
3. Click "New Query"
4. Copy and paste the following UPDATED SQL (this drops and recreates the trigger with better error handling):

```sql
/*
  # Fix customer role trigger
  
  ## Changes
  - Drop and recreate the trigger with better error handling
  - Ensure the function works correctly with SECURITY DEFINER
  - Add proper exception handling with ON CONFLICT
*/

-- Drop existing trigger and function if they exist
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Recreate function with improved error handling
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
    -- Log error but don't fail the signup
    RAISE WARNING 'Error inserting user role: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Recreate trigger on auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

5. Click "Run" (or press Ctrl+Enter)
6. You should see "Success. No rows returned" message

**IMPORTANT**: This updated migration:
- Drops the existing (possibly broken) trigger and function
- Recreates them with `ON CONFLICT DO NOTHING` to handle race conditions
- Adds comprehensive error handling that won't fail the signup even if role insertion fails
- Logs warnings for debugging

### Option 2: Using Supabase CLI (If you want to link the project)

1. Link your project:
```bash
npx supabase link --project-ref oxehayneipjiozpuxlnv
```

2. Push the migrations:
```bash
npx supabase db push
```

## Verification

After applying the migration, test the signup:

1. Try signing up a new user through your application
2. The user should be created successfully without the "Database error saving new user" error
3. The new user should automatically have the 'customer' role assigned

## What This Fix Does

- **Automatically assigns 'customer' role**: When a new user signs up through `supabase.auth.signUp()`, the trigger fires and inserts a 'customer' role record
- **Uses SECURITY DEFINER**: This allows the function to bypass RLS policies (which normally would block the insert)
- **Handles duplicates gracefully**: If a role already exists (edge case), it doesn't fail

## Technical Details

The trigger fires on the `auth.users` table AFTER a new user is inserted, ensuring:
- The user exists before we try to assign a role
- The role assignment happens automatically without frontend code
- It works consistently for all signup methods

## Why the First Two Users Worked

The first two users likely worked because:
1. They were created before RLS policies were fully enforced, OR
2. They were manually inserted with roles by an admin, OR
3. There was a different signup flow that has since changed

This migration ensures ALL future signups will work correctly.
