-- ============================================================================
-- RKS #3 Event Web App - Database Migration
-- Version: 1.0
-- Date: 2025-10-23
-- Description: Initial schema setup with all tables, relationships, and RLS
-- ============================================================================

-- ============================================================================
-- 1. ENABLE EXTENSIONS
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 2. CREATE ENUMS
-- ============================================================================

-- User roles enum
CREATE TYPE user_role AS ENUM ('user', 'admin', 'super_admin');

-- Registration status enum
CREATE TYPE registration_status AS ENUM (
  'DRAFT',
  'AWAITING_PAYMENT',
  'AWAITING_CONFIRMATION',
  'CONFIRMED',
  'PENDING',
  'REJECTED'
);

-- ============================================================================
-- 3. CREATE TABLES
-- ============================================================================

-- ============================================================================
-- 3.1 PROFILES TABLE
-- ============================================================================
-- Stores user profile information linked to Supabase Auth users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone_number TEXT,
  address TEXT,
  role user_role DEFAULT 'user' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.profiles IS 'User profile information linked to Supabase Auth';
COMMENT ON COLUMN public.profiles.id IS 'User ID (FK to auth.users)';
COMMENT ON COLUMN public.profiles.full_name IS 'User full name';
COMMENT ON COLUMN public.profiles.phone_number IS 'User phone number';
COMMENT ON COLUMN public.profiles.address IS 'User address';
COMMENT ON COLUMN public.profiles.role IS 'User role (user, admin, super_admin)';

-- ============================================================================
-- 3.2 PACKAGES TABLE
-- ============================================================================
-- Stores event package offerings with quota management
CREATE TABLE IF NOT EXISTS public.packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  description TEXT,
  max_persons INTEGER NOT NULL CHECK (max_persons > 0),
  slots_available INTEGER NOT NULL CHECK (slots_available >= 0),
  slots_filled INTEGER DEFAULT 0 NOT NULL CHECK (slots_filled >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  CONSTRAINT valid_slots CHECK (slots_filled <= slots_available)
);

COMMENT ON TABLE public.packages IS 'Event package offerings with quota management';
COMMENT ON COLUMN public.packages.id IS 'Package ID';
COMMENT ON COLUMN public.packages.name IS 'Package name';
COMMENT ON COLUMN public.packages.price IS 'Package price';
COMMENT ON COLUMN public.packages.description IS 'Package description';
COMMENT ON COLUMN public.packages.max_persons IS 'Maximum persons per package';
COMMENT ON COLUMN public.packages.slots_available IS 'Total available slots';
COMMENT ON COLUMN public.packages.slots_filled IS 'Currently filled slots';

-- ============================================================================
-- 3.3 ADDONS TABLE
-- ============================================================================
-- Stores additional package add-ons
CREATE TABLE IF NOT EXISTS public.addons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.addons IS 'Additional package add-ons';
COMMENT ON COLUMN public.addons.id IS 'Add-on ID';
COMMENT ON COLUMN public.addons.name IS 'Add-on name';
COMMENT ON COLUMN public.addons.price IS 'Add-on price';
COMMENT ON COLUMN public.addons.description IS 'Add-on description';

-- ============================================================================
-- 3.4 REGISTRATIONS TABLE
-- ============================================================================
-- Stores user registration records
CREATE TABLE IF NOT EXISTS public.registrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  package_id UUID NOT NULL REFERENCES public.packages(id) ON DELETE RESTRICT,
  status registration_status DEFAULT 'DRAFT' NOT NULL,
  participant_data JSONB,
  total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
  payment_proof_url TEXT,
  qr_code_data TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.registrations IS 'User registration records';
COMMENT ON COLUMN public.registrations.id IS 'Registration ID';
COMMENT ON COLUMN public.registrations.user_id IS 'User ID (FK to profiles)';
COMMENT ON COLUMN public.registrations.package_id IS 'Selected package ID (FK to packages)';
COMMENT ON COLUMN public.registrations.status IS 'Registration status';
COMMENT ON COLUMN public.registrations.participant_data IS 'JSON data of participants';
COMMENT ON COLUMN public.registrations.total_amount IS 'Total amount due';
COMMENT ON COLUMN public.registrations.payment_proof_url IS 'URL to payment proof file';
COMMENT ON COLUMN public.registrations.qr_code_data IS 'QR code data for check-in';

