# Design Guidelines: Cyberpunk-Brutalist Portfolio for Aryan Jain

## Design Approach
**Reference-Based Cyberpunk-Brutalism**: Drawing from luxury streetwear brands (Supreme, Off-White) meets hacker/terminal aesthetics (Matrix, Cyberpunk 2077 UI). Every section is a disruptive statement piece.

## Core Design Principles
1. **Unapologetic Boldness**: No subtlety—massive typography, aggressive contrasts, in-your-face statements
2. **Controlled Chaos**: Intentional glitches, asymmetry, and raw energy balanced with professional credibility
3. **Interactive Rebellion**: Every interaction should feel powerful and deliberate

## Typography System
- **Display/Hero**: Ultra-bold condensed sans-serif (900 weight), all caps for impact statements, sizes ranging from 4xl to 9xl
- **Manifesto/Headers**: Heavy brutalist sans (700-900 weight), mixed case, 3xl to 6xl
- **Body/Technical**: Monospace for code/tech elements, clean sans-serif (400-600) for readability, base to lg sizes
- **Glitch Treatment**: Layered text with offset duplicates for digital distortion effect

## Layout System
**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 24 (p-4, m-8, gap-12, py-16, space-y-24)
- Generous negative space for breathing room despite bold elements
- Asymmetric grid layouts—avoid centered symmetry
- Sharp geometric containers with angular borders

## Hero Section
- Full-viewport statement (min-h-screen)
- Large brutalist name treatment with glitch animation overlay
- Rebellious tagline in condensed caps
- Aggressive geometric shapes as background elements
- Animated scan-line effect across viewport
- CTA button with magnetic hover effect

## Personal Manifesto Section
- Oversized typography (text-7xl to text-9xl) spanning full width
- Statement broken into dramatic line breaks
- Scroll-triggered reveal animations (slide + fade)
- Distressed texture overlay on text
- Angular bracket elements framing content

## Projects Showcase (Animated Posters)
- Grid layout (2 columns desktop, 1 mobile) with gap-8
- Each project as movie poster-style card:
  - Bold geometric frame with sharp angles
  - Tech stack badges as metallic pills overlaid on poster
  - Glowing border on hover with scale transform
  - Modal overlay for deep-dive (fullscreen takeover)
- Projects: Electricity Forecasting (energy grid visual), Career Coach AI (resume scanner visual)

## Internships (Tape-Deck Cards)
- Horizontal swipeable carousel
- Retro cassette/VHS aesthetic cards:
  - Company logo as label
  - Role as track title
  - Impact metrics as duration/timestamps
  - Drag-to-swipe interaction with momentum
- Companies: IBM CSRBOX, Coltri Marthub, Accio Jobs

## Achievements Section
- Staggered grid layout (masonry-style)
- Achievement cards drop into view with:
  - Sequential timing (0.1s delay between each)
  - Bounce/thud landing effect
  - Shake animation on completion
- Include: SIH Semi-Finalist, Published Research, Linux Certification, DSA Foundation

## Tech Playground (Interactive Skills)
- Skills displayed as chunky pills/buttons in flowing grid
- Each skill triggers unique micro-interaction:
  - Python: Sparking particles on hover
  - React: Component breakout animation
  - AWS: Cloud drift effect
  - ML/AI: Neural network pulse
  - Docker: Container stack shuffle
- Magnetic attraction effect when cursor approaches
- Glitch flicker on click

## Terminal Contact Section
- Command-line interface aesthetic
- Input fields styled as terminal prompts
- Typewriter effect for labels
- ASCII art decoration elements
- Submit button as "EXECUTE" command

## Component Library
- **Buttons**: Chunky, angular, sharp edges with glowing borders, magnetic pull on hover
- **Cards**: Hard shadows, geometric clipping, metallic sheen treatments
- **Badges**: Pill-shaped tech tags with glow effects
- **Modals**: Fullscreen takeover with aggressive slide-in animations
- **Scrollbar**: Custom styled with neon glow track

## Animation Strategy
Strategic high-impact moments only:
- Hero glitch text (continuous subtle)
- Scroll-triggered section reveals (one-time)
- Hover interactions on projects/skills (on-demand)
- Achievement drop-in (sequential one-time)
- NO excessive page-wide animations

## Images
- **Hero Background**: Abstract digital grid, circuit board pattern, or terminal code rainfall (full-bleed, low opacity overlay)
- **Project Posters**: Custom graphics representing each project (electricity grid visualization, AI brain network)
- **No stock photos**: All imagery should feel digital, technical, custom-generated

## Responsive Behavior
- Desktop: Full asymmetric layouts, multi-column grids
- Tablet: 2-column max, maintain boldness
- Mobile: Single column, stack everything, preserve oversized typography impact (scale down to text-4xl minimum)

## Professional Balance
Despite rebellion, maintain:
- Clear hierarchy for resume scanning
- Readable contact information
- Professional project descriptions in modals
- LinkedIn/GitHub links prominently displayed
- Downloadable resume option

This portfolio should feel like a luxury streetwear drop meet a hacker manifesto—confident, skilled, and impossible to ignore.