# Authentication Issues - Action Plan

## 🎯 Overview

Two authentication issues have been identified and partially fixed:

1. **Issue 1**: Header buttons not working correctly
   - **Status**: ✅ Code is correct
   - **Action**: Clear browser cache

2. **Issue 2**: Admin redirected to home instead of dashboard
   - **Status**: ⚠️ Code improved, database verification needed
   - **Action**: Verify database and apply fixes

---

## 📋 Step-by-Step Action Plan

### Phase 1: Code Verification (Already Done ✅)

**What was done**:
- ✅ Verified header component is correct
- ✅ Enhanced error logging in auth context
- ✅ Improved redirect logic in auth modal
- ✅ Added permission error handling

**Files modified**:
- `lib/auth-context.tsx` - Enhanced error logging
- `components/auth-modal.tsx` - Improved redirect logic

---

### Phase 2: Browser Cache Cleanup (5 minutes)

**Step 1**: Clear browser cache
```
Windows/Linux: Ctrl+Shift+Delete
Mac: Cmd+Shift+Delete
```

**Step 2**: Select options
- ☑️ Cookies and other site data
- ☑️ Cached images and files

**Step 3**: Click "Clear data"

**Step 4**: Refresh page
- Go to `http://localhost:3000` (or `http://localhost:3001`)

---

### Phase 3: Database Verification (5 minutes)

**Step 1**: Open Supabase Dashboard
- Go to https://app.supabase.com
- Select your project

**Step 2**: Open SQL Editor
- Click "SQL Editor"
- Click "New Query"

**Step 3**: Run diagnostic query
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

**Step 4**: Check results
- **If profile_id is NULL**: Profile doesn't exist → Go to Phase 4A
- **If role is 'user'**: Role is not admin → Go to Phase 4B
- **If role is 'admin'**: Everything is correct → Go to Phase 5

---

### Phase 4A: Create Missing Profile (If Needed)

**Only run if profile_id is NULL**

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

**Expected result**: "Success. 1 row inserted"

---

### Phase 4B: Set Admin Role (If Needed)

**Only run if role is 'user'**

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'loolazoola@gmail.com'
);
```

**Expected result**: "Success. 1 row updated"

---

### Phase 5: Verify Fixes

**Run verification query**:
```sql
SELECT 
  u.email,
  p.role,
  p.created_at
FROM auth.users u
JOIN public.profiles p ON u.id = p.id
WHERE u.email = 'loolazoola@gmail.com';
```

**Expected result**:
- One row
- `email` = 'loolazoola@gmail.com'
- `role` = 'admin'

---

### Phase 6: Test Authentication Flow (5 minutes)

**Test 1: Header Buttons**
1. Refresh page
2. Click "Sign In" button
3. Modal should show "Sign In" form
4. Click "Sign Up" link
5. Modal should show "Create Account" form
6. Click "Sign In" link
7. Modal should show "Sign In" form again

**Test 2: Admin Login**
1. Click "Sign In" button
2. Enter: `loolazoola@gmail.com`
3. Enter password
4. Open browser console (F12)
5. Watch for logs:
   - `Redirecting after successful login: { isAdmin: true, ... }`
   - `Redirecting to admin dashboard`
6. Should be redirected to `/admin/dashboard`

**Test 3: Regular User Login**
1. Create new account or use non-admin account
2. Login
3. Watch for logs:
   - `Redirecting after successful login: { isAdmin: false, ... }`
   - `Redirecting to home page`
4. Should be redirected to `/`

---

## 🔍 Troubleshooting

### Issue: Still seeing "Error fetching profile"

**Solution**:
1. Check browser console (F12)
2. Look for error code (PGRST116, PGRST403, etc.)
3. Run diagnostic query to verify profile exists
4. Check if role is 'admin'
5. Apply Phase 4A or 4B fixes

### Issue: Still redirected to home after admin login

**Solution**:
1. Check browser console for logs
2. Look for: `Redirecting after successful login: { isAdmin: ... }`
3. If `isAdmin: false`, then role is not 'admin'
4. Run Phase 4B to set admin role
5. Clear browser cache
6. Try login again

### Issue: Header buttons still not working

**Solution**:
1. Clear browser cache completely
2. Close browser completely
3. Reopen browser
4. Go to `http://localhost:3000`
5. Try buttons again

---

## 📊 Expected Console Logs

### Successful Admin Login
```
Redirecting after successful login: { isAdmin: true, profile: {...} }
Redirecting to admin dashboard
```

### Successful Regular User Login
```
Redirecting after successful login: { isAdmin: false, profile: {...} }
Redirecting to home page
```

### Profile Creation
```
Profile not found, creating default profile for user: [user-id]
Default profile created successfully for user: [user-id] {...}
```

### Permission Error
```
Error fetching profile: {
  code: "PGRST403",
  message: "new row violates row-level security policy",
  status: 403
}
Permission denied, attempting to create default profile for user: [user-id]
```

---

## ✅ Completion Checklist

- [ ] Phase 1: Code verification (✅ Done)
- [ ] Phase 2: Clear browser cache
- [ ] Phase 3: Run diagnostic query
- [ ] Phase 4A: Create profile if needed
- [ ] Phase 4B: Set admin role if needed
- [ ] Phase 5: Verify fixes
- [ ] Phase 6: Test authentication flow
- [ ] All tests passing
- [ ] No console errors

---

## 📚 Documentation

- `AUTHENTICATION_ISSUES_DIAGNOSTIC.md` - Complete diagnostic guide
- `QUICK_AUTH_FIX.md` - Quick action steps
- `AUTHENTICATION_FIXES_SUMMARY.md` - Technical summary
- `AUTHENTICATION_ACTION_PLAN.md` - This file

---

## 🚀 Summary

**Total Time**: ~15 minutes
- Phase 1: ✅ Done (code changes)
- Phase 2: 5 minutes (cache cleanup)
- Phase 3: 2 minutes (database check)
- Phase 4: 2 minutes (apply fixes if needed)
- Phase 5: 1 minute (verify)
- Phase 6: 5 minutes (test)

**Status**: Ready to execute
**Next Action**: Start with Phase 2 (clear browser cache)

