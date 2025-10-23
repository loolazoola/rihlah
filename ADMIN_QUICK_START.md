# Admin Setup - Quick Start Card

## ⚡ 5-Minute Setup

### 1️⃣ Find Your User (1 min)
```sql
SELECT id, email, created_at FROM auth.users ORDER BY created_at;
```
Copy the email address you want to make admin.

### 2️⃣ Edit Migration File (1 min)
Open: `migrations/003_set_initial_admin.sql`

Find this line:
```sql
WHERE email = 'admin@example.com'
```

Replace `'admin@example.com'` with your email:
```sql
WHERE email = 'your-email@example.com'
```

### 3️⃣ Run Migration (1 min)
1. Open Supabase SQL Editor
2. Copy entire migration file
3. Paste into SQL Editor
4. Click "Run"

### 4️⃣ Verify (1 min)
```sql
SELECT p.id, u.email, p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role = 'admin';
```

Expected: Your email with role = 'admin'

### 5️⃣ Done! ✅
Your user is now an admin!

---

## 🎯 Three Options

### Option A: By Email ⭐ RECOMMENDED
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'your-email@example.com'
  LIMIT 1
);
```

### Option B: By User ID
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'your-user-id-here';
```

### Option C: First Registered User
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  ORDER BY created_at ASC
  LIMIT 1
);
```

---

## 🔍 Quick Queries

### Find All Users
```sql
SELECT id, email, created_at FROM auth.users ORDER BY created_at;
```

### View All Admins
```sql
SELECT u.email, p.full_name, p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role IN ('admin', 'super_admin');
```

### Check User's Role
```sql
SELECT p.id, u.email, p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE u.email = 'your-email@example.com';
```

### Count Admins
```sql
SELECT COUNT(*) as admin_count
FROM public.profiles
WHERE role IN ('admin', 'super_admin');
```

---

## 🔄 Common Tasks

### Add Another Admin
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'another-admin@example.com'
  LIMIT 1
);
```

### Remove Admin (Revert to User)
```sql
UPDATE public.profiles
SET role = 'user'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'admin@example.com'
  LIMIT 1
);
```

### Promote to Super Admin
```sql
UPDATE public.profiles
SET role = 'super_admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'admin@example.com'
  LIMIT 1
);
```

---

## 📋 Checklist

- [ ] Found user email
- [ ] Edited migration file
- [ ] Replaced placeholder
- [ ] Opened Supabase SQL Editor
- [ ] Copied migration file
- [ ] Pasted into SQL Editor
- [ ] Clicked Run
- [ ] Ran verification query
- [ ] Confirmed admin role
- [ ] Done! ✅

---

## ⚠️ Important

✅ Replace `'admin@example.com'` with ACTUAL email
✅ User must exist in auth.users first
✅ Run verification query to confirm
✅ Can be reversed with rollback query

---

## 🆘 Troubleshooting

### "No rows updated"
→ Email not found. Check spelling and run user discovery query.

### "Multiple rows updated"
→ Unlikely. Use user ID instead of email.

### Admin not showing
→ Refresh page or clear browser cache.

### Can't find user
→ User hasn't registered yet. Create test user first.

---

## 📚 Full Documentation

- **ADMIN_SETUP_GUIDE.md** - Complete guide
- **ADMIN_OPERATIONS_REFERENCE.md** - All queries
- **ADMIN_MIGRATION_SUMMARY.md** - Full summary

---

## 🚀 You're Ready!

1. Find your email
2. Edit migration file
3. Run in Supabase
4. Verify
5. Done! ✅

**Time needed**: 5 minutes
**Difficulty**: Easy
**Status**: Ready to go!

---

**Version**: 1.0
**Created**: 2025-10-23
**Status**: Production Ready

