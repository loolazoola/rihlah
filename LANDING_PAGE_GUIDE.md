# RKS #3 Event Landing Page - Implementation Guide

## Overview
A beautiful, responsive landing page for the RKS #3 (Rihlah Keluarga Sakinah #3) Event Web App built with Next.js, React, Tailwind CSS, and shadcn/ui components.

## Project Structure

```
rislah/
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   ├── page.tsx            # Main landing page
│   ├── globals.css         # Global styles and Tailwind config
│   └── favicon.ico
├── components/
│   ├── header.tsx          # Navigation header with mobile menu
│   ├── footer.tsx          # Footer with links and social media
│   ├── ui/
│   │   ├── button.tsx      # Button component (shadcn/ui)
│   │   ├── card.tsx        # Card component (shadcn/ui)
│   │   └── accordion.tsx   # Accordion component (shadcn/ui)
│   └── sections/
│       ├── hero.tsx        # Hero section with CTA buttons
│       ├── packages.tsx    # Packages showcase section
│       ├── faq.tsx         # FAQ with accordion
│       └── contact.tsx     # Contact information and form
├── lib/
│   └── utils.ts            # Utility functions (cn for className merging)
└── package.json
```

## Key Features

### 1. **Hero Section**
- Gradient background with overlay
- Event title with gradient text effect
- Call-to-action buttons (Register Now, View Packages)
- Statistics display (Registered Families, Packages, Year)
- Fully responsive design

### 2. **Packages Section**
- Three package tiers: Basic, Family (highlighted), Premium
- Feature lists with checkmarks
- Price display
- "Most Popular" badge on Family package
- Hover effects and smooth transitions
- Responsive grid layout

### 3. **FAQ Section**
- Accordion component with collapsible items
- Only one item open at a time
- Smooth animations
- Support contact information
- 8 pre-populated FAQ items

### 4. **Contact Section**
- Contact information cards (Phone, Email, Location, Hours)
- Contact form with fields for Name, Email, Subject, Message
- Responsive grid layout
- Form styling with focus states

### 5. **Header/Navigation**
- Fixed navigation bar with logo
- Desktop navigation menu
- Mobile hamburger menu with smooth transitions
- Sign In and Register buttons
- Responsive design

### 6. **Footer**
- Brand information
- Social media links
- Multiple link categories (Product, Company, Resources, Legal)
- Copyright information
- Responsive layout

## Technology Stack

- **Framework**: Next.js 16.0.0
- **React**: 19.2.0
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)
- **Utilities**: clsx, tailwind-merge

## Color Scheme

### Light Mode
- Background: White (#ffffff)
- Foreground: Slate-900 (#171717)
- Primary: Blue-500 (#0ea5e9)
- Accent: Cyan-400 (#06b6d4)

### Dark Mode
- Background: Slate-950 (#0f172a)
- Foreground: Slate-50 (#f1f5f9)
- Primary: Blue-500 (#0ea5e9)
- Accent: Cyan-400 (#06b6d4)

## Responsive Design

The landing page is fully responsive with breakpoints:
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

All sections adapt gracefully to different screen sizes with:
- Flexible grid layouts
- Responsive typography
- Mobile-optimized navigation
- Touch-friendly buttons and interactive elements

## Installation & Setup

### Prerequisites
- Node.js 20.9.0 or higher
- npm or yarn

### Installation Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Install additional UI dependencies**:
   ```bash
   npm install @radix-ui/react-accordion lucide-react
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
npm start
```

## Component Usage

### Button Component
```tsx
import { Button } from '@/components/ui/button';

<Button size="lg" className="bg-blue-500">
  Click Me
</Button>
```

### Card Component
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Accordion Component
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

## Customization

### Updating Colors
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --primary: #0ea5e9;
  --accent: #06b6d4;
  /* ... other colors */
}
```

### Modifying Content
- **Hero**: Edit `components/sections/hero.tsx`
- **Packages**: Update package data in `components/sections/packages.tsx`
- **FAQ**: Modify FAQ items in `components/sections/faq.tsx`
- **Contact**: Update contact info in `components/sections/contact.tsx`

### Adding New Sections
1. Create a new component in `components/sections/`
2. Import it in `app/page.tsx`
3. Add it to the main layout

## Performance Optimizations

- Static generation for public pages (SSG)
- Optimized images and assets
- Tailwind CSS purging unused styles
- Responsive images with Next.js Image component
- Efficient component re-rendering

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Integration with Supabase for dynamic content
- [ ] User authentication system
- [ ] Payment processing
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Analytics tracking
- [ ] Multi-language support
- [ ] SEO optimization

## Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check that all CSS classes are valid Tailwind classes
- Verify dark mode is enabled in `tailwind.config.ts`

### Component Issues
- Check that all imports are correct
- Verify component props match the interface
- Check browser console for errors

## Support

For issues or questions, contact the development team or refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Radix UI Documentation](https://www.radix-ui.com)

## License

This project is part of the RKS #3 Event Web App and follows the project's license terms.

