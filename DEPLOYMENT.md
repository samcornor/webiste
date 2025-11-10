# Deployment Guide

## Prerequisites

Before deploying, ensure you have:
- Replaced all placeholder content with actual information
- Updated images with real photos
- Configured environment variables
- Tested the build locally: `npm run build`

## Vercel Deployment (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Environment Variables**
   - Add your environment variables in Vercel dashboard
   - See `.env.example` for required variables

4. **Deploy**
   - Click "Deploy"
   - Your site will be live in minutes!

### Custom Domain

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## Netlify Deployment

### Steps:

1. **Build Command**: `npm run build`
2. **Publish Directory**: `.next`
3. **Environment Variables**: Add from `.env.example`

## Manual Deployment

### Build for Production

```bash
npm run build
npm start
```

The application will run on port 3000 by default.

### Using Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t therapist-website .
docker run -p 3000:3000 therapist-website
```

## Environment Variables

Required environment variables (see `.env.example`):

- `NEXT_PUBLIC_SITE_URL` - Your site URL
- `NEXT_PUBLIC_SITE_NAME` - Site name
- `NEXT_PUBLIC_PHONE` - Contact phone
- `NEXT_PUBLIC_EMAIL` - Contact email

Optional:
- `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` - Google Analytics
- `MAILCHIMP_API_KEY` - Newsletter integration
- `SMTP_*` - Email service configuration

## Pre-Deployment Checklist

- [ ] Replace all placeholder content
- [ ] Update therapist profile and credentials
- [ ] Replace placeholder images
- [ ] Update contact information
- [ ] Configure environment variables
- [ ] Test all forms
- [ ] Test responsive design
- [ ] Test dark mode
- [ ] Verify SEO metadata
- [ ] Test accessibility
- [ ] Run production build locally
- [ ] Set up analytics (optional)
- [ ] Configure domain and SSL

## Post-Deployment

1. **Test Production Site**
   - Verify all pages load correctly
   - Test forms and functionality
   - Check mobile responsiveness
   - Verify dark mode works

2. **SEO Setup**
   - Submit sitemap to Google Search Console
   - Verify robots.txt is accessible
   - Test social media preview cards
   - Set up Google Analytics (optional)

3. **Monitoring**
   - Set up error monitoring (Sentry, etc.)
   - Monitor site performance
   - Check analytics regularly

## Troubleshooting

### Build Fails

- Check Node.js version (18+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors: `npm run type-check`

### Images Not Loading

- Verify image URLs are correct
- Check `next.config.js` image domains
- Ensure images are optimized

### Forms Not Working

- Replace console.log with actual API calls
- Set up email service or form handler
- Configure CORS if needed

## Support

For deployment issues, check:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- Open an issue in the repository
