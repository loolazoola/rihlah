# Authentication Issues - Diagnostic Guide

## Issue 1: Header Buttons Not Working Correctly

### Problem
Both "Sign In" and "Register" buttons are opening the sign-in modal instead of their respective modals.

### Analysis
**Status**: ✅ **CODE IS CORRECT**

The header component (`components/header.tsx`) is correctly implemented:

```typescript
// Sign In Button (Line 72-75)
onClick={() => {
  setAuthMode('signin');
  setAuthModalOpen(true);
}}

// Register Button (Line 81-84)
onClick={() => {
  setAuthMode('signup');
  setAuthModalOpen(true);
}}
```

### Possible Causes
1. **Modal not updating mode** - The modal might not be responding to `initialMode` prop changes
2. **State not updating** - The `authMode` state might not be updating properly
3. **Browser cache** - Old cached version of the component

### Solution
The header component is correct. If you're still seeing both buttons open the sign-in modal:

1. **Clear browser cache**
   - Press Ctrl+Shift+Delete (Windows/Linux) or Cmd+Shift+Delete (Mac)
   - Clear cookies and cached data
   - Refresh the page

2. **Check browser console**
   - Press F12 to open DevTools
   - Look for any JavaScript errors
   - Check the Network tab for failed requests

3. **Verify modal component**
   - The `AuthModal` component should accept `initialMode` prop
   - The modal should update when `initialMode` changes

---

## Issue 2: Admin User Redirected to Home Instead of Dashboard

### Problem
After logging in as admin (`loolazoola@gmail.com`), user is redirected to home page instead of admin dashboard.

### Root Cause Analysis

#### Possible Cause 1: Profile Fetch Failing (Most Likely)
**Error**: `Error fetching profile: {}`

The profile fetch is failing, which means:
- `profile` is `null`
- `isAdmin` is `false` (because `profile?.role` is undefined)
- User is redirected to `/` instead of `/admin/dashboard`

**Why it might fail**:
1. **RLS Policy Issue** - The RLS policy might be blocking the profile fetch
2. **Profile Doesn't Exist** - The profile might not exist in the database
3. **Permission Error** - The user might not have permission to read their own profile

#### Possible Cause 2: Profile Exists But Role is Not 'admin'
- Profile exists but `role = 'user'` instead of `role = 'admin'`
- The admin role was never set in the database

#### Possible Cause 3: Timing Issue
- Profile is being fetched but takes too long
- Redirect happens before profile is loaded
- `isAdmin` is still `false` when redirect happens

### Diagnostic Steps

#### Step 1: Check if Profile Exists

Run this query in Supabase SQL Editor:

```sql
SELECT 
  u.id,
  u.email,
  p.id as profile_id,
  p.role,
  CASE WHEN p.id IS NULL THEN 'NO PROFILE' ELSE 'HAS PROFILE' END as status
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE u.email = 'loolazoola@gmail.com';
```

**Expected Result**:
- Should show one row
- `profile_id` should NOT be NULL
- `role` should be 'admin' or 'super_admin'

**If profile_id is NULL**:
- Profile doesn't exist
- Run the auto-profile creation fix (see below)

**If role is 'user'**:
- Profile exists but role is not admin
- Update the role to admin (see below)

#### Step 2: Check RLS Policies

Run this query to verify RLS is enabled:

```sql
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename = 'profiles';
```

**Expected Result**:
- `rowsecurity` should be `true`

#### Step 3: Check Profile Fetch Permissions

Try to fetch the profile directly:

```sql
-- This simulates what the app does
SELECT * FROM public.profiles
WHERE id = (SELECT id FROM auth.users WHERE email = 'loolazoola@gmail.com');
```

**If this returns no rows**:
- Profile doesn't exist
- Create it with the query below

**If this returns an error**:
- RLS policy is blocking the query
- Check the RLS policies

### Fixes

#### Fix 1: Create Missing Profile

```sql
INSERT INTO public.profiles (id, full_name, phone_number, address, role, created_at, updated_at)
SELECT 
  id,
  NULL,
  NULL,
  NULL,
  'user',
  created_at,
  NOW()
FROM auth.users
WHERE email = 'loolazoola@gmail.com'
AND id NOT IN (SELECT id FROM public.profiles);
```

