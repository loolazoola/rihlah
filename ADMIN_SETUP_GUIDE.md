# Admin User Setup Guide - RKS #3 Event Web App

## 📋 Overview

This guide explains how to set up an initial admin user in your Supabase database using the migration file `migrations/003_set_initial_admin.sql`.

---

## 🚀 Quick Start (3 Steps)

### Step 1: Find Your User ID or Email
```sql
-- Run this in Supabase SQL Editor to see all users:
SELECT id, email, created_at FROM auth.users ORDER BY created_at;
```

### Step 2: Update the Migration File
Edit `migrations/003_set_initial_admin.sql` and replace:
```sql
WHERE email = 'admin@example.com'
```
with your actual email address.

### Step 3: Run the Migration
1. Open Supabase SQL Editor
2. Copy the migration file content
3. Paste and click Run
4. Verify with the verification query

---

## 📝 Three Options Explained

### Option A: By Email Address (RECOMMENDED)
**Best for**: Most users, easier to remember

**How to use**:
1. Find the user's email from the query above
2. Replace `'admin@example.com'` with the actual email
3. Run the migration

**Example**:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'john@example.com'
  LIMIT 1
);
```

**Advantages**:
✅ Easy to remember
✅ Human-readable
✅ Works even if user ID changes
✅ Safe - email is unique

---

### Option B: By User ID
**Best for**: Automation, scripting

**How to use**:
1. Find the user ID from the query above
2. Replace `'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'` with the actual ID
3. Uncomment the Option B section
4. Comment out Option A
5. Run the migration

**Example**:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = '550e8400-e29b-41d4-a716-446655440000';
```

**Advantages**:
✅ Direct and fast
✅ No subquery needed
✅ Good for automation

---

### Option C: First Registered User
**Best for**: Initial setup, first admin

**How to use**:
1. Uncomment the Option C section
2. Comment out Option A
3. Run the migration

**Example**:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  ORDER BY created_at ASC
  LIMIT 1
);
```

**Advantages**:
✅ No need to find user info
✅ Automatic selection
✅ Good for initial setup

---

## 🔍 Finding User Information

### Method 1: Supabase Dashboard
1. Go to https://app.supabase.com
2. Select your project
3. Click "Authentication" → "Users"
4. View all registered users with their emails

### Method 2: SQL Query
```sql
-- See all users with their details
SELECT 
  id,
  email,
  created_at,
  last_sign_in_at
FROM auth.users
ORDER BY created_at;
```

### Method 3: SQL Query with Profile Info
```sql
-- See users with their profile information
SELECT 
  u.id,
  u.email,
  p.full_name,
  p.role,
  u.created_at
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
ORDER BY u.created_at;
```

---

## ✅ Step-by-Step Instructions

### Step 1: Prepare
- [ ] Open Supabase SQL Editor
- [ ] Run the user discovery query
- [ ] Note the email or ID of the user to promote

### Step 2: Edit Migration File
- [ ] Open `migrations/003_set_initial_admin.sql`
- [ ] Find the email/ID placeholder
- [ ] Replace with actual user information
- [ ] Save the file

### Step 3: Run Migration
- [ ] Copy the migration file content
- [ ] Paste into Supabase SQL Editor
- [ ] Click "Run"
- [ ] Wait for completion

### Step 4: Verify
- [ ] Run the verification query
- [ ] Confirm the user has role = 'admin'
- [ ] Check that only one user is admin (or as intended)

---

## 🔐 Verification Queries

### Check if Admin Was Set
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role,
  p.created_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role = 'admin'
ORDER BY p.created_at;
```

**Expected Result**: At least one user with `role = 'admin'`

### View All Admins
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role,
  p.created_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role IN ('admin', 'super_admin')
ORDER BY p.created_at;
```

### View All Users with Roles
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role,
  p.created_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
ORDER BY p.role DESC, p.created_at;
```

---

## 🔄 Rollback Instructions