-- ============================================================================
-- 3.5 REGISTRATION_ADDONS TABLE
-- ============================================================================
-- Many-to-many relationship between registrations and add-ons
CREATE TABLE IF NOT EXISTS public.registration_addons (
  registration_id UUID NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
  addon_id UUID NOT NULL REFERENCES public.addons(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1 NOT NULL CHECK (quantity > 0),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  PRIMARY KEY (registration_id, addon_id)
);

COMMENT ON TABLE public.registration_addons IS 'Many-to-many relationship for registration add-ons';
COMMENT ON COLUMN public.registration_addons.registration_id IS 'Registration ID (FK)';
COMMENT ON COLUMN public.registration_addons.addon_id IS 'Add-on ID (FK)';
COMMENT ON COLUMN public.registration_addons.quantity IS 'Quantity of add-on';

-- ============================================================================
-- 3.6 FAQS TABLE
-- ============================================================================
-- Stores frequently asked questions
CREATE TABLE IF NOT EXISTS public.faqs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  "order" INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.faqs IS 'Frequently asked questions';
COMMENT ON COLUMN public.faqs.id IS 'FAQ ID';
COMMENT ON COLUMN public.faqs.question IS 'FAQ question';
COMMENT ON COLUMN public.faqs.answer IS 'FAQ answer';
COMMENT ON COLUMN public.faqs."order" IS 'Display order';

-- ============================================================================
-- 3.7 EMAIL_TEMPLATES TABLE
-- ============================================================================
-- Stores email notification templates
CREATE TABLE IF NOT EXISTS public.email_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_name TEXT NOT NULL UNIQUE,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE public.email_templates IS 'Email notification templates';
COMMENT ON COLUMN public.email_templates.id IS 'Template ID';
COMMENT ON COLUMN public.email_templates.template_name IS 'Unique template name';
COMMENT ON COLUMN public.email_templates.subject IS 'Email subject line';
COMMENT ON COLUMN public.email_templates.body IS 'Email body (HTML or plain text)';

-- ============================================================================
-- 4. CREATE INDEXES
-- ============================================================================

-- Profiles indexes
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Packages indexes
CREATE INDEX IF NOT EXISTS idx_packages_name ON public.packages(name);

-- Registrations indexes
CREATE INDEX IF NOT EXISTS idx_registrations_user_id ON public.registrations(user_id);
CREATE INDEX IF NOT EXISTS idx_registrations_package_id ON public.registrations(package_id);
CREATE INDEX IF NOT EXISTS idx_registrations_status ON public.registrations(status);
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON public.registrations(created_at);

-- Registration addons indexes
CREATE INDEX IF NOT EXISTS idx_registration_addons_addon_id ON public.registration_addons(addon_id);

-- FAQs indexes
CREATE INDEX IF NOT EXISTS idx_faqs_order ON public.faqs("order");

-- Email templates indexes
CREATE INDEX IF NOT EXISTS idx_email_templates_name ON public.email_templates(template_name);

-- ============================================================================
-- 5. CREATE UPDATED_AT TRIGGER FUNCTION
-- ============================================================================

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON public.packages
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_addons_updated_at BEFORE UPDATE ON public.addons
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_registrations_updated_at BEFORE UPDATE ON public.registrations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_faqs_updated_at BEFORE UPDATE ON public.faqs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_email_templates_updated_at BEFORE UPDATE ON public.email_templates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================================
-- 6. ENABLE ROW-LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registration_addons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_templates ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 7. CREATE RLS POLICIES
-- ============================================================================

-- ============================================================================
-- 7.1 PROFILES POLICIES
-- ============================================================================

-- Users can read their own profile
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

-- Admins can read all profiles
CREATE POLICY "Admins can read all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Super admins can update any profile
CREATE POLICY "Super admins can update any profile" ON public.profiles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- ============================================================================
-- 7.2 PACKAGES POLICIES
-- ============================================================================

-- Everyone can read packages
CREATE POLICY "Everyone can read packages" ON public.packages
  FOR SELECT USING (true);

-- Only admins can insert packages
CREATE POLICY "Only admins can insert packages" ON public.packages
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Only admins can update packages
CREATE POLICY "Only admins can update packages" ON public.packages
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Only admins can delete packages
CREATE POLICY "Only admins can delete packages" ON public.packages
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- ============================================================================
-- 7.3 ADDONS POLICIES
-- ============================================================================

-- Everyone can read addons
CREATE POLICY "Everyone can read addons" ON public.addons
  FOR SELECT USING (true);

-- Only admins can insert addons
CREATE POLICY "Only admins can insert addons" ON public.addons
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Only admins can update addons
CREATE POLICY "Only admins can update addons" ON public.addons
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Only admins can delete addons
CREATE POLICY "Only admins can delete addons" ON public.addons
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- ============================================================================
-- 7.4 REGISTRATIONS POLICIES
-- ============================================================================

-- Users can read their own registrations
CREATE POLICY "Users can read own registrations" ON public.registrations
  FOR SELECT USING (auth.uid() = user_id);

-- Admins can read all registrations
CREATE POLICY "Admins can read all registrations" ON public.registrations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Users can insert their own registrations
CREATE POLICY "Users can insert own registrations" ON public.registrations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can update their own registrations
CREATE POLICY "Users can update own registrations" ON public.registrations
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Admins can update any registration
CREATE POLICY "Admins can update any registration" ON public.registrations
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- ============================================================================
-- 7.5 REGISTRATION_ADDONS POLICIES
-- ============================================================================

-- Users can read addons for their registrations
CREATE POLICY "Users can read own registration addons" ON public.registration_addons
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.registrations
      WHERE id = registration_id AND user_id = auth.uid()
    )
  );

