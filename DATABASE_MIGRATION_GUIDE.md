# Database Migration Guide - RKS #3 Event Web App

## 📋 Overview

This guide explains how to set up the Supabase PostgreSQL database for the RKS #3 Event Web App using the provided SQL migration files.

---

## 🚀 Quick Start

### Step 1: Access Supabase SQL Editor
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project: `brhxqawarrfjraqqdhrx`
3. Navigate to **SQL Editor** in the left sidebar
4. Click **New Query**

### Step 2: Run Migration 1 (Schema)
1. Copy the entire content of `migrations/001_create_initial_schema.sql`
2. Paste into the SQL Editor
3. Click **Run** (or press Ctrl+Enter)
4. Wait for completion (should take 10-30 seconds)
5. Verify: Check for success message at the bottom

### Step 3: Run Migration 2 (Seed Data)
1. Copy the entire content of `migrations/002_seed_data_and_functions.sql`
2. Paste into a new SQL query
3. Click **Run**
4. Wait for completion

### Step 4: Verify Installation
Run the verification queries (see section below)

---

## 📁 Migration Files

### 001_create_initial_schema.sql
**Purpose**: Creates all database tables, relationships, and RLS policies

**Contains**:
- ✅ 7 main tables (profiles, packages, addons, registrations, registration_addons, faqs, email_templates)
- ✅ Enums for user roles and registration status
- ✅ Foreign key relationships
- ✅ Indexes for performance
- ✅ Updated_at triggers
- ✅ Row-Level Security (RLS) policies
- ✅ Comments for documentation

**Size**: ~500 lines
**Execution Time**: 10-30 seconds

### 002_seed_data_and_functions.sql
**Purpose**: Populates initial data and creates helper functions

**Contains**:
- ✅ 5 sample packages
- ✅ 8 sample add-ons
- ✅ 8 sample FAQs
- ✅ 4 email templates
- ✅ 8 helper functions for common queries

**Size**: ~300 lines
**Execution Time**: 5-10 seconds

---

## 🔍 Verification Queries

Run these queries to verify the migration was successful:

### Check Tables Exist
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

**Expected Output**: 7 tables
- addons
- email_templates
- faqs
- packages
- profiles
- registration_addons
- registrations

### Check Packages
```sql
SELECT id, name, price, slots_available 
FROM public.packages 
ORDER BY price;
```

**Expected Output**: 5 packages (Basic, Family, Premium, Group, VIP)

### Check Add-ons
```sql
SELECT id, name, price 
FROM public.addons 
ORDER BY name;
```

**Expected Output**: 8 add-ons

### Check FAQs
```sql
SELECT id, question, "order" 
FROM public.faqs 
ORDER BY "order";
```

**Expected Output**: 8 FAQs

### Check Email Templates
```sql
SELECT id, template_name, subject 
FROM public.email_templates 
ORDER BY template_name;
```

**Expected Output**: 4 templates

### Check RLS is Enabled
```sql
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
ORDER BY tablename;
```

**Expected Output**: All tables should have `rowsecurity = true`

### Check Indexes
```sql
SELECT indexname 
FROM pg_indexes 
WHERE schemaname = 'public' 
ORDER BY indexname;
```

**Expected Output**: 10+ indexes

---

## 📊 Database Schema

### Tables Overview

#### profiles
- Stores user profile information
- Linked to Supabase Auth users
- Fields: id, full_name, phone_number, address, role, created_at, updated_at

#### packages
- Event package offerings
- Quota management (slots_available, slots_filled)
- Fields: id, name, price, description, max_persons, slots_available, slots_filled, created_at, updated_at

#### addons
- Additional package add-ons
- Fields: id, name, price, description, created_at, updated_at

#### registrations
- User registration records
- Status tracking (DRAFT, AWAITING_PAYMENT, etc.)
- Fields: id, user_id, package_id, status, participant_data, total_amount, payment_proof_url, qr_code_data, created_at, updated_at

#### registration_addons
- Many-to-many relationship between registrations and add-ons
- Fields: registration_id, addon_id, quantity, created_at

#### faqs
- Frequently asked questions
- Fields: id, question, answer, order, created_at, updated_at

#### email_templates
- Email notification templates
- Fields: id, template_name, subject, body, created_at, updated_at

---

## 🔐 Row-Level Security (RLS) Policies

### Profiles
- ✅ Users can read their own profile
- ✅ Admins can read all profiles
- ✅ Users can update their own profile
- ✅ Super admins can update any profile

### Packages
- ✅ Everyone can read packages
- ✅ Only admins can insert/update/delete packages

### Addons
- ✅ Everyone can read add-ons
- ✅ Only admins can insert/update/delete add-ons

### Registrations
- ✅ Users can read their own registrations
- ✅ Admins can read all registrations
- ✅ Users can insert/update their own registrations
- ✅ Admins can update any registration

### Registration Addons
- ✅ Users can manage add-ons for their registrations
- ✅ Admins can manage all registration add-ons

