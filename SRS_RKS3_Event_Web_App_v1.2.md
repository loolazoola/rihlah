# Software Requirements Specification (SRS)  
**Project:** RKS #3 Event Information and Registration Portal  
**Version:** 1.2  
**Date:** 22 October 2025  

---

## 1. Introduction

### 1.1 Purpose
This document specifies the software requirements for the **"Rihlah Keluarga Sakinah #3" (RKS #3)** Event Web Application.  
The application will serve as the primary information portal and registration system for event attendees. It includes:

- A public-facing website  
- A private dashboard for registered users  
- An administrative panel for event organizers  

### 1.2 Project Scope
The project covers the design, development, and deployment of a full-stack web application.

#### Public Site
- Display event information, package details, FAQs, and contact information.

#### User System
- Allow users to create accounts, register, select packages, upload payment proof, and check registration status with a QR code.

#### Admin System
- Allow administrators to manage registrations, verify payments, update statuses, manage site content (FAQs, Packages, Emails), manage admin accounts, view analytics, and export data.

### 1.3 Intended Audience
- **Client (Event Organizer):** To confirm requirements.  
- **Development Team:** To guide design, development, and testing.

### 1.4 Definitions
| Term | Definition |
|------|-------------|
| **RKS** | Rihlah Keluarga Sakinah (the event) |
| **Visitor** | Unauthenticated user browsing the public site |
| **User** | Authenticated visitor with an account |
| **Registrant** | User who submitted a registration form |
| **Admin** | Privileged user managing event content and registrations |
| **Super Admin** | Admin with permission to manage other admins |
| **Supabase** | BaaS providing PostgreSQL, Auth, Storage, and Functions |
| **Next.js** | React framework for frontend development |

---

## 2. Overall Description

### 2.1 Product Perspective
A modern server-rendered **Next.js web app** using **Supabase** as backend.  
All data will be stored in **PostgreSQL**, with authentication handled by **Supabase Auth** and file uploads stored in **Supabase Storage**.

### 2.2 User Personas

#### Visitor (Unauthenticated)
- Browse event info, packages, FAQ, and contact details.

#### User (Authenticated)
- Register for the event, choose package and add-ons.  
- Upload proof of payment.  
- Check registration status and view QR code upon confirmation.

#### Administrator
- Manage registrations and verify payments.  
- Update site content and export registrant data.  
- View analytics and communicate with users.

#### Super Administrator
- All admin permissions plus ability to manage admin accounts and email templates.

### 2.3 Key Features

#### Public Site
- Landing Page  
- Packages Page  
- FAQ Page  
- Contact Page  

#### User Authentication
- Sign Up / Sign In / Sign Out  
- Password Reset  

#### User Dashboard
- View Registration Status  
- Submit/Edit Registration Form  
- Upload Payment Proof  
- View Registration QR Code  

#### Admin Panel
- Analytics Dashboard  
- Registration Management  
- Content Management (FAQs, Packages, Emails)  
- User Management (Super Admin only)  
- Export to CSV  

### 2.4 Technology Stack
| Component | Technology |
|------------|-------------|
| Frontend | nextJS |
| Backend | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Storage | Supabase Storage |
| Functions | Supabase Edge Functions |
| Email Service | Resend / SendGrid (via Edge Functions) |

---

## 3. Functional Requirements

### 3.1 Public-Facing Website
**Landing Page**
- Display event overview and CTA buttons (Register Now, View Packages).

**Packages Page**
- Dynamically list all packages with details (facilities, person count, price).

**FAQ Page**
- Dynamically display FAQs from the database.

**Contact Page**
- Display admin contact details (may include contact form).

---

### 3.2 User Authentication
- **Sign Up:** Create account via email/password (Supabase Auth).  
- **Sign In:** Login and access dashboard.  
- **Password Reset:** Request password reset link.  

---

### 3.3 User Dashboard

#### Registration Status
Displays user’s current status:
- No Registration  
- Draft  
- Awaiting Payment  
- Awaiting Confirmation  
- Confirmed  
- Pending / Rejected  

#### Registration Form
If “No Registration”:
- Select package (with quota check).  
- Add add-ons.  
- Provide personal and optional participant details.  
- System calculates total amount.  
- Status changes to **Awaiting Payment** on submit.

#### Payment Instructions
When “Awaiting Payment”:
- Show total due, bank details, and upload section for payment proof.

#### Payment Proof Upload
- Accept image (JPEG/PNG).  
- Upload to Supabase Storage.  
- Change status to **Awaiting Confirmation**.

#### Registration QR Code
- Generated and displayed once status = **Confirmed**.  
- Used for event check-in.

---

### 3.4 Administrator Panel

#### Authentication
- Accessible only to users with `admin` or `super_admin` roles.

#### Admin Dashboard (Analytics)
Displays:
- Total Registrations  
- Registrations by Status  
- Total Confirmed Revenue  
- Package Quota Status  

#### Registration List
- Sort/filter by status.  
- Show user name, package, status, and date.

#### Registration Detail View
- Show full registration data and payment proof.  
- Admin actions:
  - **Confirm Registration:** Update status to *Confirmed*, trigger email, generate QR, increment quota.  
  - **Mark as Pending:** Update to *Pending/Rejected*, trigger “payment issue” email, decrement quota if needed.

#### Content Management (FAQ & Packages)
- CRUD operations on FAQs, Packages, and Add-ons.  
- Manage `slots_available` and `slots_filled`.

#### Admin Management (Super Admin Only)
- Manage Admin accounts.  
- Invite or demote Admins.  

#### Email Template Management
- Edit predefined email templates:  
  - “Registration Confirmed”  
  - “Payment Issue”  

#### Export to CSV
- Export filtered registration data (e.g., Confirmed only) with key user info.

---

### 3.5 Email Notifications
| Trigger | Type | Description |
|----------|------|-------------|
| Sign Up | Auto (Supabase) | Welcome & verification email |
| Registration Confirmed | Auto | Triggered by Admin |
| Payment Pending / Rejected | Manual | Triggered by Admin |

---

## 4. Non-Functional Requirements

### 4.1 Security
- **Row-Level Security (RLS):** Enabled.  
  - Users access only their data.  
  - Admins access all.  
- **Storage Policies:**  
  - Users upload to personal folder.  
  - Admins access all proofs.  
- **Credentials:** Securely stored in environment variables.

### 4.2 Performance
- **SSG/ISR:** For public pages.  
- **SSR/CSR:** For dashboard and admin panel (real-time data).

### 4.3 Usability
- Fully responsive layout.  
- Clear status display and user guidance.

---

## 5. Preliminary Database Schema (Supabase/PostgreSQL)

### Tables

#### profiles
| Field | Type | Description |
|--------|------|-------------|
| id | uuid (PK, FK → auth.users.id) | User ID |
| full_name | text | User full name |
| phone_number | text | User phone |
| address | text | User address |
| role | enum(user, admin, super_admin) | User role |

#### packages
| Field | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | Package ID |
| name | text | Package name |
| price | numeric | Price |
| description | text | Description |
| max_persons | integer | Max persons |
| slots_available | integer | Quota |
| slots_filled | integer | Current filled |

#### addons
| Field | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | Add-on ID |
| name | text | Add-on name |
| price | numeric | Add-on price |

#### registrations
| Field | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | Registration ID |
| user_id | uuid (FK → profiles.id) | User ID |
| package_id | uuid (FK → packages.id) | Selected package |
| status | enum | DRAFT, AWAITING_PAYMENT, etc. |
| participant_data | jsonb | List of participants |
| total_amount | numeric | Total due |
| payment_proof_url | text | Proof file URL |
| qr_code_data | text | QR code data |
| created_at | timestampz | Timestamp |

#### registration_addons
| Field | Type | Description |
|--------|------|-------------|
| registration_id | uuid (FK) | Registration |
| addon_id | uuid (FK) | Add-on |
| quantity | integer | Quantity |

#### faqs
| Field | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | FAQ ID |
| question | text | Question |
| answer | text | Answer |
| order | integer | Sort order |

#### email_templates
| Field | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | Template ID |
| template_name | text (unique) | Name |
| subject | text | Subject line |
| body | text | HTML or plain content |

---

## 6. Project Decisions

### Registration Data Collected
- **From Profile:** Full Name, Phone, Email, Address  
- **From Form:** Package, Add-ons, Participant Names  

### Add-on Logic
- Add-ons are independent items stored in a many-to-many relationship via `registration_addons`.

### Admin Users
- `super_admin` role assigned manually in database.  
- Super Admins manage admin accounts.

### Email Content
- Admins can edit predefined email templates from the Admin Panel.

### Approved Additional Features (Merged in v1.2)
- Registration Quotas  
- Admin Dashboard Analytics  
- CSV Export  
- “My Package” QR Code
