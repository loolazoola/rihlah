-- ============================================================================
-- Migration 005: Fix RLS Infinite Recursion on Profiles Table
-- ============================================================================
-- 
-- ISSUE: The "Admins can read all profiles" and "Super admins can update any profile"
-- policies were causing infinite recursion (error 42P17) because they tried to SELECT
-- from the profiles table while the RLS policy on profiles was being evaluated.
--
-- SOLUTION: Remove the problematic policies that reference the profiles table.
-- Keep only simple, non-recursive policies that check auth.uid() directly.
--
-- This allows:
-- - Users to read their own profile
-- - Users to update their own profile
-- - Users to insert their own profile
--
-- Admin-specific operations can be handled at the application level.
--
-- ============================================================================

-- Step 1: Drop the problematic policies that cause infinite recursion
DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Super admins can update any profile" ON public.profiles;

-- Step 2: Verify remaining policies are non-recursive
-- The following policies should remain:
-- - "Users can read own profile" - checks auth.uid() = id (no recursion)
-- - "Users can update own profile" - checks auth.uid() = id (no recursion)
-- - "Users can insert own profile" - checks auth.uid() = id (no recursion)

-- Step 3: Verify the fix
-- Run this query to see all remaining policies:
-- SELECT policyname, permissive, roles, qual, with_check
-- FROM pg_policies
-- WHERE tablename = 'profiles'
-- ORDER BY policyname;

-- Expected result after fix:
-- - Users can insert own profile
-- - Users can read own profile
-- - Users can update own profile

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Check all policies on profiles table
-- SELECT 
--   schemaname,
--   tablename,
--   policyname,
--   permissive,
--   roles,
--   qual,
--   with_check
-- FROM pg_policies
-- WHERE tablename = 'profiles'
-- ORDER BY policyname;

-- Test profile fetch for a user
-- SELECT * FROM public.profiles WHERE id = 'user-id-here';

-- ============================================================================
-- NOTES
-- ============================================================================
-- 
-- After applying this migration:
-- 1. Users can only read/update/insert their own profile
-- 2. Admin-specific operations should be handled at the application level
-- 3. The infinite recursion error (42P17) should be resolved
-- 4. Profile fetching should work correctly
-- 5. Admin redirect should work as expected
--
-- If you need admin-specific policies in the future, use a separate table
-- or handle admin checks at the application level instead of in RLS policies.
--
-- ============================================================================

