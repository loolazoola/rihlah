# Database Quick Reference - RKS #3 Event Web App

## 🚀 Quick Start

### Migration Steps
1. Open Supabase SQL Editor
2. Run `migrations/001_create_initial_schema.sql`
3. Run `migrations/002_seed_data_and_functions.sql`
4. Verify with queries below

---

## 📊 Tables at a Glance

| Table | Purpose | Rows | Key Fields |
|-------|---------|------|-----------|
| profiles | User info | ~1000s | id, role, full_name |
| packages | Event packages | 5 | id, name, price, slots |
| addons | Add-ons | 8 | id, name, price |
| registrations | User registrations | ~1000s | id, user_id, status |
| registration_addons | Registration add-ons | ~1000s | registration_id, addon_id |
| faqs | FAQ items | 8 | id, question, order |
| email_templates | Email templates | 4 | id, template_name |

---

## 🔑 Key Columns

### Profiles
```
id (UUID) - User ID
role (user_role) - user, admin, super_admin
full_name (TEXT)
phone_number (TEXT)
address (TEXT)
```

### Packages
```
id (UUID)
name (TEXT)
price (NUMERIC)
slots_available (INTEGER)
slots_filled (INTEGER)
```

### Registrations
```
id (UUID)
user_id (UUID) - FK to profiles
package_id (UUID) - FK to packages
status (registration_status) - DRAFT, AWAITING_PAYMENT, etc.
total_amount (NUMERIC)
payment_proof_url (TEXT)
qr_code_data (TEXT)
```

---

## 📝 Common Queries

### Get User Profile
```sql
SELECT * FROM profiles WHERE id = auth.uid();
```

### Get User Registrations
```sql
SELECT r.*, p.name as package_name
FROM registrations r
JOIN packages p ON r.package_id = p.id
WHERE r.user_id = auth.uid()
ORDER BY r.created_at DESC;
```

### Get Registration with Add-ons
```sql
SELECT 
  r.id,
  r.total_amount,
  json_agg(json_build_object(
    'addon_name', a.name,
    'quantity', ra.quantity,
    'price', a.price
  )) as addons
FROM registrations r
LEFT JOIN registration_addons ra ON r.id = ra.registration_id
LEFT JOIN addons a ON ra.addon_id = a.id
WHERE r.id = 'registration-uuid'
GROUP BY r.id;
```

### Get All Packages with Available Slots
```sql
SELECT 
  id,
  name,
  price,
  slots_available - slots_filled as available_slots
FROM packages
WHERE slots_available > slots_filled
ORDER BY price;
```

### Get Registration Count by Status
```sql
SELECT 
  status,
  COUNT(*) as count
FROM registrations
GROUP BY status
ORDER BY count DESC;
```

### Get Total Confirmed Revenue
```sql
SELECT SUM(total_amount) as total_revenue
FROM registrations
WHERE status = 'CONFIRMED';
```

### Get All FAQs Ordered
```sql
SELECT question, answer
FROM faqs
ORDER BY "order" ASC;
```

### Get Email Template
```sql
SELECT subject, body
FROM email_templates
WHERE template_name = 'Registration Confirmed';
```

---

## 🔐 RLS Policies Summary

### Public Read Access
- packages (everyone)
- addons (everyone)
- faqs (everyone)

### User-Specific Access
- profiles (own profile)
- registrations (own registrations)
- registration_addons (own add-ons)

### Admin-Only Access
- packages (insert/update/delete)
- addons (insert/update/delete)
- faqs (insert/update/delete)
- registrations (read all, update all)

### Super Admin-Only Access
- email_templates (all operations)
- profiles (update any)

---

## 🛠️ Helper Functions

### Check User Role
```sql
SELECT public.get_user_role(auth.uid());
```

### Check if Admin
```sql
SELECT public.is_admin(auth.uid());
```

### Calculate Registration Total
```sql
SELECT public.calculate_registration_total('registration-uuid');
```

### Get Available Slots
```sql
SELECT public.get_available_slots('package-uuid');
```

### Get Registration Count by Status
```sql
SELECT public.get_registration_count_by_status('CONFIRMED');
```

### Get Total Revenue
```sql
SELECT public.get_total_confirmed_revenue();
```

### Get User Registration Status
```sql
SELECT public.get_user_registration_status(auth.uid());
```

---

## 📊 Status Values

```
DRAFT
AWAITING_PAYMENT
AWAITING_CONFIRMATION
CONFIRMED
PENDING
REJECTED
```

---

## 👥 User Roles

```
user - Regular user
admin - Administrator
super_admin - Super administrator
```

---

## 🔍 Useful Indexes

```
idx_profiles_role
idx_packages_name
idx_registrations_user_id
idx_registrations_package_id
idx_registrations_status
idx_registrations_created_at
idx_registration_addons_addon_id
idx_faqs_order
idx_email_templates_name
```

---

## ⚡ Performance Tips

1. **Use indexes** for filtering by status, user_id, package_id
2. **Use helper functions** for complex calculations
3. **Leverage RLS** for automatic data filtering
4. **Use JSONB** for flexible participant data
5. **Batch operations** when possible

---

## 🔄 Common Operations

### Create Registration
```sql
INSERT INTO registrations (user_id, package_id, status, total_amount)
VALUES (auth.uid(), 'package-uuid', 'DRAFT', 500000)
RETURNING *;
```

### Update Registration Status
```sql
UPDATE registrations
SET status = 'AWAITING_PAYMENT'
WHERE id = 'registration-uuid' AND user_id = auth.uid();
```

### Add Add-on to Registration
```sql
INSERT INTO registration_addons (registration_id, addon_id, quantity)
VALUES ('registration-uuid', 'addon-uuid', 1)
ON CONFLICT DO NOTHING;
```

### Update Package Slots
```sql
UPDATE packages
SET slots_filled = slots_filled + 1
WHERE id = 'package-uuid' AND slots_filled < slots_available;
```

---

## 🐛 Debugging

### Check RLS Enabled
```sql
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';
```

### Check Policies
```sql
SELECT policyname, tablename, permissive, roles, qual
FROM pg_policies
WHERE schemaname = 'public';
```

### Check Triggers
```sql
SELECT trigger_name, event_manipulation, event_object_table
FROM information_schema.triggers
WHERE trigger_schema = 'public';
```

---

## 📞 File Locations

| File | Purpose |
|------|---------|
| migrations/001_create_initial_schema.sql | Main schema |
| migrations/002_seed_data_and_functions.sql | Seed data & functions |
| DATABASE_MIGRATION_GUIDE.md | Migration instructions |
| DATABASE_SCHEMA_DOCUMENTATION.md | Detailed schema docs |
| DATABASE_QUICK_REFERENCE.md | This file |

---

## ✅ Verification Checklist

- [ ] All 7 tables created
- [ ] All indexes created
- [ ] RLS enabled on all tables
- [ ] Sample data inserted
- [ ] Helper functions working
- [ ] Triggers active
- [ ] Enums defined

---

**Version**: 1.0
**Last Updated**: 2025-10-23
**Status**: Production Ready

