# Quick Start Guide - Smooth Operators Website

## Getting Started

### 1. Navigate to Project
```bash
cd /Users/ryandeniega/smooth-operator
```

### 2. Start Development Server
```bash
npm run dev
```
Then open: http://localhost:3000

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## Common Tasks

### Update Content (Dutch Text)
Edit the file: `/lib/content.ts`

All website text is centralized here:
- Hero section text
- About paragraphs
- Project names and descriptions
- Service descriptions
- Contact information

### Change Colors
Edit: `/app/globals.css` (lines 5-12)

```css
@theme {
  --color-background: #0a0a0f;  /* Main background */
  --color-surface: #111118;     /* Card backgrounds */
  --color-primary: #d4a574;     /* Gold accent */
  --color-accent: #e8c49a;      /* Light gold */
  --color-muted: #9ca3af;       /* Gray text */
}
```

### Add Project Images
1. Place images in: `/public/images/projects/`
2. Update image paths in `/lib/content.ts`
3. Example: `image: "/images/projects/snowfest.jpg"`

### Add Partner Logos
1. Place SVG logos in: `/public/images/partners/`
2. Update paths in `/lib/content.ts` under `partners.list`

### Change Contact Information
Edit `/lib/content.ts` in the `contact` section:
```typescript
contact: {
  phone: "+31 20 123 4567",      // Update phone
  email: "info@smoothoperators.nl", // Update email
  address: "Amsterdam, Nederland",   // Update address
  social: {
    instagram: "https://...",    // Update social links
    linkedin: "https://...",
    facebook: "https://..."
  }
}
```

---

## Deployment

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import repository to Vercel
3. Auto-deploys on every push
4. Free SSL and CDN included

### Option 2: Netlify
1. Push code to GitHub
2. Connect to Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

### Option 3: Manual Deploy
```bash
npm run build
# Upload .next folder to your hosting
npm run start
```

---

## Project Structure

```
smooth-operator/
├── app/
│   ├── page.tsx           # Main page (import all sections here)
│   ├── layout.tsx         # Root layout (fonts, metadata)
│   └── globals.css        # Global styles
│
├── components/
│   ├── ui/                # Reusable UI components
│   ├── sections/          # Page sections (Hero, Portfolio, etc.)
│   └── layout/            # Navigation and Footer
│
├── lib/
│   └── content.ts         # ALL TEXT CONTENT HERE
│
└── public/
    └── images/            # Add your images here
```

---

## Customization Guide

### Add New Section
1. Create file: `/components/sections/NewSection.tsx`
2. Import in `/app/page.tsx`
3. Add to navigation in `/components/layout/FloatingNav.tsx`

Example:
```tsx
// NewSection.tsx
export const NewSection = () => {
  return (
    <section id="new-section" className="section-padding">
      <div className="container-custom">
        {/* Your content */}
      </div>
    </section>
  );
};

// app/page.tsx
import { NewSection } from "@/components/sections/NewSection";

export default function Home() {
  return (
    <>
      {/* ... existing sections ... */}
      <NewSection />
    </>
  );
}

// FloatingNav.tsx - add to navItems array
{ label: "New Section", href: "#new-section" }
```

---

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### TypeScript Errors
```bash
# Run type check
npm run build
# Check specific file
npx tsc --noEmit
```

---

## Performance Tips

1. **Optimize Images**
   - Use WebP format
   - Keep under 200KB per image
   - Use appropriate dimensions

2. **Keep Content Concise**
   - Long text blocks hurt performance
   - Keep paragraphs under 200 words

3. **Test Mobile Performance**
   - Test on actual devices
   - Use Chrome DevTools mobile emulation

---

## Need Help?

### Documentation
- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs

### Common Issues
- **Images not showing**: Check file paths (case-sensitive!)
- **Styles not working**: Clear `.next` folder and rebuild
- **TypeScript errors**: Check `/lib/content.ts` structure

---

## Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production  
npm run start            # Run production build locally
npm run lint             # Check for code issues

# Deployment
git add .
git commit -m "Update content"
git push                 # Auto-deploys if connected to Vercel/Netlify
```

---

**Last Updated**: February 3, 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅
