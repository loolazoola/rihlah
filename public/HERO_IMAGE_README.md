# Hero Background Image

## Image Details

**Filename**: `hero-background.jpg`
**Location**: `/public/hero-background.jpg`
**Purpose**: Hero section background image for RKS #3 Landing Page
**Image Type**: Scenic mountain/camping scene with starry night sky
**Dimensions**: Recommended 1920x1080px or higher for optimal quality
**Format**: JPG (optimized for web)

## Current Setup

The hero section component (`components/sections/hero.tsx`) has been updated to use this image:

```tsx
<div className="absolute inset-0 bg-cover bg-center opacity-30" style={{
  backgroundImage: 'url("/hero-background.jpg")',
}} />
```

## Image Specifications

- **Opacity**: 30% (opacity-30 class)
- **Positioning**: Cover and center
- **Overlay**: Gradient overlay applied on top for text readability
- **Responsive**: Works on all screen sizes

## How It Works

1. The background image is placed in the public folder
2. It's referenced via `/hero-background.jpg` in the component
3. The image has 30% opacity to allow the gradient background to show through
4. A gradient overlay (`from-slate-900 via-transparent to-transparent`) is applied on top
5. All text content is positioned with `z-10` to appear above the background

## Performance Optimization

The image is served as a static asset from the public folder, which:
- Loads quickly
- Is cached by browsers
- Can be optimized by CDN in production
- Doesn't require Next.js Image component processing

## Fallback

If the image is not found, the gradient background (`from-slate-900 via-blue-900 to-slate-900`) will still display, ensuring the page remains functional.

## To Replace the Image

Simply replace the `hero-background.jpg` file in the public folder with a new image of the same name. The component will automatically use the new image without any code changes needed.

## Image Recommendations

- **Format**: JPG or WebP for best compression
- **Size**: Keep under 500KB for optimal performance
- **Dimensions**: 1920x1080px minimum
- **Content**: High-contrast images work best with the 30% opacity
- **Aspect Ratio**: 16:9 recommended for full-screen hero sections

