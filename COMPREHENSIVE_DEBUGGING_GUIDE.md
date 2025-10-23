# Comprehensive Authentication Debugging Guide

## 🎯 Overview

Enhanced debugging has been added to track the authentication flow at every step. This guide shows you exactly what to look for in the browser console and database.

---

## 🔧 Code Changes Made

### 1. **Header Component** (`components/header.tsx`)
- Added debug logging for button clicks
- Logs when `authMode` is set
- Logs when modal opens

### 2. **Auth Modal Component** (`components/auth-modal.tsx`)
- Added `useEffect` to sync `mode` with `initialMode` (FIXES ISSUE #1)
- Added logging for modal state changes
- Added logging for form submission
- Added logging for redirect decisions

### 3. **Auth Context** (`lib/auth-context.tsx`)
- Added logging for profile fetching
- Added logging for profile creation
- Added logging for auth state changes
- Added logging for sign in/sign up

---

## 📊 Step-by-Step Debugging

### Step 1: Clear Browser Cache & Restart Dev Server

```bash
# In terminal
Ctrl+C  # Stop dev server
npm run dev  # Restart dev server
```

**In browser**:
- Press `Ctrl+Shift+Delete` (Windows/Linux) or `Cmd+Shift+Delete` (Mac)
- Select "Cookies and other site data"
- Click "Clear data"
- Refresh page

---

### Step 2: Open Browser Console

1. Press `F12` to open DevTools
2. Click "Console" tab
3. You should see initial logs like:
   ```
   [AuthContext] checkSession called
   [AuthContext] Session retrieved: { session: null }
   ```

---

### Step 3: Test Issue #1 - Header Buttons

**Expected Console Output**:

**When clicking "Sign In" button**:
```
[Header] Sign In button clicked
[Header] authMode set to: signin
[Header] authModalOpen set to: true
[AuthModal] initialMode changed: signin
[AuthModal] Modal state changed: { isOpen: true, mode: 'signin', initialMode: 'signin' }
```

**When clicking "Register" button**:
```
[Header] Register button clicked
[Header] authMode set to: signup
[Header] authModalOpen set to: true
[AuthModal] initialMode changed: signup
[AuthModal] Modal state changed: { isOpen: true, mode: 'signup', initialMode: 'signup' }
```

**What to check**:
- ✅ `initialMode changed: signin` when clicking Sign In
- ✅ `initialMode changed: signup` when clicking Register
- ✅ Modal shows correct form (Sign In vs Create Account)

**If you see**:
- ❌ `initialMode changed: signin` for both buttons → Issue still exists
- ❌ Modal shows wrong form → Mode not syncing

---

### Step 4: Test Issue #2 - Admin Login

**Step 4a: Check Database First**

In Supabase SQL Editor:
```sql
SELECT 
  u.id,
  u.email,
  p.id as profile_id,
  p.role
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE u.email = 'loolazoola@gmail.com';
```

**Expected Result**:
- One row with `profile_id` NOT NULL
- `role` = 'admin'

**If profile_id is NULL**:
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

**If role is 'user'**:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'loolazoola@gmail.com'
);
```

**Step 4b: Test Login in Browser**

1. Clear console (click trash icon)
2. Click "Sign In" button
3. Enter: `loolazoola@gmail.com`
4. Enter password
5. Click "Sign In"

**Expected Console Output**:
```
[Header] Sign In button clicked
[Header] authMode set to: signin
[Header] authModalOpen set to: true
[AuthModal] Form submitted: { mode: 'signin', email: 'loolazoola@gmail.com' }
[AuthModal] Sign in mode
[AuthModal] Calling signIn with email: loolazoola@gmail.com
[AuthContext] signIn called with email: loolazoola@gmail.com
[AuthContext] signIn successful
[AuthContext] Auth state changed: { event: 'SIGNED_IN', user: 'loolazoola@gmail.com' }
[AuthContext] Fetching profile after auth state change for user: [user-id]
[AuthContext] fetchUserProfile called for userId: [user-id]
[AuthContext] Querying profiles table for user: [user-id]
[AuthContext] Profile query result: { data: {...}, error: null }
[AuthContext] Profile fetched successfully: { id: '...', role: 'admin', ... }
[AuthContext] Profile set after auth state change: { id: '...', role: 'admin', ... }
[AuthModal] Redirect effect triggered: { success: true, loading: false, isAdmin: true, profile: {...} }
[AuthModal] Redirecting to admin dashboard
```

**Then you should be redirected to `/admin/dashboard`**

---

## 🔍 Troubleshooting by Console Output

### Issue: Both buttons open sign-in modal

**Console shows**:
```
[Header] Sign In button clicked
[Header] authMode set to: signin
[Header] authModalOpen set to: true
[AuthModal] initialMode changed: signin
```

**Then clicking Register shows**:
```
[Header] Register button clicked
[Header] authMode set to: signup
[Header] authModalOpen set to: true
[AuthModal] initialMode changed: signin  ← WRONG! Should be 'signup'
```

**Solution**: The fix has been applied. If still seeing this:
1. Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
2. Clear browser cache completely
3. Restart dev server

---

### Issue: Admin redirected to home

**Console shows**:
```
[AuthContext] signIn successful
[AuthContext] Auth state changed: { event: 'SIGNED_IN', user: 'loolazoola@gmail.com' }
[AuthContext] Fetching profile after auth state change for user: [user-id]
[AuthContext] fetchUserProfile called for userId: [user-id]
[AuthContext] Querying profiles table for user: [user-id]
[AuthContext] Profile query result: { data: null, error: {...} }
[AuthContext] Error fetching profile: { code: 'PGRST116', ... }
[AuthContext] Profile not found (PGRST116), creating default profile...
```

**Problem**: Profile doesn't exist

**Solution**:
1. Run database query to create profile (see Step 4a)
2. Try login again

---

### Issue: Profile created but role is 'user'

**Console shows**:
```
[AuthContext] Profile fetched successfully: { id: '...', role: 'user', ... }
[AuthModal] Redirect effect triggered: { success: true, loading: false, isAdmin: false, profile: {...} }
[AuthModal] Redirecting to home page
```

**Problem**: Profile role is 'user' instead of 'admin'

**Solution**:
1. Run database query to set admin role (see Step 4a)
2. Logout and login again

---

### Issue: Permission error (PGRST403)

**Console shows**:
```
[AuthContext] Error fetching profile: { code: 'PGRST403', status: 403, ... }
[AuthContext] Permission denied (PGRST403), attempting to create default profile...
```

**Problem**: RLS policy blocking profile fetch

**Solution**:
1. Check RLS policies in Supabase
2. Verify "Users can read own profile" policy exists
3. Check if policy is enabled

---

## 📋 Network Tab Debugging

1. Open DevTools (F12)
2. Click "Network" tab
3. Clear network log (trash icon)
4. Try login
5. Look for requests to:
   - `auth/v1/token` - Authentication request
   - `rest/v1/profiles` - Profile fetch request

**Expected responses**:
- `auth/v1/token` → Status 200 with session data
- `rest/v1/profiles` → Status 200 with profile data

**If you see**:
- `rest/v1/profiles` → Status 403 → RLS policy issue
- `rest/v1/profiles` → Status 404 → Profile doesn't exist

---

## 🗄️ Database Verification Queries

### Query 1: Check Profile Exists
```sql
SELECT * FROM public.profiles
WHERE id = (SELECT id FROM auth.users WHERE email = 'loolazoola@gmail.com');
```

### Query 2: Check RLS Policies
```sql
SELECT * FROM pg_policies
WHERE tablename = 'profiles';
```

### Query 3: Check User in Auth
```sql
SELECT id, email, created_at FROM auth.users
WHERE email = 'loolazoola@gmail.com';
```

---

## ✅ Checklist

- [ ] Cleared browser cache
- [ ] Restarted dev server
- [ ] Opened browser console (F12)
- [ ] Tested Sign In button
- [ ] Tested Register button
- [ ] Verified database profile exists
- [ ] Verified profile role is 'admin'
- [ ] Tested admin login
- [ ] Checked console for expected logs
- [ ] Verified redirect to dashboard

---

## 📞 If Still Having Issues

1. **Take a screenshot of console output**
2. **Note the exact error messages**
3. **Check database queries**
4. **Compare with expected output above**
5. **Look for error codes** (PGRST116, PGRST403, etc.)

---

**Version**: 2.0
**Created**: 2025-10-23
**Status**: Ready for Debugging

