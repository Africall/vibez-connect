-- Migration to fix the infinite recursion issue on mtaaloop_profiles table.
-- The previous SELECT policy was too permissive (`USING (true)`) and caused a recursive loop.
-- This migration replaces it with a more restrictive policy that only allows users to view their own profile.

-- Drop the old, permissive policy
DROP POLICY "MtaaLoop users can view profiles" ON public.mtaaloop_profiles;

-- Create a new, more restrictive policy that only allows users to see their own profile.
CREATE POLICY "Users can view their own profile"
    ON public.mtaaloop_profiles FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);
