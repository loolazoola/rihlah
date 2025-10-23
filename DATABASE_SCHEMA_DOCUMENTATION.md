# Database Schema Documentation - RKS #3 Event Web App

## 📊 Complete Schema Reference

---

## 1. PROFILES TABLE

**Purpose**: Stores user profile information linked to Supabase Auth

**Table Name**: `public.profiles`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, FK → auth.users.id | User ID (linked to Supabase Auth) |
| full_name | TEXT | - | User's full name |
| phone_number | TEXT | - | User's phone number |
| address | TEXT | - | User's address |
| role | user_role | NOT NULL, DEFAULT 'user' | User role (user, admin, super_admin) |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record update timestamp |

### Indexes
- `idx_profiles_role` - For role-based queries

### RLS Policies
- Users can read their own profile
- Admins can read all profiles
- Users can update their own profile
- Super admins can update any profile

### Example Query
```sql
SELECT * FROM public.profiles WHERE id = auth.uid();
```

---

## 2. PACKAGES TABLE

**Purpose**: Stores event package offerings with quota management

**Table Name**: `public.packages`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | Package ID |
| name | TEXT | NOT NULL | Package name |
| price | NUMERIC(10,2) | NOT NULL, CHECK >= 0 | Package price |
| description | TEXT | - | Package description |
| max_persons | INTEGER | NOT NULL, CHECK > 0 | Maximum persons per package |
| slots_available | INTEGER | NOT NULL, CHECK >= 0 | Total available slots |
| slots_filled | INTEGER | NOT NULL, DEFAULT 0, CHECK >= 0 | Currently filled slots |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record update timestamp |

### Constraints
- `valid_slots`: slots_filled <= slots_available

### Indexes
- `idx_packages_name` - For package lookups

### RLS Policies
- Everyone can read packages
- Only admins can insert/update/delete packages

### Example Query
```sql
SELECT * FROM public.packages WHERE slots_available > slots_filled;
```

---

## 3. ADDONS TABLE

**Purpose**: Stores additional package add-ons

**Table Name**: `public.addons`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | Add-on ID |
| name | TEXT | NOT NULL | Add-on name |
| price | NUMERIC(10,2) | NOT NULL, CHECK >= 0 | Add-on price |
| description | TEXT | - | Add-on description |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record update timestamp |

### RLS Policies
- Everyone can read add-ons
- Only admins can insert/update/delete add-ons

### Example Query
```sql
SELECT * FROM public.addons ORDER BY name;
```

---

## 4. REGISTRATIONS TABLE

**Purpose**: Stores user registration records with status tracking

**Table Name**: `public.registrations`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | Registration ID |
| user_id | UUID | NOT NULL, FK → profiles.id | User ID |
| package_id | UUID | NOT NULL, FK → packages.id | Selected package ID |
| status | registration_status | NOT NULL, DEFAULT 'DRAFT' | Registration status |
| participant_data | JSONB | - | JSON data of participants |
| total_amount | NUMERIC(10,2) | NOT NULL, CHECK >= 0 | Total amount due |
| payment_proof_url | TEXT | - | URL to payment proof file |
| qr_code_data | TEXT | - | QR code data for check-in |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record update timestamp |

### Indexes
- `idx_registrations_user_id` - For user registrations
- `idx_registrations_package_id` - For package registrations
- `idx_registrations_status` - For status filtering
- `idx_registrations_created_at` - For date filtering

### RLS Policies
- Users can read their own registrations
- Admins can read all registrations
- Users can insert/update their own registrations
- Admins can update any registration

### Status Values
- `DRAFT` - Initial state
- `AWAITING_PAYMENT` - Waiting for payment
- `AWAITING_CONFIRMATION` - Waiting for admin confirmation
- `CONFIRMED` - Registration confirmed
- `PENDING` - Pending review
- `REJECTED` - Registration rejected

### Example Query
```sql
SELECT * FROM public.registrations 
WHERE user_id = auth.uid() 
ORDER BY created_at DESC;
```

---

## 5. REGISTRATION_ADDONS TABLE

**Purpose**: Many-to-many relationship between registrations and add-ons

**Table Name**: `public.registration_addons`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| registration_id | UUID | PK, FK → registrations.id | Registration ID |
| addon_id | UUID | PK, FK → addons.id | Add-on ID |
| quantity | INTEGER | NOT NULL, DEFAULT 1, CHECK > 0 | Quantity of add-on |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |

### Primary Key
- Composite: (registration_id, addon_id)

### Indexes
- `idx_registration_addons_addon_id` - For add-on lookups

### RLS Policies
- Users can manage add-ons for their registrations
- Admins can manage all registration add-ons

### Example Query
```sql
SELECT a.name, ra.quantity, a.price * ra.quantity as total
FROM public.registration_addons ra
JOIN public.addons a ON ra.addon_id = a.id
WHERE ra.registration_id = 'registration-uuid';
```

---

## 6. FAQS TABLE

**Purpose**: Stores frequently asked questions

**Table Name**: `public.faqs`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | FAQ ID |
| question | TEXT | NOT NULL | FAQ question |
| answer | TEXT | NOT NULL | FAQ answer |
| order | INTEGER | NOT NULL, DEFAULT 0 | Display order |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record update timestamp |

