# Tenuto Landing Page Design System

## Overview

This landing page implements the complete Tenuto brand specification, following the **Frame and Flow** visual concept with a measured, authoritative design that respects the artist's voice.

## Color System

### Primary Palette
- **Studio Black** (`#0A0A0A`): Deep blue-black with subtle warmth. Used for primary text and structural elements.
- **Canvas White** (`#FAFAF7`): Warm off-white background. Creates space and breathing room.

### Accent Colors
- **Direction Red** (`#8B5A3C`): Muted earthy red with brown undertones. Used for CTAs and critical moments.
- **Process Blue** (`#6B7A8A`): Desaturated medium blue. Reserved for process indicators.
- **Completion Green** (`#7A8B7A`): Deep desaturated sage green. Signals completion and achievement.

## Typography

### Primary Typeface: Inter (Sans)
- **Role**: Primary communication, headlines, interface elements
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)
- **Usage**: Headlines, body copy, UI elements

### Secondary Typeface: Crimson Text (Serif)
- **Role**: Artist testimonials, quotations, narrative content
- **Usage**: Selective use for emotional resonance

### Tertiary Typeface: JetBrains Mono (Mono)
- **Role**: Technical information, code, timestamps
- **Usage**: Sparse, for specific technical contexts

## Layout System

### Grid Structure
- **12-column grid** used throughout
- **Max width**: 1400px container
- **Gutters**: 24px (6 in Tailwind units) on mobile, 48px (12) on desktop
- **Padding**: 24px (6) mobile, 48px (12) desktop

### Spacing Rhythm
- **Section spacing**: 120px (30) top, 100px (25) bottom
- **Element spacing**: 24px (6) between headline/subhead, 48px (12) between subhead/body
- **Content spacing**: 40px (10) between related items, 80px (20) between major sections

## Component Patterns

### Headlines
- **Hero**: 5xl (mobile) → 7xl (tablet) → 8xl (desktop)
- **Section**: 4xl (mobile) → 6xl (desktop)
- **Subhead**: xl (mobile) → 2xl (desktop)
- **Body**: lg (18px) with max-width constraints (65-70ch)

### Buttons
- **Primary**: Direction Red background, Canvas White text
- **Secondary**: Border only, Studio Black text
- **Hover**: Subtle scale (1.02) and color transitions
- **Padding**: px-8 py-4

### Sections
- **Background**: Canvas White (default)
- **Text**: Studio Black with opacity variations (70% for body, 80% for subheads)
- **Borders**: Studio Black at 10% opacity for subtle separation

## Animation Principles

### Motion Philosophy
- **Measured guidance**: Clear, predictable paths with intentional pacing
- **Continuous rather than abrupt**: Smooth transitions, no jarring cuts
- **Responsive but never reactive**: Acknowledgment without exaggeration

### Animation Patterns
- **Fade in**: Opacity 0 → 1 over 600-800ms
- **Fade in up**: Opacity 0 + y:20 → opacity 1 + y:0 over 800ms
- **Stagger**: 100-150ms delay between children
- **Easing**: `[0.16, 1, 0.3, 1]` (luxury curve)

## Visual Guidelines

### Images
- **Style**: Documentary photography, natural light
- **Framing**: Tight, intentional compositions
- **Content**: Process moments, not glam shots
- **Placeholders**: Use descriptive text in brackets

### Avoid
- ❌ Waveforms as decoration
- ❌ Gear fetish imagery
- ❌ Startup gradients
- ❌ Music industry clichés
- ❌ Generic modernism

## Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## Implementation Notes

### Scroll Behavior
- Uses Lenis for smooth scrolling
- Parallax effects on hero section
- Scroll-triggered animations using Framer Motion

### Performance
- Images are placeholders - replace with actual documentary photography
- Animations use `useInView` to trigger only when visible
- Stagger animations prevent overwhelming the user

## Content Structure

The landing page follows this exact order:
1. Hero Section
2. Core Tension Section
3. What We Do Section
4. How It Works (Process)
5. Who It's For (Personas)
6. Differentiation Section
7. Proof / Credibility Section
8. Service Structure Overview
9. Emotional Outcome Section
10. Final CTA Section

Each section maintains consistent spacing, typography hierarchy, and animation patterns while respecting the Frame and Flow concept.
