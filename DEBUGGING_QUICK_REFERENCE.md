# Debugging Quick Reference Card

## 🚀 Quick Start (5 minutes)

### 1. Restart Everything
```bash
Ctrl+C                    # Stop dev server
npm run dev              # Restart dev server
Ctrl+Shift+Delete        # Clear browser cache
Refresh page             # F5
```

### 2. Open Console
```
F12 → Console tab
```

### 3. Test Header Buttons
- Click "Sign In" → Check console for `[Header] Sign In button clicked`
- Click "Register" → Check console for `[Header] Register button clicked`
- Modal should show correct form

### 4. Test Admin Login
- Click "Sign In"
- Enter: `loolazoola@gmail.com`
- Enter password
- Watch console for logs
- Should redirect to `/admin/dashboard`

---

## 📊 Console Log Patterns

### ✅ Successful Sign In Button Click
```
[Header] Sign In button clicked
[Header] authMode set to: signin
[Header] authModalOpen set to: true
[AuthModal] initialMode changed: signin
[AuthModal] Modal state changed: { isOpen: true, mode: 'signin', ... }
```

### ✅ Successful Register Button Click
```
[Header] Register button clicked
[Header] authMode set to: signup
[Header] authModalOpen set to: true
[AuthModal] initialMode changed: signup
[AuthModal] Modal state changed: { isOpen: true, mode: 'signup', ... }
```

### ✅ Successful Admin Login
```
[AuthContext] signIn successful
[AuthContext] Auth state changed: { event: 'SIGNED_IN', user: 'loolazoola@gmail.com' }
[AuthContext] Fetching profile after auth state change for user: [id]
[AuthContext] Profile fetched successfully: { role: 'admin', ... }
[AuthModal] Redirecting to admin dashboard
```

### ❌ Both Buttons Open Sign In
```
[Header] Register button clicked
[Header] authMode set to: signup
[AuthModal] initialMode changed: signin  ← WRONG!
```
**Fix**: Hard refresh (Ctrl+Shift+R)

### ❌ Admin Redirected to Home
```
[AuthContext] Profile fetched successfully: { role: 'user', ... }
[AuthModal] Redirecting to home page
```
**Fix**: Update profile role to 'admin' in database

### ❌ Profile Not Found
```
[AuthContext] Error fetching profile: { code: 'PGRST116', ... }
[AuthContext] Profile not found (PGRST116), creating default profile...
```
**Fix**: Create profile in database

### ❌ Permission Error
```
[AuthContext] Error fetching profile: { code: 'PGRST403', status: 403, ... }
[AuthContext] Permission denied (PGRST403), attempting to create default profile...
```
**Fix**: Check RLS policies in Supabase

---

## 🗄️ Database Queries

### Check Profile Exists
```sql
SELECT * FROM public.profiles
WHERE id = (SELECT id FROM auth.users WHERE email = 'loolazoola@gmail.com');
```

### Create Profile
```sql
INSERT INTO public.profiles (id, full_name, phone_number, address, role, created_at, updated_at)
SELECT id, NULL, NULL, NULL, 'user', created_at, NOW()
FROM auth.users
WHERE email = 'loolazoola@gmail.com'
AND id NOT IN (SELECT id FROM public.profiles);
```

### Set Admin Role
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (SELECT id FROM auth.users WHERE email = 'loolazoola@gmail.com');
```

### Verify Fix
```sql
SELECT u.email, p.role FROM auth.users u
JOIN public.profiles p ON u.id = p.id
WHERE u.email = 'loolazoola@gmail.com';
```

---

## 🔍 Network Tab Checks

1. Open DevTools (F12)
2. Click "Network" tab
3. Try login
4. Look for:
   - `auth/v1/token` → Should be 200
   - `rest/v1/profiles` → Should be 200

**If `rest/v1/profiles` is 403**: RLS policy issue
**If `rest/v1/profiles` is 404**: Profile doesn't exist

---

## 🎯 Issue Resolution Map

| Issue | Console Shows | Fix |
|-------|---------------|-----|
| Both buttons open sign-in | `initialMode changed: signin` for both | Hard refresh (Ctrl+Shift+R) |
| Admin redirected to home | `role: 'user'` in profile | Update role to 'admin' in DB |
| Profile not found | `PGRST116` error | Create profile in DB |
| Permission error | `PGRST403` error | Check RLS policies |
| Modal shows wrong form | `mode: 'signin'` when should be `'signup'` | Hard refresh |

---

## 📋 Debugging Checklist

- [ ] Restarted dev server
- [ ] Cleared browser cache
- [ ] Opened console (F12)
- [ ] Tested Sign In button
- [ ] Tested Register button
- [ ] Checked database profile exists
- [ ] Checked profile role is 'admin'
- [ ] Tested admin login
- [ ] Verified console logs match expected
- [ ] Verified redirect works

---

## 🆘 Still Having Issues?

1. **Screenshot console output**
2. **Note exact error messages**
3. **Run database queries**
4. **Compare with patterns above**
5. **Check error codes** (PGRST116, PGRST403, etc.)

---

## 📚 Full Documentation

See `COMPREHENSIVE_DEBUGGING_GUIDE.md` for detailed step-by-step instructions.

---

**Version**: 1.0
**Created**: 2025-10-23
**Status**: Ready to Use

