# Component Documentation

## UI Components

### Button Component
**File**: `components/ui/button.tsx`

A versatile button component with multiple variants and sizes.

**Variants**:
- `default` - Primary blue button
- `destructive` - Red button for destructive actions
- `outline` - Outlined button
- `secondary` - Secondary button
- `ghost` - Ghost button (no background)
- `link` - Link-style button

**Sizes**:
- `default` - Standard size (h-10)
- `sm` - Small size (h-9)
- `lg` - Large size (h-11)
- `icon` - Icon button (h-10 w-10)

**Usage**:
```tsx
import { Button } from '@/components/ui/button';

<Button size="lg" variant="default">
  Click Me
</Button>
```

---

### Card Component
**File**: `components/ui/card.tsx`

A flexible card container with sub-components for structure.

**Sub-components**:
- `Card` - Main container
- `CardHeader` - Header section
- `CardTitle` - Title element
- `CardDescription` - Description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

**Usage**:
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

---

### Accordion Component
**File**: `components/ui/accordion.tsx`

An accessible accordion component using Radix UI.

**Sub-components**:
- `Accordion` - Root container
- `AccordionItem` - Individual item
- `AccordionTrigger` - Clickable trigger
- `AccordionContent` - Hidden content

**Props**:
- `type` - "single" or "multiple"
- `collapsible` - Allow closing all items

**Usage**:
```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question</AccordionTrigger>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>
```

---

## Layout Components

### Header Component
**File**: `components/header.tsx`

Fixed navigation header with responsive mobile menu.

**Features**:
- Logo with gradient background
- Desktop navigation menu
- Mobile hamburger menu
- Sign In and Register buttons
- Smooth transitions

**State**:
- `isOpen` - Mobile menu state

**Navigation Links**:
- Home
- Packages
- FAQ
- Contact

---

### Footer Component
**File**: `components/footer.tsx`

Comprehensive footer with links and social media.

**Sections**:
- Brand information
- Product links
- Company links
- Resources links
- Legal links
- Social media icons

**Social Links**:
- Facebook
- Twitter
- Instagram
- LinkedIn

---

## Section Components

### Hero Section
**File**: `components/sections/hero.tsx`

Eye-catching hero section with gradient background.

**Features**:
- Gradient background (slate-900 to blue-900)
- Event title with gradient text
- Subheading text
- Two CTA buttons (Register Now, View Packages)
- Statistics display (3 columns)
- Responsive design

**Content**:
- Badge: "Welcome to RKS #3"
- Title: "Rihlah Keluarga Sakinah Event #3"
- Description: Event overview
- Stats: Registered Families, Packages, Year

---

### Packages Section
**File**: `components/sections/packages.tsx`

Showcase of event packages with pricing and features.

**Packages**:
1. **Basic Package** - Rp 500K
   - 1 person access
   - Welcome kit
   - Lunch & refreshments
   - Event merchandise

2. **Family Package** - Rp 1.5M (Most Popular)
   - Up to 4 people
   - Welcome kit for all
   - Lunch & refreshments
   - Event merchandise
   - Family photo session
   - Priority seating

3. **Premium Package** - Rp 2.5M
   - Up to 6 people
   - VIP welcome kit
   - Premium lunch & refreshments
   - Event merchandise
   - Family photo session
   - VIP seating & lounge access
   - Exclusive merchandise

**Features**:
- Responsive grid (1 col mobile, 3 cols desktop)
- "Most Popular" badge on Family package
- Feature lists with checkmarks
- Hover effects and scale animation

---

### FAQ Section
**File**: `components/sections/faq.tsx`

Frequently asked questions with accordion interface.

**FAQ Items** (8 total):
1. When is the RKS #3 event scheduled?
2. How do I register for the event?
3. What payment methods do you accept?
4. Can I modify my registration after submitting?
5. What is included in each package?
6. Is there a refund policy?
7. How will I receive my QR code?
8. Can I add more family members to my registration?

**Features**:
- Accordion with single item open
- Support contact information
- Email and phone links

---

### Contact Section
**File**: `components/sections/contact.tsx`

Contact information and contact form.

**Contact Cards** (4 total):
1. **Phone** - +62 123 456 789
2. **Email** - support@rks3.com
3. **Location** - Jakarta, Indonesia
4. **Hours** - Mon - Fri: 9 AM - 5 PM

**Contact Form Fields**:
- Full Name (text input)
- Email (email input)
- Subject (text input)
- Message (textarea)
- Submit button

**Features**:
- Responsive grid layout
- Form styling with focus states
- Contact information cards with icons

---

## Utility Functions

### cn() Function
**File**: `lib/utils.ts`

Merges Tailwind CSS classes intelligently.

**Usage**:
```tsx
import { cn } from '@/lib/utils';

const className = cn(
  'px-4 py-2',
  condition && 'bg-blue-500',
  'text-white'
);
```

---

## Main Page

### Home Page
**File**: `app/page.tsx`

Main landing page that integrates all sections.

**Structure**:
```
<main>
  <Header />
  <HeroSection />
  <PackagesSection />
  <FAQSection />
  <ContactSection />
  <Footer />
</main>
```

**Sections**:
- Header with navigation
- Hero section with CTA
- Packages showcase
- FAQ accordion
- Contact information
- Footer

---

## Styling

### Global Styles
**File**: `app/globals.css`

- Tailwind CSS import
- CSS variables for colors
- Dark mode support
- Accordion animations
- Custom utilities

### Layout
**File**: `app/layout.tsx`

- Inter font configuration
- Metadata setup
- Root HTML structure

---

## Component Hierarchy

```
Home (page.tsx)
├── Header
│   ├── Logo
│   ├── Navigation Menu
│   ├── Mobile Menu
│   └── Auth Buttons
├── HeroSection
│   ├── Background
│   ├── Title
│   ├── Description
│   ├── CTA Buttons
│   └── Statistics
├── PackagesSection
│   └── PackageCard (x3)
│       ├── Badge
│       ├── Title
│       ├── Price
│       ├── Features
│       └── Button
├── FAQSection
│   ├── Accordion
│   │   └── AccordionItem (x8)
│   │       ├── Trigger
│   │       └── Content
│   └── Support Info
├── ContactSection
│   ├── ContactCard (x4)
│   └── ContactForm
│       ├── Input Fields
│       └── Submit Button
└── Footer
    ├── Brand Info
    ├── Link Sections
    └── Social Links
```

---

## Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

All components adapt gracefully to these breakpoints.

---

## Color System

**Primary Colors**:
- Blue-500: #0ea5e9
- Cyan-400: #06b6d4

**Neutral Colors**:
- Slate-900: #1e293b
- Slate-50: #f1f5f9

**Semantic Colors**:
- Success: Green-500
- Error: Red-500
- Warning: Yellow-500

---

## Animations

- Smooth transitions on hover
- Accordion open/close animations
- Mobile menu slide-in animation
- Button hover effects
- Card hover scale effects

---

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on buttons and inputs
- Color contrast compliance
- Mobile-friendly touch targets


