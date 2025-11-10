# Website Launch Checklist

## ✅ Pre-Launch Preparation

### Code & Build
- [x] Fixed metadataBase warning in layout.tsx
- [x] Added standalone output for Docker support
- [x] Created production environment file (.env.production)
- [x] Build passes without warnings (`npm run build`)
- [x] Linting passes (`npm run lint`)
- [x] TypeScript checks pass (`npm run type-check`)

### Deployment Configuration
- [x] Created `vercel.json` for optimal Vercel deployment
- [x] Created `Dockerfile` for container deployment
- [x] Created `docker-compose.yml` for local testing
- [x] Created `.dockerignore` for optimized builds
- [x] Created `deploy.sh` script for automated deployment

### Security & Performance
- [x] Added security headers in vercel.json
- [x] Console logs removed in production
- [x] Image optimization configured (AVIF, WebP)
- [x] Static generation working for all pages

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import repository at [vercel.com](https://vercel.com)
3. Configure environment variables from `.env.production`
4. Deploy

### Option 2: Docker
```bash
docker build -t therapist-website .
docker run -p 3000:3000 therapist-website
```

### Option 3: Docker Compose
```bash
docker-compose up -d
```

## 📋 Post-Launch Tasks

### Environment Variables (Configure in hosting platform)
- [ ] `NEXT_PUBLIC_SITE_URL` - Update with actual domain
- [ ] `NEXT_PUBLIC_SITE_NAME` - Confirm site name
- [ ] `NEXT_PUBLIC_PHONE` - Update with real phone number
- [ ] `NEXT_PUBLIC_EMAIL` - Update with real email
- [ ] `NEXT_PUBLIC_ADDRESS` - Update with real address

### Content Updates
- [ ] Replace placeholder images with real photos
- [ ] Update therapist profile and credentials
- [ ] Review and update service descriptions
- [ ] Update blog posts with real content
- [ ] Update testimonials with real client feedback (with permission)

### Technical Setup
- [ ] Configure custom domain
- [ ] Set up SSL certificate (usually automatic)
- [ ] Configure Google Analytics if desired
- [ ] Set up email service for contact forms
- [ ] Test all form submissions
- [ ] Test booking functionality

### SEO & Marketing
- [ ] Submit sitemap to Google Search Console
- [ ] Verify robots.txt is accessible
- [ ] Test social media preview cards
- [ ] Set up Google Business Profile
- [ ] Configure meta tags for each page

### Testing
- [ ] Test all pages load correctly
- [ ] Test mobile responsiveness
- [ ] Test dark mode functionality
- [ ] Test all navigation links
- [ ] Test contact form submission
- [ ] Test booking form
- [ ] Test accessibility (screen readers, keyboard navigation)

### Monitoring & Maintenance
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Set up uptime monitoring
- [ ] Regular backup strategy
- [ ] Update schedule for content

## 🎯 Quick Launch Commands

### For Immediate Launch:
```bash
# Run the deployment script
./deploy.sh

# Then deploy to your chosen platform
```

### For Local Testing:
```bash
# Production build test
npm run build && npm start

# Docker test
docker-compose up -d
```

## 📞 Support Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Docker Documentation](https://docs.docker.com)

## 🔧 Troubleshooting

If build fails:
1. Check Node.js version (18+)
2. Clear cache: `rm -rf .next node_modules && npm install`
3. Check for TypeScript errors: `npm run type-check`

If images don't load:
1. Verify image URLs are correct
2. Check `next.config.js` image domains
3. Ensure images are optimized

If forms don't work:
1. Replace console.log with actual API calls
2. Set up email service or form handler
3. Configure CORS if needed

---

**Remember**: This website uses placeholder content. Update all content, images, and contact information before going live!
