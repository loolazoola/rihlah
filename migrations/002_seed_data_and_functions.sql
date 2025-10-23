-- ============================================================================
-- RKS #3 Event Web App - Seed Data and Helper Functions
-- Version: 1.0
-- Date: 2025-10-23
-- Description: Initial seed data and utility functions
-- ============================================================================

-- ============================================================================
-- 1. SEED DATA - PACKAGES
-- ============================================================================

INSERT INTO public.packages (name, price, description, max_persons, slots_available, slots_filled)
VALUES
  (
    'Basic Package',
    500000,
    'Perfect for individuals or small groups. Includes basic accommodation and meals.',
    1,
    100,
    0
  ),
  (
    'Family Package',
    1500000,
    'Ideal for families. Includes accommodation for up to 4 persons and all meals.',
    4,
    50,
    0
  ),
  (
    'Premium Package',
    2500000,
    'Luxury experience for groups. Includes premium accommodation, meals, and exclusive activities.',
    6,
    30,
    0
  ),
  (
    'Group Package',
    3500000,
    'Perfect for large groups. Includes accommodation for up to 10 persons and all amenities.',
    10,
    20,
    0
  ),
  (
    'VIP Package',
    5000000,
    'Ultimate experience with premium services, private guide, and exclusive access.',
    8,
    10,
    0
  )
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 2. SEED DATA - ADDONS
-- ============================================================================

INSERT INTO public.addons (name, price, description)
VALUES
  ('Airport Transfer', 200000, 'Round-trip airport transportation'),
  ('Meal Upgrade', 150000, 'Premium meal package upgrade'),
  ('Activity Package', 300000, 'Additional activities and excursions'),
  ('Photography Service', 250000, 'Professional photography during event'),
  ('Souvenir Package', 100000, 'Event merchandise and souvenirs'),
  ('Insurance Coverage', 75000, 'Travel and event insurance'),
  ('Childcare Service', 200000, 'Professional childcare during activities'),
  ('Dietary Special Meals', 50000, 'Special dietary meal accommodations')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 3. SEED DATA - FAQS
-- ============================================================================

INSERT INTO public.faqs (question, answer, "order")
VALUES
  (
    'What is included in each package?',
    'Each package includes accommodation, meals, and access to all event activities. Premium packages include additional amenities and services.',
    1
  ),
  (
    'Can I add extra participants after registration?',
    'Yes, you can modify your registration up to 7 days before the event. Contact our support team for assistance.',
    2
  ),
  (
    'What payment methods do you accept?',
    'We accept bank transfers, credit cards, and digital payment methods. Payment details will be provided after registration.',
    3
  ),
  (
    'Is there a refund policy?',
    'Refunds are available up to 14 days before the event. A 10% processing fee will be deducted.',
    4
  ),
  (
    'How do I receive my QR code?',
    'Your QR code will be generated and sent to your email once your payment is confirmed by our admin team.',
    5
  ),
  (
    'Can I change my package after registration?',
    'Package changes are allowed up to 10 days before the event. Please contact support for assistance.',
    6
  ),
  (
    'What should I bring to the event?',
    'Please bring a valid ID, comfortable clothing, and any personal medications. A detailed packing list will be sent after confirmation.',
    7
  ),
  (
    'Is there accommodation for people with special needs?',
    'Yes, we provide accessible accommodation. Please mention any special requirements during registration.',
    8
  )
ON CONFLICT DO NOTHING;

-- ============================================================================
-- 4. SEED DATA - EMAIL TEMPLATES
-- ============================================================================

