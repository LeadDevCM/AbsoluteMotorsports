# Design Guidelines for Absolute Motorsports Website

## Design Approach Selection
**Selected Approach:** Hybrid Design System with Trust-Building Elements
- **Primary:** Material Design system for structured content and forms
- **Enhancement:** Professional automotive industry visual patterns for credibility
- **Justification:** Local service business needs functional efficiency with professional trust-building aesthetics

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Deep Blue: 220 85% 25% (professional automotive trust)
- Warm Gray: 220 10% 95% (clean backgrounds)
- Action Red: 0 85% 55% (emergency services, CTAs)

**Dark Mode:**
- Background: 220 15% 12%
- Surface: 220 10% 18%
- Text: 220 5% 95%

### B. Typography
**Font Stack:** Inter (Google Fonts) + system fallbacks
- **Headings:** Inter Semi-Bold (600) - sizes 2xl, xl, lg
- **Body:** Inter Regular (400) - size base, sm
- **Buttons/Labels:** Inter Medium (500) - size sm

### C. Layout System
**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12, 16
- **Micro spacing:** p-2, m-2 (form elements, tight layouts)
- **Standard spacing:** p-4, m-4, gap-4 (general content)
- **Section spacing:** p-8, m-8, gap-8 (major content blocks)
- **Page spacing:** p-12, m-12 (page margins, hero sections)

### D. Component Library

**Navigation:**
- Fixed header with company logo and primary navigation
- Mobile hamburger menu with overlay
- Sticky contact phone number for mobile users

**Service Cards:**
- Clean card design with service icon, title, and brief description
- Hover states with subtle elevation
- Consistent aspect ratios and spacing

**Forms:**
- Material Design inspired form fields with proper labels
- Clear validation states and error messaging
- Prominent submit buttons with loading states

**Contact Elements:**
- Prominent phone number display
- Business hours clearly visible
- Service area coverage map integration

## Page-Specific Guidelines

### Homepage
- Professional hero section (no large hero image - focus on service message)
- Service overview grid (6-8 key services)
- Service areas prominently featured
- Trust indicators (years in business, certifications)

### Services Page
- Comprehensive service grid based on reference site structure
- Clear categorization (Maintenance, Repair, Installation, Specialty)
- Service descriptions with transparent pricing approach mentions

### Contact/Location
- Enoch, Utah location prominence
- Service area coverage (Iron, Beaver, Washington Counties)
- Appointment booking form
- Emergency contact information highlighted

## Images
- **No large hero image** - focus on clean, professional messaging
- **Service images:** High-quality photos of UTVs/SXS vehicles in Utah terrain
- **Location images:** Shop exterior and service bay photos
- **Icon usage:** Heroicons for service categories and UI elements
- **Image placement:** Service cards, about section, and contact page
- **Image treatment:** Subtle overlays on any background images with proper contrast for text

## Interactive Elements
- **Buttons on images:** Use variant="outline" with blurred backgrounds
- **No custom hover/active states** - rely on component defaults
- **Minimal animations:** Subtle fade-ins only, no distracting motion
- **Focus on usability:** Clear navigation and easy service discovery

## Mobile Optimization
- **Mobile-first approach** with responsive breakpoints
- **Touch-friendly** button sizes and spacing
- **Simplified navigation** with clear hierarchy
- **Local business focus** with prominent contact methods