### FAQs
- ✅ Everyone can read FAQs
- ✅ Only admins can insert/update/delete FAQs

### Email Templates
- ✅ Only super admins can read/insert/update/delete email templates

---

## 🛠️ Helper Functions

The migration includes 8 helper functions:

1. **get_user_role(user_id)** - Get user's role
2. **is_admin(user_id)** - Check if user is admin
3. **is_super_admin(user_id)** - Check if user is super admin
4. **calculate_registration_total(registration_id)** - Calculate total with add-ons
5. **get_available_slots(package_id)** - Get available slots for package
6. **get_registration_count_by_status(status)** - Count registrations by status
7. **get_total_confirmed_revenue()** - Get total confirmed revenue
8. **get_user_registration_status(user_id)** - Get user's registration status

### Usage Example
```sql
-- Get user role
SELECT public.get_user_role('user-uuid-here');

-- Check if user is admin
SELECT public.is_admin('user-uuid-here');

-- Calculate registration total
SELECT public.calculate_registration_total('registration-uuid-here');

-- Get available slots
SELECT public.get_available_slots('package-uuid-here');
```

---

## 🔄 Enums

### user_role
- `user` - Regular user
- `admin` - Administrator
- `super_admin` - Super administrator

### registration_status
- `DRAFT` - Initial state
- `AWAITING_PAYMENT` - Waiting for payment
- `AWAITING_CONFIRMATION` - Waiting for admin confirmation
- `CONFIRMED` - Registration confirmed
- `PENDING` - Pending review
- `REJECTED` - Registration rejected

---

## 📝 Indexes

The migration creates 10 indexes for performance:

1. `idx_profiles_role` - For role-based queries
2. `idx_packages_name` - For package lookups
3. `idx_registrations_user_id` - For user registrations
4. `idx_registrations_package_id` - For package registrations
5. `idx_registrations_status` - For status filtering
6. `idx_registrations_created_at` - For date filtering
7. `idx_registration_addons_addon_id` - For add-on lookups
8. `idx_faqs_order` - For FAQ ordering
9. `idx_email_templates_name` - For template lookups

---

## ⚠️ Important Notes

### Before Running Migrations
- ✅ Ensure you have access to Supabase SQL Editor
- ✅ Backup your database if it has existing data
- ✅ Run migrations in order (001, then 002)

### After Running Migrations
- ✅ Verify all tables were created
- ✅ Test RLS policies with different user roles
- ✅ Confirm helper functions work correctly
- ✅ Check that indexes were created

### Troubleshooting

**Error: "relation already exists"**
- The table already exists
- Solution: Drop the table first or use `IF NOT EXISTS` (already included)

**Error: "permission denied"**
- You don't have sufficient permissions
- Solution: Use a role with admin privileges

**Error: "foreign key constraint failed"**
- Referenced table doesn't exist
- Solution: Ensure migration 001 ran successfully before 002

**RLS policies not working**
- Verify RLS is enabled: `ALTER TABLE table_name ENABLE ROW LEVEL SECURITY;`
- Check policy syntax in the migration file

---

## 🔄 Rollback Instructions

If you need to rollback the migration:

```sql
-- Drop all tables (WARNING: This deletes all data!)
DROP TABLE IF EXISTS public.registration_addons CASCADE;
DROP TABLE IF EXISTS public.registrations CASCADE;
DROP TABLE IF EXISTS public.email_templates CASCADE;
DROP TABLE IF EXISTS public.faqs CASCADE;
DROP TABLE IF EXISTS public.addons CASCADE;
DROP TABLE IF EXISTS public.packages CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Drop enums
DROP TYPE IF EXISTS registration_status CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;

-- Drop functions
DROP FUNCTION IF EXISTS public.update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS public.get_user_role(UUID) CASCADE;
DROP FUNCTION IF EXISTS public.is_admin(UUID) CASCADE;
DROP FUNCTION IF EXISTS public.is_super_admin(UUID) CASCADE;
DROP FUNCTION IF EXISTS public.calculate_registration_total(UUID) CASCADE;
DROP FUNCTION IF EXISTS public.get_available_slots(UUID) CASCADE;
DROP FUNCTION IF EXISTS public.get_registration_count_by_status(registration_status) CASCADE;
DROP FUNCTION IF EXISTS public.get_total_confirmed_revenue() CASCADE;
DROP FUNCTION IF EXISTS public.get_user_registration_status(UUID) CASCADE;
```

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the migration file comments
3. Consult [Supabase Documentation](https://supabase.com/docs)
4. Check [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

## ✅ Checklist

After running migrations:

- [ ] Migration 001 completed successfully
- [ ] Migration 002 completed successfully
- [ ] All 7 tables created
- [ ] All indexes created
- [ ] RLS enabled on all tables
- [ ] Sample data inserted (5 packages, 8 add-ons, 8 FAQs, 4 templates)
- [ ] Helper functions created
- [ ] Verification queries passed
- [ ] Database ready for development

---

**Status**: ✅ Ready for Migration
**Version**: 1.0
**Last Updated**: 2025-10-23

