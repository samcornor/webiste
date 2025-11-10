# Quick Start Guide

Get your therapist website up and running in minutes!

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website.

## Customize Your Site

### 1. Update Therapist Information

Edit `/lib/data/therapist.ts`:
```typescript
export const therapistProfile: TherapistProfile = {
  name: 'Your Name',
  credentials: ['Your Credentials'],
  // ... update all fields
};
```

### 2. Update Services

Edit `/lib/data/services.ts`:
- Add, remove, or modify therapy services
- Update pricing and duration
- Customize descriptions

### 3. Replace Images

Replace placeholder image URLs with your own:
- Hero image: Update in `/components/sections/Hero.tsx`
- About page photo: Update in `/lib/data/therapist.ts`
- Blog images: Update in `/lib/data/blog-posts.ts`

Store images in `/public/images/` and reference them like:
```tsx
<Image src="/images/your-photo.jpg" alt="Description" />
```

### 4. Update Contact Information

Edit these files:
- `/components/layout/Footer.tsx` - Footer contact details
- `/app/contact/page.tsx` - Contact page
- `/components/SchemaMarkup.tsx` - SEO structured data

### 5. Customize Colors (Optional)

Edit `/tailwind.config.ts` to change the color palette:
```typescript
colors: {
  primary: { ... },   // Main brand color
  secondary: { ... }, // Secondary color
  accent: { ... },    // Accent color
}
```

### 6. Add Your Blog Posts

Edit `/lib/data/blog-posts.ts`:
- Replace example posts with your content
- Add your own articles
- Update author information

### 7. Configure SEO

Update meta tags in:
- `/app/layout.tsx` - Root metadata
- Each page's `metadata` export
- `/components/SchemaMarkup.tsx` - Structured data

## Development Commands

```bash
# Start dev server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Production build
npm run build

# Run production server
npm start
```

## Key Features

✅ **Responsive Design** - Works on all devices
✅ **Dark Mode** - Automatic theme switching
✅ **SEO Optimized** - Meta tags and schema markup
✅ **Accessible** - WCAG AA compliant
✅ **Fast** - Next.js 14 with server components
✅ **Type Safe** - Full TypeScript support

## File Structure

```
/app/           # Pages (Home, About, Services, Blog, Contact, Book)
/components/    # Reusable components
  /ui/         # Buttons, Cards, Inputs, etc.
  /layout/     # Header, Footer
  /sections/   # Hero, Testimonials, etc.
/lib/
  /data/       # Content (services, blog, testimonials)
  /types/      # TypeScript definitions
  /utils/      # Helper functions
/hooks/        # Custom React hooks
/public/       # Static files
```

## Next Steps

1. ✅ Customize content
2. ✅ Replace images
3. ✅ Test on different devices
4. ✅ Deploy to Vercel (see DEPLOYMENT.md)
5. ✅ Set up custom domain
6. ✅ Configure analytics (optional)

## Need Help?

- 📖 Read the full [README.md](README.md)
- 🚀 Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment
- 🏗️ See [ARCHITECTURE.md](ARCHITECTURE.md) for details
- 💬 Open an issue on GitHub

## Important Notes

- Replace ALL placeholder content before deploying
- Update contact forms to use real API endpoints
- Add your Google Analytics ID if needed
- Test thoroughly in production before launch

Enjoy your new website! 🎉
