-- ============================================================================
-- RKS #3 Event Web App - Set Initial Admin User
-- Version: 1.0
-- Date: 2025-10-23
-- Description: Promote a specific user to admin role
-- ============================================================================

-- ============================================================================
-- IMPORTANT: BEFORE RUNNING THIS MIGRATION
-- ============================================================================
-- 1. Find the user ID or email you want to promote to admin
-- 2. Replace the placeholder values below with actual user information
-- 3. Uncomment the appropriate section (Option A, B, or C)
-- 4. Run the migration
-- 5. Verify the admin was set correctly using the verification query

-- ============================================================================
-- HOW TO FIND USER IDs AND EMAILS
-- ============================================================================
-- Run this query in Supabase SQL Editor to see all users:
--
-- SELECT id, email, created_at FROM auth.users ORDER BY created_at;
--
-- Then use the ID or email from the results below.

-- ============================================================================
-- OPTION A: Set admin by email address (RECOMMENDED)
-- ============================================================================
-- Replace 'admin@example.com' with the actual email address
-- This is the safest approach as emails are more memorable

UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'admin@example.com'
  LIMIT 1
);

-- ============================================================================
-- OPTION B: Set admin by user ID (UNCOMMENT TO USE)
-- ============================================================================
-- Replace 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' with the actual user ID
-- Uncomment the lines below and comment out Option A if you prefer this method

-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE id = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';

-- ============================================================================
-- OPTION C: Set admin for the first registered user (UNCOMMENT TO USE)
-- ============================================================================
-- This will promote the earliest registered user to admin
-- Uncomment the lines below and comment out Option A if you prefer this method

-- UPDATE public.profiles
-- SET role = 'admin'
-- WHERE id = (
--   SELECT id FROM auth.users
--   ORDER BY created_at ASC
--   LIMIT 1
-- );

-- ============================================================================
-- VERIFICATION QUERY
-- ============================================================================
-- Run this query to verify the admin was set correctly:
--
-- SELECT 
--   p.id,
--   u.email,
--   p.full_name,
--   p.role,
--   p.created_at
-- FROM public.profiles p
-- JOIN auth.users u ON p.id = u.id
-- WHERE p.role = 'admin'
-- ORDER BY p.created_at;
--
-- Expected result: At least one user with role = 'admin'

-- ============================================================================
-- ROLLBACK INSTRUCTIONS
-- ============================================================================
-- If you need to revert this change, run:
--
-- UPDATE public.profiles
-- SET role = 'user'
-- WHERE id = (
--   SELECT id FROM auth.users
--   WHERE email = 'admin@example.com'
--   LIMIT 1
-- );
--
-- Replace 'admin@example.com' with the actual email address

-- ============================================================================
-- ADDITIONAL ADMIN MANAGEMENT QUERIES
-- ============================================================================
-- View all admins:
-- SELECT p.id, u.email, p.full_name, p.role FROM public.profiles p
-- JOIN auth.users u ON p.id = u.id
-- WHERE p.role IN ('admin', 'super_admin')
-- ORDER BY p.created_at;

-- View all users:
-- SELECT p.id, u.email, p.full_name, p.role FROM public.profiles p
-- JOIN auth.users u ON p.id = u.id
-- ORDER BY p.created_at;

-- Promote user to super_admin:
-- UPDATE public.profiles
-- SET role = 'super_admin'
-- WHERE id = (
--   SELECT id FROM auth.users
--   WHERE email = 'superadmin@example.com'
--   LIMIT 1
-- );

-- Demote admin back to user:
-- UPDATE public.profiles
-- SET role = 'user'
-- WHERE id = (
--   SELECT id FROM auth.users
--   WHERE email = 'admin@example.com'
--   LIMIT 1
-- );

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================
-- The initial admin user has been set.
-- The database is now ready for administrative operations.
-- ============================================================================

