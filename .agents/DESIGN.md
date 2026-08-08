---
name: Nebula Arcade
colors:
  surface: '#00132c'
  surface-dim: '#00132c'
  surface-bright: '#283a54'
  surface-container-lowest: '#000e23'
  surface-container-low: '#071c35'
  surface-container: '#0c2039'
  surface-container-high: '#182b44'
  surface-container-highest: '#233550'
  on-surface: '#d4e3ff'
  on-surface-variant: '#c2c6d5'
  inverse-surface: '#d4e3ff'
  inverse-on-surface: '#1e314b'
  outline: '#8c909f'
  outline-variant: '#424753'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e69'
  primary-container: '#4d8efe'
  on-primary-container: '#00285c'
  inverse-primary: '#005ac1'
  secondary: '#ebc236'
  on-secondary: '#3c2f00'
  secondary-container: '#c19c01'
  on-secondary-container: '#443600'
  tertiary: '#ffb780'
  on-tertiary: '#4e2600'
  tertiary-container: '#db760f'
  on-tertiary-container: '#442000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004494'
  secondary-fixed: '#ffe084'
  secondary-fixed-dim: '#ebc236'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ffdcc4'
  tertiary-fixed-dim: '#ffb780'
  on-tertiary-fixed: '#2f1400'
  on-tertiary-fixed-variant: '#6f3800'
  background: '#00132c'
  on-background: '#d4e3ff'
  surface-variant: '#233550'
  arcade-red: '#EA4335'
  arcade-green: '#34A853'
  arcade-pink: '#FF4081'
  surface-dark: '#1B1C24'
  glow-blue: rgba(66, 133, 244, 0.4)
  glass-fill: rgba(255, 255, 255, 0.05)
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 80px
---

## Brand & Style

This design system is built to capture the high-energy, gamified spirit of a technical playground. It targets a developer and cloud-enthusiast audience, blending a professional technical foundation with a vibrant "arcade" aesthetic. 

The style is **Vibrant & Glassmorphic**, characterized by high-saturation gradients, deep cosmic backgrounds, and translucent "frosted glass" containers. The emotional goal is to evoke curiosity, achievement, and playfulness. Key visual markers include glowing borders, neon accents derived from the Google brand palette, and a sense of depth that makes UI elements feel like glowing tokens or game levels floating in space.

## Colors

The palette is optimized for a **Dark Mode** experience. The core background uses a deep navy (`#071C35`) to provide maximum contrast for the vibrant Google brand colors. 

- **Primary Blue:** Used for primary actions and system-level branding.
- **Secondary Yellow:** Reserved for achievements, "level up" indicators, and secondary highlights.
- **Vibrant Accents:** Red and Green are used for high-energy decorative elements and status indicators.
- **Glow Tints:** Each brand color has a corresponding transparent "glow" variant used for shadows and border illumination, creating a neon-lit environment.

## Typography

The typography system uses **Plus Jakarta Sans** for headlines to mimic the clean, geometric, and friendly nature of Google’s modern brand. For body and utility text, **Hanken Grotesk** provides high legibility and a contemporary technical feel.

Display styles should use heavy weights and tight letter-spacing to command attention. Labels and metadata should use uppercase styling with increased letter-spacing to maintain clarity against dark, textured backgrounds.

## Layout & Spacing

The layout follows a **Fluid Grid** model with high internal padding to give elements "room to glow." 

- **Desktop:** 12-column grid with generous 64px outer margins and 24px gutters.
- **Mobile:** 4-column grid with 16px margins. 
- **Rhythm:** All spacing (padding, margins) is derived from a 4px base unit. 
- **Composition:** Large hero areas should feature centralized text with floating decorative icons. Cards are typically arranged in a 3-column masonry or fixed grid to represent "levels" or "modules."

## Elevation & Depth

Depth is not communicated through traditional shadows, but through **Tonal Layers** and **Backdrop Blurs**.

1.  **Level 0 (Base):** Deep Navy (`#071C35`).
2.  **Level 1 (Surface):** Semi-transparent Dark Navy (`#1B1C24`) with a 1px solid border (10% white).
3.  **Level 2 (Active Cards):** Glassmorphic fill (5% white) with a 20px Backdrop Blur. These elements feature "Glowing Borders"—thin, high-saturation gradients that appear to emit light.
4.  **Level 3 (Modals/Popups):** Higher opacity glass fills with a 40px blur and an outer "aura" glow using the primary or secondary color at 20% opacity.

## Shapes

The shape language is consistently **Rounded**, avoiding sharp corners to maintain the approachable, "bouncy" arcade feel. Standard containers use a 0.5rem (8px) radius, while interactive buttons and chips use a more pronounced 1rem or full-pill shape to encourage clicking. Icons should feature rounded terminals and thick strokes.

## Components

### Buttons
Primary buttons use high-vibrancy gradients (e.g., Blue to Green) with white text. They should have a subtle outer glow that intensifies on hover. Secondary buttons are "Ghost" style with a glass background and a colored border.

### Cards (Level Selection)
Cards are the core of the arcade experience. They feature a glassmorphic background, a top-aligned playful icon, and a "Glowing Border." On hover, the border should animate or transition into a full brand-color gradient (Red, Yellow, Blue, or Green depending on the level type).

### Chips & Badges
Small, pill-shaped indicators for "Points," "Difficulty," or "Status." These use high-contrast fills (e.g., `#FF4081` for high priority) with a semi-transparent glow behind the text.

### Input Fields
Dark backgrounds (`#1B1C24`) with a subtle 1px border. On focus, the border should transition to a Primary Blue glow, and the inner fill should lighten slightly.

### Progress Bars
Thick, rounded tracks with a vibrant gradient fill. Use a secondary "glow" layer behind the progress bar to make it appear as if it's charging with energy.