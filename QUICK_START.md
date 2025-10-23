# Quick Start Guide - RKS #3 Landing Page

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to `http://localhost:3000`

---

## 📁 Project Structure at a Glance

```
components/
├── header.tsx              # Navigation bar
├── footer.tsx              # Footer section
├── ui/                     # Reusable UI components
│   ├── button.tsx
│   ├── card.tsx
│   └── accordion.tsx
└── sections/               # Page sections
    ├── hero.tsx
    ├── packages.tsx
    ├── faq.tsx
    └── contact.tsx

app/
├── page.tsx                # Main landing page
├── layout.tsx              # Root layout
└── globals.css             # Global styles

lib/
└── utils.ts                # Utility functions
```

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #0ea5e9;        /* Change primary color */
  --accent: #06b6d4;         /* Change accent color */
}
```

### Update Package Information
Edit `components/sections/packages.tsx`:
```tsx
const packages = [
  {
    id: 1,
    name: 'Your Package Name',
    price: 'Rp XXX',
    description: 'Your description',
    features: ['Feature 1', 'Feature 2'],
    highlighted: false,
  },
  // ... more packages
];
```

### Add/Edit FAQ Items
Edit `components/sections/faq.tsx`:
```tsx
const faqs = [
  {
    id: 'faq-1',
    question: 'Your question?',
    answer: 'Your answer here',
  },
  // ... more FAQs
];
```

### Update Contact Information
Edit `components/sections/contact.tsx`:
```tsx
const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: '+62 XXX XXX XXX',
    description: 'Your hours',
  },
  // ... more contact info
];
```

---

## 🔧 Common Tasks

### Add a New Section
1. Create `components/sections/newsection.tsx`
2. Import in `app/page.tsx`
3. Add to the main layout

### Change Font
Edit `app/layout.tsx`:
```tsx
import { YourFont } from 'next/font/google';

const yourFont = YourFont({
  variable: '--font-your-font',
  subsets: ['latin'],
});
```

### Add Dark Mode Toggle
Create a theme provider and add toggle button in header.

### Deploy to Production
```bash
npm run build
npm start
```

---

## 📱 Responsive Design

The landing page is fully responsive:
- **Mobile** (< 640px): Single column, hamburger menu
- **Tablet** (640px - 1024px): 2-3 columns, responsive grid
- **Desktop** (> 1024px): Full layout, all features visible

---

## 🎯 Key Features

✅ **Hero Section** - Eye-catching gradient background with CTAs
✅ **Packages** - 3 tiers with pricing and features
✅ **FAQ** - Accordion with 8 items
✅ **Contact** - Contact info and form
✅ **Navigation** - Fixed header with mobile menu
✅ **Footer** - Links and social media
✅ **Dark Mode** - Full dark mode support
✅ **Responsive** - Works on all devices

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### Styling Issues
- Check that Tailwind CSS is imported in `globals.css`
- Verify all class names are valid Tailwind classes
- Clear browser cache (Ctrl+Shift+Delete)

---

## 📚 Component Usage Examples

### Using Button Component
```tsx
import { Button } from '@/components/ui/button';

<Button size="lg" variant="default">
  Click Me
</Button>
```

### Using Card Component
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Using Accordion Component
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

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Radix UI Documentation](https://www.radix-ui.com)

---

## 📊 Performance Tips

1. **Images**: Use Next.js Image component for optimization
2. **CSS**: Tailwind automatically purges unused styles
3. **Fonts**: Inter font is optimized via Google Fonts
4. **Caching**: Static pages are pre-rendered for speed

---

## 🔐 Security Notes

- Form data is not submitted (placeholder form)
- No sensitive data is exposed
- All dependencies are up-to-date
- Use environment variables for secrets

---

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review component examples
3. Check browser console for errors
4. Verify all dependencies are installed

---

## ✅ Checklist Before Deployment

- [ ] All content is updated
- [ ] Colors match brand guidelines
- [ ] Links are correct
- [ ] Contact information is accurate
- [ ] Form submission is configured
- [ ] Mobile responsiveness is tested
- [ ] Build completes without errors
- [ ] No console errors in browser

---

## 🚀 Next Steps

1. **Customize Content** - Update text, images, and colors
2. **Add Backend** - Connect to Supabase
3. **Implement Auth** - Add user authentication
4. **Setup Forms** - Configure form submission
5. **Add Analytics** - Track user behavior
6. **Deploy** - Push to production

---

**Happy Building! 🎉**

For detailed documentation, see:
- `LANDING_PAGE_GUIDE.md` - Complete guide
- `COMPONENT_DOCUMENTATION.md` - Component details
- `IMPLEMENTATION_SUMMARY.md` - What was built

