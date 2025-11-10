#!/bin/bash

# Therapist Website Deployment Script
# This script helps deploy the website to various platforms

set -e

echo "🚀 Starting deployment process for Therapist Website..."

# Check if we're on the correct branch
BRANCH=$(git branch --show-current)
if [ "$BRANCH" != "main" ]; then
    echo "⚠️  Warning: You're not on the 'main' branch. Current branch: $BRANCH"
    read -p "Do you want to continue? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Deployment cancelled."
        exit 1
    fi
fi

# Run tests and build
echo "📦 Running tests and building the application..."
npm run lint
npm run type-check
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please fix the errors above."
    exit 1
fi

# Check if git is clean
if [ -n "$(git status --porcelain)" ]; then
    echo "📝 You have uncommitted changes. Committing them now..."
    git add .
    git commit -m "Prepare for deployment - $(date)"
    echo "✅ Changes committed."
fi

# Push to remote
echo "📤 Pushing to remote repository..."
git push origin $BRANCH

echo ""
echo "🎉 Deployment preparation complete!"
echo ""
echo "Next steps:"
echo "1. Deploy to Vercel (recommended): https://vercel.com/import"
echo "2. Or deploy to Netlify: https://app.netlify.com/drop"
echo "3. Or use Docker: docker build -t therapist-website . && docker run -p 3000:3000 therapist-website"
echo ""
echo "Don't forget to:"
echo "- Configure environment variables in your hosting platform"
echo "- Set up your custom domain"
echo "- Configure analytics if desired"
