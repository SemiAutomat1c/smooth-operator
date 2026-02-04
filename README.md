# Smooth Operators - Event Staffing Website

A professional, dark-themed one-page website for Smooth Operators, an event staffing company with 20+ years of experience.

## Features

- ✨ Dark mode design with glass morphism effects
- 🎨 Elegant typography (Cormorant Garamond + Montserrat)
- 📱 Fully responsive (mobile-first approach)
- 🎭 Smooth scroll animations
- ⚡ Built with Next.js 14+ App Router
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS 4.x for styling

## Tech Stack

- **Framework**: Next.js 16.1.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.18
- **Fonts**: Google Fonts (Cormorant Garamond, Montserrat)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
cd smooth-operator
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
smooth-operator/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Global styles with Tailwind
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── AnimatedSection.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── SectionHeading.tsx
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── WhyUs.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Services.tsx
│   │   ├── CustomSolutions.tsx
│   │   ├── Partners.tsx
│   │   └── Contact.tsx
│   └── layout/             # Layout components
│       ├── FloatingNav.tsx
│       └── Footer.tsx
├── lib/
│   ├── content.ts          # Dutch content and data
│   └── utils.ts            # Utility functions
└── public/
    └── images/             # Static assets
```

## Sections

The website consists of the following sections:

1. **Hero** - Main landing with title and CTA
2. **Waarom Smooth Operators** - About section highlighting 20+ years experience
3. **Portfolio** - 7 featured projects grid
4. **Diensten** - Three service pillars (Op-en-afbouw, Horeca, Logistiek)
5. **Maatwerk** - Custom solutions section
6. **Partners** - Scrolling partner logos marquee
7. **Contact** - Contact information and CTA

## Design System

### Colors

- **Background**: `#0a0a0f` (Deep Charcoal)
- **Surface**: `#111118` (Dark Slate)
- **Primary**: `#d4a574` (Warm Gold)
- **Accent**: `#e8c49a` (Soft Amber)
- **Text**: `#f5f5f5` (Off White)
- **Muted**: `#9ca3af` (Warm Gray)

### Typography

- **Display**: Cormorant Garamond (headings)
- **Body**: Montserrat (body text)

### Effects

- Glass morphism with backdrop blur
- Smooth fade-in-up animations
- Hover state transitions
- Gradient text for headings

## Content Management

All content is centralized in `/lib/content.ts` for easy updates:

- Dutch language throughout
- 7 placeholder projects
- 3 service descriptions
- Partner information
- Contact details

## Customization

### Updating Content

Edit `/lib/content.ts` to update:
- Hero text
- About paragraphs
- Portfolio projects
- Service descriptions
- Contact information

### Changing Colors

Modify the CSS custom properties in `/app/globals.css`:

```css
@theme {
  --color-background: #0a0a0f;
  --color-primary: #d4a574;
  /* ... */
}
```

### Adding Images

Place images in `/public/images/`:
- Project images: `/public/images/projects/`
- Partner logos: `/public/images/partners/`

## Performance

- Static site generation (SSG)
- Optimized Google Fonts loading
- CSS-based animations (GPU accelerated)
- Intersection Observer for lazy animations
- Minimal JavaScript bundle

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Respects `prefers-reduced-motion`
- Proper heading hierarchy
- Focus visible states

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project to Vercel
3. Deploy automatically

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## License

© 2025 Smooth Operators. All rights reserved.

## Contact

For support or inquiries:
- Email: info@smoothoperators.nl
- Phone: +31 20 123 4567

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
