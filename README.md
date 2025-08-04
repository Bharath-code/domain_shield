# DomainShield Landing Page

A conversion-optimized landing page for DomainShield - Your Domain's Personal Bodyguard.

## Tech Stack

- **Runtime**: Bun
- **Framework**: Astro
- **UI Islands**: Svelte 5
- **Styling**: Tailwind CSS
- **Linting/Formatting**: BiomeJS
- **Backend**: Supabase (Auth + Database + Edge Functions)
- **Analytics**: PostHog

## Project Structure

```
src/
├── components/     # Svelte components for interactive islands
├── pages/         # Astro pages
├── styles/        # Global CSS and Tailwind styles
├── utils/         # Utility functions (Supabase, PostHog, etc.)
└── types/         # TypeScript type definitions
```

## Getting Started

1. **Install dependencies**:
   ```bash
   bun install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Fill in your Supabase and PostHog credentials.

3. **Start development server**:
   ```bash
   bun run dev
   ```

4. **Build for production**:
   ```bash
   bun run build
   ```

## Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run lint` - Run BiomeJS linter
- `bun run lint:fix` - Fix linting issues
- `bun run format` - Format code with BiomeJS
- `bun run check` - Run all checks (lint + format)

## Environment Variables

Create a `.env` file with the following variables:

```env
# Supabase Configuration
PUBLIC_SUPABASE_URL=your_supabase_project_url
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# PostHog Analytics
PUBLIC_POSTHOG_KEY=your_posthog_project_key
PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

## Features

- ✅ Astro with Svelte 5 integration
- ✅ Tailwind CSS with custom design system
- ✅ BiomeJS for linting and formatting
- ✅ Supabase client configuration
- ✅ PostHog analytics integration
- ✅ TypeScript support
- ✅ Responsive design utilities
- ✅ Performance optimized build

## Next Steps

This foundation is ready for implementing the DomainShield landing page components:

1. Hero section with email capture
2. Feature showcase (Bento grid)
3. Social proof and testimonials
4. Pricing section
5. FAQ section
6. Interactive domain checker
7. Guided onboarding flow

All the necessary utilities and configurations are in place to support these features.