INSERT INTO public.email_templates (template_name, subject, body)
VALUES
  (
    'Registration Confirmed',
    'Your RKS #3 Event Registration is Confirmed!',
    '<h2>Welcome to RKS #3 Event!</h2>
<p>Dear {{full_name}},</p>
<p>Your registration has been confirmed. Here are your details:</p>
<ul>
  <li><strong>Package:</strong> {{package_name}}</li>
  <li><strong>Total Amount:</strong> Rp {{total_amount}}</li>
  <li><strong>Participants:</strong> {{participant_count}}</li>
</ul>
<p>Your QR code for check-in is attached below:</p>
<p>{{qr_code}}</p>
<p>If you have any questions, please contact us at support@rks3event.com</p>
<p>Best regards,<br>RKS #3 Event Team</p>'
  ),
  (
    'Payment Issue',
    'Action Required: Payment Issue with Your RKS #3 Registration',
    '<h2>Payment Issue Notification</h2>
<p>Dear {{full_name}},</p>
<p>We encountered an issue with your payment for the RKS #3 Event registration.</p>
<p><strong>Issue:</strong> {{issue_description}}</p>
<p>Please resubmit your payment proof or contact us for assistance.</p>
<p>Registration ID: {{registration_id}}</p>
<p>Contact: support@rks3event.com</p>
<p>Best regards,<br>RKS #3 Event Team</p>'
  ),
  (
    'Welcome Email',
    'Welcome to RKS #3 Event Portal',
    '<h2>Welcome to RKS #3 Event!</h2>
<p>Dear {{full_name}},</p>
<p>Thank you for creating an account on our event portal.</p>
<p>You can now:</p>
<ul>
  <li>Register for the event</li>
  <li>Choose your preferred package</li>
  <li>Upload payment proof</li>
  <li>Track your registration status</li>
</ul>
<p>Get started: {{portal_url}}</p>
<p>Best regards,<br>RKS #3 Event Team</p>'
  ),
  (
    'Awaiting Payment',
    'Payment Instructions for Your RKS #3 Registration',
    '<h2>Payment Instructions</h2>
<p>Dear {{full_name}},</p>
<p>Thank you for registering for RKS #3 Event!</p>
<p><strong>Total Amount Due:</strong> Rp {{total_amount}}</p>
<p><strong>Bank Details:</strong></p>
<p>{{bank_details}}</p>
<p>Please upload your payment proof in your dashboard.</p>
<p>Dashboard: {{portal_url}}</p>
<p>Best regards,<br>RKS #3 Event Team</p>'
  )
ON CONFLICT (template_name) DO NOTHING;

-- ============================================================================
-- 5. HELPER FUNCTIONS
-- ============================================================================

-- ============================================================================
-- 5.1 Function to get user role
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_user_role(user_id UUID)
RETURNS user_role AS $$
DECLARE
  user_role_result user_role;
BEGIN
  SELECT role INTO user_role_result
  FROM public.profiles
  WHERE id = user_id;
  
  RETURN COALESCE(user_role_result, 'user');
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.2 Function to check if user is admin
-- ============================================================================

CREATE OR REPLACE FUNCTION public.is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id AND role IN ('admin', 'super_admin')
  );
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.3 Function to check if user is super admin
-- ============================================================================

CREATE OR REPLACE FUNCTION public.is_super_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id AND role = 'super_admin'
  );
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.4 Function to get registration total with addons
-- ============================================================================

CREATE OR REPLACE FUNCTION public.calculate_registration_total(registration_id UUID)
RETURNS NUMERIC AS $$
DECLARE
  base_amount NUMERIC;
  addon_total NUMERIC;
  final_total NUMERIC;
BEGIN
  -- Get base package price
  SELECT p.price INTO base_amount
  FROM public.registrations r
  JOIN public.packages p ON r.package_id = p.id
  WHERE r.id = registration_id;
  
  -- Get addons total
  SELECT COALESCE(SUM(a.price * ra.quantity), 0) INTO addon_total
  FROM public.registration_addons ra
  JOIN public.addons a ON ra.addon_id = a.id
  WHERE ra.registration_id = registration_id;
  
  final_total := COALESCE(base_amount, 0) + addon_total;
  
  RETURN final_total;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.5 Function to get available slots for a package
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_available_slots(package_id UUID)
RETURNS INTEGER AS $$
DECLARE
  available_slots INTEGER;
BEGIN
  SELECT (slots_available - slots_filled) INTO available_slots
  FROM public.packages
  WHERE id = package_id;
  
  RETURN COALESCE(available_slots, 0);
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.6 Function to get registration count by status
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_registration_count_by_status(status_filter registration_status)
RETURNS INTEGER AS $$
DECLARE
  count INTEGER;
BEGIN
  SELECT COUNT(*) INTO count
  FROM public.registrations
  WHERE status = status_filter;
  
  RETURN count;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.7 Function to get total confirmed revenue
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_total_confirmed_revenue()
RETURNS NUMERIC AS $$
DECLARE
  total_revenue NUMERIC;
BEGIN
  SELECT COALESCE(SUM(total_amount), 0) INTO total_revenue
  FROM public.registrations
  WHERE status = 'CONFIRMED';
  
  RETURN total_revenue;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 5.8 Function to get user registration status
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_user_registration_status(user_id UUID)
RETURNS registration_status AS $$
DECLARE
  reg_status registration_status;
BEGIN
  SELECT status INTO reg_status
  FROM public.registrations
  WHERE user_id = user_id
  ORDER BY created_at DESC
  LIMIT 1;
  
  RETURN COALESCE(reg_status, 'DRAFT');
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- 6. MIGRATION COMPLETE
-- ============================================================================
-- Seed data and helper functions have been created.
-- The database is now populated with initial data and ready for use.
-- ============================================================================

