-- ============================================================================
-- RKS #3 Event Web App - Auto-Create Profile Trigger
-- Version: 1.0
-- Date: 2025-10-23
-- Description: Automatically create user profiles when new users sign up
-- ============================================================================

-- ============================================================================
-- 1. CREATE TRIGGER FUNCTION FOR AUTO-PROFILE CREATION
-- ============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone_number, address, role, created_at, updated_at)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NULL),
    COALESCE(NEW.raw_user_meta_data->>'phone_number', NULL),
    COALESCE(NEW.raw_user_meta_data->>'address', NULL),
    'user',
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- 2. CREATE TRIGGER ON AUTH.USERS TABLE
-- ============================================================================

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger that fires when a new user is created in auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 3. CREATE PROFILES FOR EXISTING USERS WITHOUT PROFILES
-- ============================================================================

-- This query will create profiles for any existing users who don't have one
INSERT INTO public.profiles (id, full_name, phone_number, address, role, created_at, updated_at)
SELECT 
  u.id,
  COALESCE(u.raw_user_meta_data->>'full_name', NULL),
  COALESCE(u.raw_user_meta_data->>'phone_number', NULL),
  COALESCE(u.raw_user_meta_data->>'address', NULL),
  'user',
  u.created_at,
  NOW()
FROM auth.users u
WHERE u.id NOT IN (SELECT id FROM public.profiles)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- 4. VERIFICATION QUERIES
-- ============================================================================

-- Check if trigger was created successfully
-- SELECT trigger_name, event_object_table, action_statement
-- FROM information_schema.triggers
-- WHERE trigger_name = 'on_auth_user_created';

-- Check if all users now have profiles
-- SELECT 
--   COUNT(DISTINCT u.id) as total_users,
--   COUNT(DISTINCT p.id) as users_with_profiles,
--   COUNT(DISTINCT u.id) - COUNT(DISTINCT p.id) as users_without_profiles
-- FROM auth.users u
-- LEFT JOIN public.profiles p ON u.id = p.id;

-- ============================================================================
-- 5. MIGRATION NOTES
-- ============================================================================

-- This migration:
-- 1. Creates a trigger function that automatically creates profiles for new users
-- 2. Attaches the trigger to the auth.users table
-- 3. Creates profiles for any existing users who don't have one
-- 4. Ensures all future sign-ups will have profiles automatically created

-- Benefits:
-- - No more "profile not found" errors
-- - Automatic profile creation on sign-up
-- - Existing users are backfilled with profiles
-- - Prevents authentication errors due to missing profiles

-- ============================================================================
-- 6. ROLLBACK INSTRUCTIONS
-- ============================================================================

-- To rollback this migration, run:
-- DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
-- DROP FUNCTION IF EXISTS public.handle_new_user();

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================
-- Auto-profile creation trigger has been set up successfully.
-- All new users will have profiles created automatically.
-- ============================================================================