### Indexes
- `idx_faqs_order` - For FAQ ordering

### RLS Policies
- Everyone can read FAQs
- Only admins can insert/update/delete FAQs

### Example Query
```sql
SELECT * FROM public.faqs ORDER BY "order" ASC;
```

---

## 7. EMAIL_TEMPLATES TABLE

**Purpose**: Stores email notification templates

**Table Name**: `public.email_templates`

### Columns

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT uuid_generate_v4() | Template ID |
| template_name | TEXT | NOT NULL, UNIQUE | Unique template name |
| subject | TEXT | NOT NULL | Email subject line |
| body | TEXT | NOT NULL | Email body (HTML or plain text) |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Record update timestamp |

### Indexes
- `idx_email_templates_name` - For template lookups

### RLS Policies
- Only super admins can read/insert/update/delete email templates

### Predefined Templates
1. **Registration Confirmed** - Sent when registration is confirmed
2. **Payment Issue** - Sent when payment has issues
3. **Welcome Email** - Sent on account creation
4. **Awaiting Payment** - Sent with payment instructions

### Example Query
```sql
SELECT * FROM public.email_templates 
WHERE template_name = 'Registration Confirmed';
```

---

## 8. ENUMS

### user_role
```sql
CREATE TYPE user_role AS ENUM ('user', 'admin', 'super_admin');
```

**Values**:
- `user` - Regular user
- `admin` - Administrator
- `super_admin` - Super administrator

### registration_status
```sql
CREATE TYPE registration_status AS ENUM (
  'DRAFT',
  'AWAITING_PAYMENT',
  'AWAITING_CONFIRMATION',
  'CONFIRMED',
  'PENDING',
  'REJECTED'
);
```

**Values**:
- `DRAFT` - Initial state
- `AWAITING_PAYMENT` - Waiting for payment
- `AWAITING_CONFIRMATION` - Waiting for admin confirmation
- `CONFIRMED` - Registration confirmed
- `PENDING` - Pending review
- `REJECTED` - Registration rejected

---

## 9. RELATIONSHIPS

### Foreign Keys

```
profiles.id → auth.users.id (ON DELETE CASCADE)
registrations.user_id → profiles.id (ON DELETE CASCADE)
registrations.package_id → packages.id (ON DELETE RESTRICT)
registration_addons.registration_id → registrations.id (ON DELETE CASCADE)
registration_addons.addon_id → addons.id (ON DELETE CASCADE)
```

### Entity Relationship Diagram

```
auth.users
    ↓
profiles (1:1)
    ↓
registrations (1:N)
    ├→ packages (N:1)
    └→ registration_addons (1:N)
        └→ addons (N:1)

faqs (standalone)
email_templates (standalone)
```

---

## 10. HELPER FUNCTIONS

### get_user_role(user_id UUID) → user_role
Returns the role of a user

### is_admin(user_id UUID) → BOOLEAN
Checks if user is admin or super_admin

### is_super_admin(user_id UUID) → BOOLEAN
Checks if user is super_admin

### calculate_registration_total(registration_id UUID) → NUMERIC
Calculates total amount including add-ons

### get_available_slots(package_id UUID) → INTEGER
Returns available slots for a package

### get_registration_count_by_status(status registration_status) → INTEGER
Counts registrations by status

### get_total_confirmed_revenue() → NUMERIC
Returns total revenue from confirmed registrations

### get_user_registration_status(user_id UUID) → registration_status
Returns user's current registration status

---

## 11. TRIGGERS

### update_updated_at_column()
Automatically updates the `updated_at` column on record modification

**Applied to**:
- profiles
- packages
- addons
- registrations
- faqs
- email_templates

---

## 12. SAMPLE DATA

### Packages (5)
- Basic Package: Rp 500,000
- Family Package: Rp 1,500,000
- Premium Package: Rp 2,500,000
- Group Package: Rp 3,500,000
- VIP Package: Rp 5,000,000

### Add-ons (8)
- Airport Transfer: Rp 200,000
- Meal Upgrade: Rp 150,000
- Activity Package: Rp 300,000
- Photography Service: Rp 250,000
- Souvenir Package: Rp 100,000
- Insurance Coverage: Rp 75,000
- Childcare Service: Rp 200,000
- Dietary Special Meals: Rp 50,000

### FAQs (8)
Pre-populated with common questions and answers

### Email Templates (4)
- Registration Confirmed
- Payment Issue
- Welcome Email
- Awaiting Payment

---

## 13. PERFORMANCE CONSIDERATIONS

### Indexes
- 10 indexes created for frequently queried columns
- Composite primary key on registration_addons
- Foreign key indexes for joins

### Query Optimization
- Use indexes for filtering by status, user_id, package_id
- Use helper functions for complex calculations
- Leverage RLS for automatic data filtering

### Scalability
- UUID primary keys for distributed systems
- JSONB for flexible participant data
- Numeric(10,2) for currency values

---

**Version**: 1.0
**Last Updated**: 2025-10-23
**Status**: Production Ready

