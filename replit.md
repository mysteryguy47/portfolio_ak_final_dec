# Aryan Jain Portfolio

## Overview

A cyberpunk-brutalist personal portfolio website for Aryan Jain, a BTech AI & Data Science student. The site showcases projects, internships, achievements, and technical skills through an aggressive, bold design inspired by luxury streetwear brands and hacker aesthetics. Built as a single-page application with a full-stack architecture supporting a contact form submission system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (single-page application with 404 handling)

**UI Component System**
- Radix UI primitives for accessible, headless components (dialogs, popovers, accordions, forms, etc.)
- shadcn/ui component library configured with "new-york" style preset
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system following cyberpunk-brutalist aesthetic principles defined in `design_guidelines.md`

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management and API request caching
- React Hook Form with Zod resolvers for form validation and management
- Local component state using React hooks

**Styling & Theming**
- Custom Tailwind configuration with cyberpunk-brutalist design tokens
- Dark mode as primary theme (set via `<html class="dark">`)
- Custom font stack: Oxanium/Space Grotesk (display), JetBrains Mono (code), Inter (body)
- CSS custom properties for theming with HSL color values
- Support for both light and dark modes through CSS variables

**Key Features & Sections**
- Hero section with glitch effects and animated scan-line overlay
- Personal manifesto with scroll-triggered reveal animations
- Projects showcase with modal overlays for detailed views
- Internships carousel with swipeable cards
- Achievements section with intersection observer animations
- Interactive tech skills playground with hover/click interactions
- Blog/Thoughts section with brutalist article cards
- Contact form with terminal-style feedback
- Resume viewer with custom cyberpunk-styled PDF overlay
- Custom cursor with glitch trail and magnetic snap effects
- Dark/Gold theme switcher with smooth color transitions
- Sound effects system for enhanced interactivity

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the HTTP server
- ESM module system throughout the codebase
- Custom middleware for request logging and JSON response capture

**API Design**
- RESTful endpoints under `/api` prefix
- Contact form submission: `POST /api/contact`
- Admin contact retrieval: `GET /api/contacts`
- Zod schema validation on incoming requests
- Structured JSON responses with success/error states

**Data Layer**
- Drizzle ORM configured for PostgreSQL with Neon serverless driver
- In-memory storage fallback (`MemStorage`) for development/testing
- Schema-first approach with Zod validation schemas derived from Drizzle tables
- Two primary tables: `users` (authentication placeholder) and `contacts` (form submissions)

**Development Server**
- Vite middleware integration in development mode
- Hot module replacement (HMR) support
- Custom error overlays and dev banners via Replit plugins
- Static file serving for production builds

### External Dependencies

**Database**
- Neon Postgres (serverless PostgreSQL via `@neondatabase/serverless`)
- Connection via `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations

**UI Component Libraries**
- Radix UI family (20+ primitive component packages)
- Embla Carousel for swipeable internship cards
- Lucide React for iconography
- CMDK for command menu patterns

**Form & Validation**
- React Hook Form for form state management
- Zod for schema validation
- @hookform/resolvers for Zod integration

**Utilities**
- clsx and tailwind-merge (via `cn` utility) for conditional className composition
- class-variance-authority for component variant management
- date-fns for date formatting
- nanoid for unique ID generation

**Build & Development Tools**
- esbuild for server-side bundling in production
- tsx for TypeScript execution in development
- PostCSS with Tailwind CSS and Autoprefixer
- TypeScript with strict mode enabled

**Replit-Specific Integrations**
- @replit/vite-plugin-runtime-error-modal for error handling
- @replit/vite-plugin-cartographer for code navigation
- @replit/vite-plugin-dev-banner for development indicators

## New Features Added

### Interactive Enhancements

**Custom Cursor System**
- Custom cursor component with glitch trail effect (`client/src/components/CustomCursor.tsx`)
- Magnetic snap-to-interactive-elements behavior (buttons, links, cards)
- Smooth animation using requestAnimationFrame for 60fps performance
- Automatically hidden on mobile/touch devices via media queries
- CSS-based cursor hiding for seamless integration

**Theme Switcher**
- Dual theme support: Dark (default) and Gold (inverted warm theme)
- ThemeProvider context for global theme state management (`client/src/components/ThemeProvider.tsx`)
- Theme toggle button in fixed top-right position
- Smooth color transitions (300ms) across all elements
- Persists theme preference to localStorage
- Comprehensive CSS variables for both themes in `index.css`

**Sound Effects System**
- Web Audio API-based sound generation (`client/src/hooks/useSoundEffects.tsx`)
- Four sound types: click, hover, swipe, drop
- AudioContext resume fix for Chrome/Safari compatibility
- Mute toggle with localStorage persistence
- Integrated throughout portfolio:
  - Hero: Navigation buttons
  - Projects: Card hover and click
  - Internships: Carousel navigation swipe sounds
  - Contact: Form submission with success drop sound
  - Blog: Card interactions

### Content Sections

**Blog/Thoughts Section**
- Brutalist article card design (`client/src/components/Blog.tsx`)
- Four technical articles showcasing AI/ML and full-stack insights
- Tags, read time, publication date metadata
- Hover effects with sound integration
- Positioned between Tech Playground and Contact sections

**Resume Viewer**
- Custom cyberpunk-styled dialog overlay (`client/src/components/ResumeViewer.tsx`)
- Terminal-style resume preview with key highlights
- Download functionality ready for PDF file
- Accessible via Footer "VIEW RESUME" button
- **Setup Required**: Add your `resume.pdf` file to `client/public/` folder for download to work

## Setup Instructions

### Resume PDF Setup
To enable the resume download feature:
1. Add your resume PDF file to `client/public/resume.pdf`
2. The download buttons in the Resume Viewer will automatically work
3. Without the PDF file, the viewer still shows a terminal-style preview of your credentials

### Customization
- All blog articles are in `client/src/components/Blog.tsx` - update with your own insights
- Resume preview content is in `client/src/components/ResumeViewer.tsx` - customize with your details
- Sound effects can be muted via the speaker icon (top-right)
- Theme can be switched via the theme toggle icon (top-right)

## Technical Implementation Notes

**Performance Optimizations**
- Custom cursor uses CSS transforms for GPU acceleration
- Sound effects use synthetic oscillators (no audio file loading)
- Theme transitions use CSS transitions for smooth visual updates
- All interactive sounds are generated on-demand to minimize memory usage

**Accessibility**
- Custom cursor only active on desktop (hover: hover) and (pointer: fine)
- Mobile devices use default cursor behavior
- Sound effects can be disabled for accessibility preferences
- Resume viewer includes proper ARIA labels and DialogTitle/DialogDescription