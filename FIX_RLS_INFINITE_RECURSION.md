# 🔧 Fix RLS Infinite Recursion - Step by Step

## 🎯 The Problem

Your RLS policies on the `profiles` table are causing **infinite recursion** (error code `42P17`). This prevents the auth context from fetching user profiles, which breaks the admin redirect.

**Error in Console**:
```
code: '42P17',
message: 'infinite recursion detected in policy for relation "profiles"'
```

---

## 🔍 Root Cause

The problematic policies are:

```sql
-- ❌ WRONG - Causes infinite recursion
CREATE POLICY "Admins can read all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles  ← Recursion! Selecting from same table
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

CREATE POLICY "Super admins can update any profile" ON public.profiles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles  ← Recursion! Selecting from same table
      WHERE id = auth.uid() AND role = 'super_admin'
    )
  );
```

When these policies try to SELECT from `profiles`, the RLS policy on `profiles` is triggered again, creating infinite recursion.

---

## ✅ The Solution

### Step 1: Go to Supabase SQL Editor

1. Open Supabase dashboard
2. Click "SQL Editor"
3. Click "New Query"

---

### Step 2: Drop the Problematic Policies

Copy and paste this SQL:

```sql
-- Drop the policies that cause infinite recursion
DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Super admins can update any profile" ON public.profiles;
```

**Click "Run"**

---

### Step 3: Verify the Fix

Copy and paste this SQL to verify:

```sql
-- Check all remaining policies
SELECT 
  policyname,
  permissive,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;
```

**Expected Result**:
```
policyname                      | permissive | qual                    | with_check
--------------------------------|------------|------------------------|------------------
Users can insert own profile    | t          | (auth.uid() = id)       | (auth.uid() = id)
Users can read own profile      | t          | (auth.uid() = id)       | 
Users can update own profile    | t          | (auth.uid() = id)       | (auth.uid() = id)
```

**All policies should only check `auth.uid() = id` - no recursion!**

---

### Step 4: Test in Browser

1. **Restart dev server**: `npm run dev`
2. **Clear browser cache**: `Ctrl+Shift+Delete`
3. **Refresh page**: F5
4. **Open console**: F12
5. **Test login** with `loolazoola@gmail.com`

**Expected Console Output**:
```
[AuthContext] signIn successful
[AuthContext] Auth state changed: { event: 'SIGNED_IN', user: 'loolazoola@gmail.com' }
[AuthContext] Fetching profile after auth state change for user: [id]
[AuthContext] fetchUserProfile called for userId: [id]
[AuthContext] Querying profiles table for user: [id]
[AuthContext] Profile query result: { data: {...}, error: null }
[AuthContext] Profile fetched successfully: { id: '...', role: 'admin', ... }
[AuthContext] Profile set after auth state change: { id: '...', role: 'admin', ... }
[AuthModal] Redirect effect triggered: { success: true, loading: false, isAdmin: true, profile: {...} }
[AuthModal] Redirecting to admin dashboard
```

**Expected Result**: Redirected to `/admin/dashboard` ✅

---

## 🎯 Why This Works

### Before Fix
```
User tries to login
  ↓
Auth context fetches profile
  ↓
RLS policy "Admins can read all profiles" is triggered
  ↓
Policy tries to SELECT from profiles table
  ↓
RLS policy on profiles is triggered again (recursion!)
  ↓
Infinite loop → Error 42P17
  ↓
Profile fetch fails
  ↓
isAdmin = false
  ↓
Redirect to home page ❌
```

### After Fix
```
User tries to login
  ↓
Auth context fetches profile
  ↓
RLS policy "Users can read own profile" is triggered
  ↓
Policy checks: auth.uid() = id (no recursion!)
  ↓
Profile is returned successfully
  ↓
isAdmin = true (because role = 'admin' in profile)
  ↓
Redirect to admin dashboard ✅
```

---

## 📋 Checklist

- [ ] Opened Supabase SQL Editor
- [ ] Ran DROP POLICY queries
- [ ] Verified remaining policies (no recursion)
- [ ] Restarted dev server
- [ ] Cleared browser cache
- [ ] Tested login
- [ ] Verified console logs
- [ ] Verified redirect to admin dashboard

---

## 🆘 If Still Having Issues

### Issue: Still getting error 42P17

**Solution**:
1. Go to Supabase SQL Editor
2. Run:
   ```sql
   SELECT * FROM pg_policies WHERE tablename = 'profiles';
   ```
3. Check if "Admins can read all profiles" or "Super admins can update any profile" still exist
4. If they do, drop them again:
   ```sql
   DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
   DROP POLICY IF EXISTS "Super admins can update any profile" ON public.profiles;
   ```

### Issue: Profile fetch still fails

**Solution**:
1. Check if profile exists:
   ```sql
   SELECT * FROM public.profiles
   WHERE id = (SELECT id FROM auth.users WHERE email = 'loolazoola@gmail.com');
   ```
2. If no profile, create it:
   ```sql
   INSERT INTO public.profiles (id, full_name, phone_number, address, role, created_at, updated_at)
   SELECT id, NULL, NULL, NULL, 'user', created_at, NOW()
   FROM auth.users
   WHERE email = 'loolazoola@gmail.com'
   AND id NOT IN (SELECT id FROM public.profiles);
   ```
3. If profile exists but role is 'user', update it:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE id = (SELECT id FROM auth.users WHERE email = 'loolazoola@gmail.com');
   ```

---

## ✨ Summary

| Step | Action | Time |
|------|--------|------|
| 1 | Drop problematic policies | 1 min |
| 2 | Verify fix | 1 min |
| 3 | Restart dev server | 1 min |
| 4 | Test login | 2 min |
| **Total** | | **~5 minutes** |

---

**Version**: 1.0
**Created**: 2025-10-23
**Status**: Ready to Apply