### Revert Admin to Regular User
```sql
UPDATE public.profiles
SET role = 'user'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'admin@example.com'
  LIMIT 1
);
```

Replace `'admin@example.com'` with the actual email address.

### Verify Rollback
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE u.email = 'admin@example.com';
```

---

## 🛠️ Additional Admin Management

### Promote to Super Admin
```sql
UPDATE public.profiles
SET role = 'super_admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'superadmin@example.com'
  LIMIT 1
);
```

### Demote Admin to User
```sql
UPDATE public.profiles
SET role = 'user'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'admin@example.com'
  LIMIT 1
);
```

### Promote Multiple Users to Admin
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
  SELECT id FROM auth.users
  WHERE email IN ('admin1@example.com', 'admin2@example.com')
);
```

### Remove All Admins (Except Super Admin)
```sql
UPDATE public.profiles
SET role = 'user'
WHERE role = 'admin';
```

---

## 📊 User Roles Explained

| Role | Permissions | Use Case |
|------|-------------|----------|
| user | Read own data, create registrations | Regular users |
| admin | Read all data, manage packages/addons/FAQs | Event administrators |
| super_admin | Full access including email templates | System administrators |

---

## ⚠️ Important Notes

### Before Running
- ✅ Ensure the user exists in `auth.users`
- ✅ Verify the email/ID is correct
- ✅ Have a backup of your database
- ✅ Test in development first

### During Running
- ✅ Wait for the query to complete
- ✅ Check for error messages
- ✅ Do not close the browser tab

### After Running
- ✅ Run verification query
- ✅ Confirm the admin was set
- ✅ Test admin functionality
- ✅ Document the admin user

---

## 🐛 Troubleshooting

### Error: "No rows updated"
**Cause**: Email address not found or incorrect
**Solution**: 
1. Run the user discovery query
2. Verify the email is correct
3. Check for typos or extra spaces

### Error: "Multiple rows updated"
**Cause**: Multiple users with same email (unlikely)
**Solution**: Use user ID instead of email

### Admin Not Showing in Dashboard
**Cause**: Cache or session issue
**Solution**:
1. Refresh the page
2. Log out and log back in
3. Clear browser cache

### Can't Find User ID
**Cause**: User hasn't registered yet
**Solution**:
1. Create a test user first
2. Then run the migration
3. Or use Option C to promote first user

---

## 📋 Checklist

- [ ] Found the user to promote
- [ ] Edited the migration file
- [ ] Replaced placeholder with actual email/ID
- [ ] Opened Supabase SQL Editor
- [ ] Copied migration file content
- [ ] Pasted into SQL Editor
- [ ] Clicked Run
- [ ] Ran verification query
- [ ] Confirmed admin was set
- [ ] Tested admin functionality

---

## 🎯 Next Steps

1. **Set Initial Admin** - Run this migration
2. **Test Admin Access** - Verify admin can manage packages/FAQs
3. **Create More Admins** - Promote other users if needed
4. **Setup Email Templates** - Configure email notifications
5. **Deploy to Production** - Run migration on production database

---

## 📞 Support

### Common Questions

**Q: Can I have multiple admins?**
A: Yes! Run the migration multiple times with different emails.

**Q: Can I change a user's role later?**
A: Yes! Use the additional admin management queries.

**Q: What's the difference between admin and super_admin?**
A: Super admins can manage email templates. Admins cannot.

**Q: Can I undo this change?**
A: Yes! Use the rollback instructions above.

---

## 📚 Related Files

- `migrations/001_create_initial_schema.sql` - Database schema
- `migrations/002_seed_data_and_functions.sql` - Sample data
- `migrations/003_set_initial_admin.sql` - This migration
- `DATABASE_SCHEMA_DOCUMENTATION.md` - Schema reference
- `DATABASE_QUICK_REFERENCE.md` - Quick queries

---

**Version**: 1.0
**Created**: 2025-10-23
**Status**: Ready to Use
**Compatibility**: Supabase PostgreSQL 14+

