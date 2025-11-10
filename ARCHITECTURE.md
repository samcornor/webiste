# Architecture Documentation

## Project Overview
This is a modern, production-grade therapist website built with Next.js 14 (App Router), React, TypeScript, and Tailwind CSS.

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

### SEO & Performance
- Next.js metadata API for SEO
- Schema.org structured data
- Image optimization with next/image
- Server components for performance

## Directory Structure

```
/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── book/              # Booking page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components (Header, Footer)
│   └── sections/         # Page sections (Hero, Testimonials, etc.)
├── lib/                  # Utility functions and constants
│   ├── data/            # Mock data (services, testimonials, blog)
│   ├── utils/           # Helper functions
│   └── types/           # TypeScript types
├── styles/              # Global styles
├── public/              # Static assets
│   ├── images/
│   └── fonts/
├── hooks/               # Custom React hooks
└── tests/               # Test files
```

## Component Architecture

### UI Components (Reusable)
- Button
- Card
- InputField
- SectionHeader
- Navbar
- Footer

### Section Components (Composable)
- Hero
- Testimonials
- ServicesList
- BlogGrid
- ContactForm
- BookingForm

## Design System

### Colors (Calming Palette)
- **Primary**: Sage Green (#9CA986)
- **Secondary**: Beige (#F5F1E8)
- **Accent**: Soft Terracotta (#E6B8A2)
- **Neutral**: White, Gray shades
- **Dark Mode**: Muted dark backgrounds with warm accents

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Spacing
- Consistent spacing scale (4, 8, 16, 24, 32, 48, 64, 96px)
- Generous whitespace for calm aesthetic

## Features

### Core Features
1. Responsive design (mobile-first)
2. Dark mode support
3. SEO optimization
4. Accessibility (WCAG AA)
5. Performance optimization
6. Schema markup for local business

### Interactive Features
1. Smooth scroll navigation
2. Animated page transitions (Framer Motion)
3. Newsletter subscription
4. Contact form with validation
5. Booking system with calendar
6. Blog with search and tags
7. Google Maps integration

## Code Standards

### TypeScript
- Strict mode enabled
- Proper prop typing for all components
- Type definitions in lib/types

### Component Structure
```typescript
// Example component structure
interface ComponentProps {
  // Props definition
}

export function Component({ prop1, prop2 }: ComponentProps) {
  // Component logic
  return (
    // JSX
  );
}
```

### Naming Conventions
- Components: PascalCase (e.g., `ServiceCard.tsx`)
- Utilities: camelCase (e.g., `formatDate.ts`)
- Constants: UPPER_SNAKE_CASE
- Files: Match component name

## Testing Strategy
- Unit tests for utilities (Jest)
- Component tests (React Testing Library)
- E2E tests for critical flows (Playwright)

## Deployment
- Platform: Vercel (recommended)
- CI/CD: GitHub Actions
- Environment variables for API keys and secrets

## Security
- Form validation and sanitization
- CSRF protection
- Rate limiting on API routes
- Secure headers configuration

## Future Enhancements
- Online payment integration
- Video consultation booking
- Client portal
- Automated appointment reminders
- Blog CMS integration (Contentful/Sanity)
