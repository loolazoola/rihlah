# Admin Operations Quick Reference

## 🔍 Find Users

### Find All Users
```sql
SELECT id, email, created_at FROM auth.users ORDER BY created_at;
```

### Find User by Email
```sql
SELECT id, email, created_at FROM auth.users WHERE email = 'user@example.com';
```

### Find First Registered User
```sql
SELECT id, email, created_at FROM auth.users ORDER BY created_at ASC LIMIT 1;
```

### Find Users with Profile Info
```sql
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

## 👥 View Roles

### View All Admins
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role IN ('admin', 'super_admin')
ORDER BY p.created_at;
```

### View All Regular Users
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role = 'user'
ORDER BY p.created_at;
```

### View User Count by Role
```sql
SELECT 
  role,
  COUNT(*) as count
FROM public.profiles
GROUP BY role
ORDER BY count DESC;
```

### View Specific User's Role
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE u.email = 'user@example.com';
```

---

## ✏️ Update Roles

### Promote User to Admin (by Email)
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'user@example.com'
  LIMIT 1
);
```

### Promote User to Admin (by ID)
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
```

### Promote User to Super Admin
```sql
UPDATE public.profiles
SET role = 'super_admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'user@example.com'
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

### Remove All Admins (Keep Super Admins)
```sql
UPDATE public.profiles
SET role = 'user'
WHERE role = 'admin';
```

### Reset All Users to Regular Role
```sql
UPDATE public.profiles
SET role = 'user';
```

---

## 🔐 Verify Changes

### Verify Admin Was Set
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

### Verify Role Change
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role,
  p.updated_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE u.email = 'user@example.com';
```

### Count Admins
```sql
SELECT COUNT(*) as admin_count
FROM public.profiles
WHERE role IN ('admin', 'super_admin');
```

---

## 📊 Admin Statistics

### Users by Role
```sql
SELECT 
  role,
  COUNT(*) as count
FROM public.profiles
GROUP BY role
ORDER BY count DESC;
```

### Admin Activity (Last Updated)
```sql
SELECT 
  p.id,
  u.email,
  p.full_name,
  p.role,
  p.updated_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role IN ('admin', 'super_admin')
ORDER BY p.updated_at DESC;
```

### User Registration Timeline
```sql
SELECT 
  DATE(u.created_at) as registration_date,
  COUNT(*) as user_count,
  SUM(CASE WHEN p.role = 'admin' THEN 1 ELSE 0 END) as admin_count
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
GROUP BY DATE(u.created_at)
ORDER BY registration_date DESC;
```

---

## 🔄 Batch Operations

### Promote First N Users to Admin
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
  SELECT id FROM auth.users
  ORDER BY created_at ASC
  LIMIT 5
);
```

### Promote Users Registered After Date
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
  SELECT id FROM auth.users
  WHERE created_at > '2025-01-01'
);
```

### Promote Users by Email Domain
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
  SELECT id FROM auth.users
  WHERE email LIKE '%@company.com'
);
```

---

## 🛡️ Safety Checks

### Check Before Promoting
```sql
-- Run this before promoting a user
SELECT 
  u.id,
  u.email,
  p.full_name,
  p.role,
  u.created_at,
  u.last_sign_in_at
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE u.email = 'user@example.com';
```

### Verify No Duplicate Admins
```sql
SELECT 
  u.email,
  COUNT(*) as count
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role = 'admin'
GROUP BY u.email
HAVING COUNT(*) > 1;
```

### Check for Orphaned Profiles
```sql
SELECT 
  p.id,
  p.full_name,
  p.role
FROM public.profiles p
LEFT JOIN auth.users u ON p.id = u.id
WHERE u.id IS NULL;
```

---

## 🔙 Rollback Operations

### Revert Single User
```sql
UPDATE public.profiles
SET role = 'user'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'admin@example.com'
  LIMIT 1
);
```

### Revert All Admins to Users
```sql
UPDATE public.profiles
SET role = 'user'
WHERE role = 'admin';
```

### Revert All Changes (Reset to Original)
```sql
UPDATE public.profiles
SET role = 'user';
```

---

## 📋 Common Workflows

### Workflow 1: Set Initial Admin
```sql
-- 1. Find users
SELECT id, email FROM auth.users ORDER BY created_at;

-- 2. Promote first user
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  ORDER BY created_at ASC
  LIMIT 1
);

-- 3. Verify
SELECT p.id, u.email, p.role
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role = 'admin';
```

### Workflow 2: Add Multiple Admins
```sql
-- 1. Promote specific users
UPDATE public.profiles
SET role = 'admin'
WHERE id IN (
  SELECT id FROM auth.users
  WHERE email IN ('admin1@example.com', 'admin2@example.com')
);

-- 2. Verify
SELECT COUNT(*) FROM public.profiles WHERE role = 'admin';
```

### Workflow 3: Audit Admin Access
```sql
-- 1. View all admins
SELECT u.email, p.full_name, p.role, u.last_sign_in_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role IN ('admin', 'super_admin')
ORDER BY u.last_sign_in_at DESC;

-- 2. Check for inactive admins
SELECT u.email, u.last_sign_in_at
FROM public.profiles p
JOIN auth.users u ON p.id = u.id
WHERE p.role IN ('admin', 'super_admin')
AND u.last_sign_in_at < NOW() - INTERVAL '30 days';
```

---

## 🎯 Quick Copy-Paste Commands

### Set Admin by Email
```sql
UPDATE public.profiles SET role = 'admin' WHERE id = (SELECT id FROM auth.users WHERE email = 'EMAIL_HERE' LIMIT 1);
```

### Set Admin by ID
```sql
UPDATE public.profiles SET role = 'admin' WHERE id = 'ID_HERE';
```

### View All Admins
```sql
SELECT u.email, p.full_name, p.role FROM public.profiles p JOIN auth.users u ON p.id = u.id WHERE p.role IN ('admin', 'super_admin');
```

### Verify Admin
```sql
SELECT p.id, u.email, p.role FROM public.profiles p JOIN auth.users u ON p.id = u.id WHERE u.email = 'EMAIL_HERE';
```

---

**Version**: 1.0
**Created**: 2025-10-23
**Status**: Ready to Use
**Compatibility**: Supabase PostgreSQL 14+

