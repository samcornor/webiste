# Contributing to Therapist Website

Thank you for your interest in contributing to this project!

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Code Standards

### TypeScript
- Use TypeScript strict mode
- Define proper types for all props and functions
- Avoid using `any` - use proper types or `unknown`

### Components
- Use functional components with hooks
- Export default for pages, named exports for utilities
- Keep components focused and reusable
- Add prop types for all components

### Styling
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Support dark mode with `dark:` variants
- Use the `cn()` utility for conditional classes

### Code Quality
- Run `npm run lint` before committing
- Run `npm run type-check` to verify TypeScript
- Format code with `npm run format`
- Write clear, descriptive commit messages

## Project Structure

```
/app/          - Next.js pages and routes
/components/   - React components
  /ui/         - Reusable UI components
  /layout/     - Header, Footer
  /sections/   - Page sections
/lib/          - Utilities and data
  /data/       - Mock data
  /types/      - TypeScript types
  /utils/      - Helper functions
/hooks/        - Custom React hooks
/public/       - Static assets
```

## Making Changes

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Test your changes locally
4. Commit with clear messages
5. Push to your fork
6. Open a Pull Request

## Pull Request Guidelines

- Describe what your PR does
- Include screenshots for UI changes
- Ensure all tests pass
- Follow existing code style
- Update documentation if needed

## Testing

Before submitting:
- Test on multiple screen sizes (mobile, tablet, desktop)
- Test in light and dark mode
- Check keyboard navigation
- Verify accessibility

## Questions?

Feel free to open an issue for questions or discussions.