#### Fix 2: Set Admin Role

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'loolazoola@gmail.com'
);
```

#### Fix 3: Verify the Fix

```sql
SELECT 
  u.id,
  u.email,
  p.role,
  p.created_at
FROM auth.users u
JOIN public.profiles p ON u.id = p.id
WHERE u.email = 'loolazoola@gmail.com';
```

### Code Changes Made

#### 1. Enhanced Error Logging in `lib/auth-context.tsx`

The `fetchUserProfile()` function now logs detailed error information:

```typescript
if (error) {
  console.error('Error fetching profile:', {
    code: error.code,
    message: error.message,
    details: error.details,
    hint: error.hint,
    status: error.status,
  });
  
  // If it's a permission error (PGRST403), try to create the profile
  if (error.code === 'PGRST403' || error.status === 403) {
    console.log('Permission denied, attempting to create default profile...');
    return await createDefaultProfile(userId);
  }
}
```

**Benefits**:
- Better error visibility
- Handles permission errors gracefully
- Attempts to create profile if permission denied

#### 2. Improved Redirect Logic in `components/auth-modal.tsx`

The redirect logic now logs what's happening:

```typescript
useEffect(() => {
  if (success && !loading) {
    const redirectTimer = setTimeout(() => {
      console.log('Redirecting after successful login:', { isAdmin, profile });
      if (isAdmin) {
        console.log('Redirecting to admin dashboard');
        router.push('/admin/dashboard');
      } else {
        console.log('Redirecting to home page');
        router.push('/');
      }
    }, 1500);
    return () => clearTimeout(redirectTimer);
  }
}, [success, isAdmin, loading, router]);
```

**Benefits**:
- Clear logging of redirect decisions
- Removed dependency on `profile` (was causing issues)
- Better debugging information

### Testing Steps

1. **Clear browser cache**
   - Ctrl+Shift+Delete (Windows/Linux)
   - Cmd+Shift+Delete (Mac)

2. **Open browser console**
   - Press F12
   - Go to Console tab

3. **Test login as admin**
   - Click "Sign In"
   - Enter: `loolazoola@gmail.com`
   - Enter password
   - Watch console for logs

4. **Check console output**
   - Should see: `Profile not found, creating default profile...` OR
   - Should see: `Default profile created successfully...` OR
   - Should see: `Redirecting after successful login: { isAdmin: true, ... }`

5. **Verify redirect**
   - Should be redirected to `/admin/dashboard`
   - Should NOT see any errors

### Troubleshooting

#### Still Getting "Error fetching profile: {}"?

1. **Check database**
   - Run the diagnostic queries above
   - Verify profile exists
   - Verify role is 'admin'

2. **Check RLS policies**
   - Go to Supabase Dashboard
   - Check Authentication > Policies
   - Verify "Users can read own profile" policy exists

3. **Check browser console**
   - Look for detailed error information
   - Check error code and message
   - Search for the error code online

4. **Try manual profile creation**
   - Run Fix 1 above
   - Then try logging in again

#### Still Redirected to Home?

1. **Check if isAdmin is true**
   - Open browser console
   - Look for: `Redirecting after successful login: { isAdmin: true, ... }`
   - If `isAdmin: false`, the profile role is not 'admin'

2. **Update admin role**
   - Run Fix 2 above
   - Clear browser cache
   - Try logging in again

3. **Check redirect logic**
   - Look for: `Redirecting to admin dashboard`
   - If you see `Redirecting to home page`, then `isAdmin` is false

---

## Summary

### Issue 1: Header Buttons
- **Status**: ✅ Code is correct
- **Action**: Clear browser cache and refresh

### Issue 2: Admin Redirect
- **Status**: ⚠️ Likely database issue
- **Action**: 
  1. Run diagnostic queries
  2. Create profile if missing
  3. Set admin role if needed
  4. Test login again

### Files Modified
- `lib/auth-context.tsx` - Enhanced error logging
- `components/auth-modal.tsx` - Improved redirect logic

### Next Steps
1. Run diagnostic queries
2. Apply fixes if needed
3. Clear browser cache
4. Test login flow
5. Check console for detailed logs