-- Admins can read all registration addons
CREATE POLICY "Admins can read all registration addons" ON public.registration_addons
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Users can insert addons for their registrations
CREATE POLICY "Users can insert own registration addons" ON public.registration_addons
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.registrations
      WHERE id = registration_id AND user_id = auth.uid()
    )
  );

-- Users can update addons for their registrations
CREATE POLICY "Users can update own registration addons" ON public.registration_addons
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.registrations
      WHERE id = registration_id AND user_id = auth.uid()
    )
  );

-- Users can delete addons from their registrations
CREATE POLICY "Users can delete own registration addons" ON public.registration_addons
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.registrations
      WHERE id = registration_id AND user_id = auth.uid()
    )
  );

-- Admins can manage all registration addons
CREATE POLICY "Admins can manage all registration addons" ON public.registration_addons
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- ============================================================================
-- 7.6 FAQS POLICIES
-- ============================================================================

-- Everyone can read FAQs
CREATE POLICY "Everyone can read faqs" ON public.faqs
  FOR SELECT USING (true);

-- Only admins can insert FAQs
CREATE POLICY "Only admins can insert faqs" ON public.faqs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Only admins can update FAQs
CREATE POLICY "Only admins can update faqs" ON public.faqs
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Only admins can delete FAQs
CREATE POLICY "Only admins can delete faqs" ON public.faqs
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- ============================================================================
-- 7.7 EMAIL_TEMPLATES POLICIES
-- ============================================================================

-- Only super admins can read email templates
CREATE POLICY "Only super admins can read email templates" ON public.email_templates
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- Only super admins can insert email templates
CREATE POLICY "Only super admins can insert email templates" ON public.email_templates
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- Only super admins can update email templates
CREATE POLICY "Only super admins can update email templates" ON public.email_templates
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- Only super admins can delete email templates
CREATE POLICY "Only super admins can delete email templates" ON public.email_templates
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- ============================================================================
-- 8. MIGRATION COMPLETE
-- ============================================================================
-- All tables, relationships, indexes, and RLS policies have been created.
-- The database is now ready for use with the RKS #3 Event Web App.
-- ============================================================================

