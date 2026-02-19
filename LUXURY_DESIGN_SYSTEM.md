# Tenuto Luxury Web Experience Design System

## Design Rationale

This luxury refinement elevates Tenuto's existing brand foundation through sophisticated texture, depth, and interaction design. The approach maintains the brand's core principles—Frame and Flow, measured authority, restraint—while introducing premium tactile qualities that signal craftsmanship and exclusivity.

**Philosophy**: Luxury through restraint, not excess. Every element must feel intentional, crafted, and purposeful. The experience should feel like entering a private studio where attention to detail is evident but never ostentatious.

---

## 1. Brand Alignment

### Adherence to Existing Guidelines
- ✅ **Frame and Flow**: Maintained through structural grid and horizontal containment
- ✅ **Color Palette**: Studio Black / Canvas White foundation preserved
- ✅ **Typography**: Inter remains primary, with refined weight hierarchy
- ✅ **Voice**: Measured, grounded, precise—no transformation language
- ✅ **Archetype**: Sage × Creator manifests through wisdom + completion focus

### Luxury Enhancements (Additive, Not Replacing)
- **Texture Philosophy**: Subtle paper grain, soft depth shadows, brushed metal accents
- **Interaction Refinement**: Magnetic cursor, micro-parallax, controlled reveals
- **Depth System**: Layered shadows, subtle elevation, atmospheric perspective
- **Motion Refinement**: Slower, more deliberate pacing; measured holds

---

## 2. Visual System

### Color Palette

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Primary Background** | Canvas White | `#FAFAF7` | Main background, creates space |
| **Primary Text** | Studio Black | `#0A0A0A` | Headlines, primary text |
| **Accent CTA** | Direction Red | `#8B5A3C` | Primary buttons, critical moments |
| **Secondary Text** | Studio Black 70% | `#0A0A0A` with 0.7 opacity | Body copy, secondary information |
| **Tertiary Text** | Studio Black 50% | `#0A0A0A` with 0.5 opacity | Microcopy, metadata |
| **Border/Divider** | Studio Black 8% | `#0A0A0A` with 0.08 opacity | Subtle separators |
| **Shadow Base** | Studio Black 12% | `#0A0A0A` with 0.12 opacity | Depth shadows |
| **Shadow Elevation** | Studio Black 20% | `#0A0A0A` with 0.2 opacity | Elevated elements |

**Color Philosophy**: Monochromatic foundation with single accent. Depth created through opacity variations, not color diversity.

### Typography Hierarchy

| Element | Font | Weight | Size (Mobile) | Size (Desktop) | Line Height | Letter Spacing | Max Width |
|---------|------|--------|---------------|-----------------|-------------|----------------|-----------|
| **Hero Headline** | Inter | 700 (Bold) | 2.5rem (40px) | 5rem (80px) | 1.05 | -0.02em | 10ch |
| **Section Headline** | Inter | 700 (Bold) | 2rem (32px) | 3.5rem (56px) | 1.1 | -0.015em | 12ch |
| **Subhead** | Inter | 500 (Medium) | 1.25rem (20px) | 1.75rem (28px) | 1.4 | -0.01em | 20ch |
| **Body Large** | Inter | 400 (Regular) | 1.125rem (18px) | 1.25rem (20px) | 1.7 | 0 | 65ch |
| **Body** | Inter | 400 (Regular) | 1rem (16px) | 1.125rem (18px) | 1.7 | 0 | 65ch |
| **Microcopy** | Inter | 400 (Regular) | 0.875rem (14px) | 0.875rem (14px) | 1.5 | 0.02em | — |
| **Mono Labels** | JetBrains Mono | 400 (Regular) | 0.75rem (12px) | 0.75rem (12px) | 1.4 | 0.1em | — |

**Typography Philosophy**: Generous line heights for readability. Tight letter spacing on headlines for authority. Constrained line lengths for optimal reading experience.

### Spacing & Layout Grid

| Element | Mobile | Desktop | Rationale |
|---------|--------|---------|------------|
| **Section Padding** | 80px top, 80px bottom | 120px top, 120px bottom | Generous breathing room |
| **Content Container** | 24px sides | 48px sides | Frame containment |
| **Max Container Width** | 100% | 1400px | Optimal reading width |
| **Grid Columns** | 12 columns | 12 columns | Consistent structure |
| **Grid Gutter** | 16px | 24px | Proportional spacing |
| **Element Spacing** | 24px | 40px | Clear hierarchy |

**Spacing Philosophy**: Generous negative space creates premium feel. Consistent rhythm through mathematical relationships (base unit: 8px).

### Texture System

| Texture | Implementation | Opacity | Usage |
|---------|----------------|---------|-------|
| **Paper Grain** | SVG noise filter overlay | 2-4% | Background subtlety |
| **Depth Shadow** | Layered box-shadows | 12-20% | Elevation hierarchy |
| **Brushed Accent** | Linear gradient with grain | 5-8% | CTA buttons, premium elements |
| **Atmospheric Fade** | Radial gradient overlay | 3-5% | Image transitions |

**Texture Philosophy**: Barely perceptible. Texture should be felt, not seen. Adds tactility without visual noise.

---

## 3. Layout Structure

### Section Hierarchy & Conversion Flow

1. **Hero Section** (100vh)
   - **Purpose**: Immediate value proposition + premium visual statement
   - **Conversion Goal**: Qualify serious artists
   - **Key Elements**: Headline, subhead, body copy, primary CTA, hero image with parallax
   - **Luxury Treatment**: Full-viewport height, subtle texture overlay, magnetic CTA

2. **Trust/Credibility Section** (Core Tension)
   - **Purpose**: Recognition and psychological alignment
   - **Conversion Goal**: Build trust through honesty
   - **Key Elements**: Tension explanation, split-screen visual metaphor
   - **Luxury Treatment**: Measured reveal, depth layers

3. **Offer Explanation** (What We Do + How It Works)
   - **Purpose**: Clarity on service model
   - **Conversion Goal**: Reduce ambiguity
   - **Key Elements**: Process overview, structured flow
   - **Luxury Treatment**: Sequential reveals, process diagram with depth

4. **Social Proof** (Who It's For + Proof)
   - **Purpose**: Self-identification and credibility
   - **Conversion Goal**: Trust reinforcement
   - **Key Elements**: Persona descriptions, proof elements
   - **Luxury Treatment**: Grid layout with hover states, subtle image reveals

5. **Differentiation** (Comparison)
   - **Purpose**: Mental categorization
   - **Conversion Goal**: Clarity on differences
   - **Key Elements**: Comparison structure
   - **Luxury Treatment**: Clean typography focus, minimal visual noise

6. **Service Structure**
   - **Purpose**: Set expectations
   - **Conversion Goal**: Serious inquiry qualification
   - **Key Elements**: Engagement model, boundaries
   - **Luxury Treatment**: High-touch framing, exclusive feel

7. **Emotional Outcome**
   - **Purpose**: Emotional closure
   - **Conversion Goal**: Pre-CTA emotional resonance
   - **Key Elements**: Understated outcome description
   - **Luxury Treatment**: Centered, reflective layout

8. **CTA Section**
   - **Purpose**: Conversion
   - **Conversion Goal**: Qualified inquiry
   - **Key Elements**: Primary CTA, secondary CTA
   - **Luxury Treatment**: Generous spacing, magnetic interaction

9. **Footer**
   - **Purpose**: Closure and navigation
   - **Key Elements**: Copyright, links
   - **Luxury Treatment**: Minimal, restrained

---

## 4. Interactive Elements

### Cursor Magnetism System

**Implementation**: Custom cursor that follows mouse with slight delay, creates magnetic pull on CTAs

```javascript
// Cursor follows with 0.15x speed (magnetic effect)
// On CTA hover: cursor scales to 1.2x, creates glow
// Smooth easing: easeOutCubic
```

**Behavior**:
- **Default**: Subtle following cursor (24px circle, Studio Black 20% opacity)
- **Hover CTA**: Cursor expands to 32px, Direction Red glow, magnetic pull
- **Hover Link**: Cursor expands to 28px, subtle scale
- **Hover Image**: Cursor shows "view" indicator

### Micro-Parallax Depth Layers

**Implementation**: Multiple layers moving at different speeds based on scroll

**Layers**:
- **Background**: Moves at 0.3x scroll speed (atmospheric)
- **Content**: Moves at 1x scroll speed (standard)
- **Foreground Elements**: Moves at 1.2x scroll speed (emphasis)

**Usage**: Hero section, image reveals, process diagram

### Hover Interactions

| Element | Hover Effect | Duration | Easing |
|---------|-------------|----------|--------|
| **Primary CTA** | Scale 1.02, shadow elevation, Direction Red glow | 300ms | easeOutCubic |
| **Secondary CTA** | Border opacity increase, subtle scale 1.01 | 300ms | easeOutCubic |
| **Image** | Subtle scale 1.01, shadow depth increase | 400ms | easeOutCubic |
| **Card/Grid Item** | Elevation increase, border reveal | 400ms | easeOutCubic |
| **Link** | Underline reveal, opacity increase | 200ms | easeOutCubic |

**Philosophy**: Subtle, intentional. Never playful or excessive. Every interaction reinforces premium feel.

### Scroll Animations

**Reveal Pattern**: Fade in + slide up (20px) with stagger

**Timing**:
- **Headline**: 0ms delay, 800ms duration
- **Subhead**: 150ms delay, 800ms duration
- **Body**: 300ms delay, 800ms duration
- **Elements**: 100ms stagger between items

**Easing**: `[0.16, 1, 0.3, 1]` (luxury curve)

**Performance**: Uses `will-change` and `transform` for GPU acceleration. Degrades to opacity-only on low-performance devices.

---

## 5. Texture & Depth

### Depth System

**Elevation Levels**:
- **Level 0** (Base): No shadow
- **Level 1** (Subtle): `0 1px 2px rgba(10, 10, 10, 0.08)`
- **Level 2** (Card): `0 2px 8px rgba(10, 10, 10, 0.12)`
- **Level 3** (Elevated): `0 4px 16px rgba(10, 10, 10, 0.16)`
- **Level 4** (Modal/CTA): `0 8px 24px rgba(10, 10, 10, 0.2)`

**Usage**:
- Navigation: Level 1
- Cards/Grid Items: Level 2
- Hover States: Level 3
- Primary CTAs: Level 4

### Texture Overlays

**Paper Grain**:
```css
background-image: url("data:image/svg+xml,...");
opacity: 0.02-0.04;
mix-blend-mode: overlay;
```

**Brushed Metal Accent** (CTAs):
```css
background: linear-gradient(135deg, rgba(139, 90, 60, 0.1) 0%, rgba(139, 90, 60, 0.05) 100%);
background-image: [grain texture];
```

**Atmospheric Fade** (Image transitions):
```css
radial-gradient(circle at center, transparent 0%, rgba(10, 10, 10, 0.03) 100%);
```

---

## 6. Performance Constraints

### Loading Strategy
- **Critical CSS**: Inline in `<head>`
- **Font Loading**: `font-display: swap` for Inter
- **Images**: Lazy loading with `loading="lazy"`, WebP format
- **Animations**: GPU-accelerated (`transform`, `opacity` only)

### Mobile Optimization
- **Touch Targets**: Minimum 44x44px
- **Swipe Gestures**: Native scroll, no custom gestures
- **Animation Reduction**: Respects `prefers-reduced-motion`
- **Font Sizing**: Minimum 16px to prevent zoom on iOS

### Accessibility
- **Contrast Ratios**: 
  - Body text: 7:1 (WCAG AAA)
  - Headlines: 4.5:1 minimum (WCAG AA)
- **Motion Sensitivity**: Respects `prefers-reduced-motion` media query
- **Focus States**: Visible focus indicators (2px outline, Direction Red)
- **Keyboard Navigation**: All interactive elements accessible

### Performance Targets
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

---

## 7. Implementation Approach

### Technology Stack
- **Framework**: React + TypeScript (existing)
- **Styling**: Tailwind CSS (existing) + custom CSS for textures
- **Animation**: Framer Motion (existing) + GSAP for cursor magnetism
- **Smooth Scroll**: Lenis (existing)

### Custom Components Needed

1. **MagneticCursor**: Custom cursor component with magnetic pull
2. **ParallaxLayer**: Wrapper for parallax depth effects
3. **RevealOnScroll**: Scroll-triggered reveal wrapper
4. **TextureOverlay**: Reusable texture overlay component
5. **DepthCard**: Card component with elevation system

### GSAP Integration (for cursor)
```javascript
import { gsap } from 'gsap';

// Cursor follow with magnetic effect
gsap.to(cursorRef, {
  x: mouseX,
  y: mouseY,
  duration: 0.3,
  ease: "power2.out"
});
```

### CSS Custom Properties
```css
:root {
  --studio-black: #0A0A0A;
  --canvas-white: #FAFAF7;
  --direction-red: #8B5A3C;
  --shadow-base: rgba(10, 10, 10, 0.12);
  --shadow-elevated: rgba(10, 10, 10, 0.2);
  --spacing-base: 8px;
  --transition-luxury: cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## Visual System Summary Table

| System Element | Specification | Rationale |
|----------------|----------------|------------|
| **Primary Color** | Studio Black `#0A0A0A` | Authority, depth |
| **Background** | Canvas White `#FAFAF7` | Space, clarity |
| **Accent** | Direction Red `#8B5A3C` | Intentional moments |
| **Headline Font** | Inter Bold (700) | Authority, clarity |
| **Body Font** | Inter Regular (400) | Readability |
| **Base Spacing** | 8px grid | Mathematical consistency |
| **Max Width** | 1400px | Optimal reading width |
| **Grid System** | 12 columns | Structural foundation |
| **Shadow System** | 4 elevation levels | Depth hierarchy |
| **Texture Opacity** | 2-4% | Subtle tactility |
| **Animation Duration** | 600-800ms | Measured pacing |
| **Easing Curve** | `[0.16, 1, 0.3, 1]` | Luxury feel |

---

## Interaction System Description

### Cursor Behavior
- **Default**: 24px circle, follows mouse with 0.15x speed (magnetic lag)
- **CTA Hover**: Expands to 32px, Direction Red glow, stronger magnetic pull
- **Link Hover**: Expands to 28px, subtle scale
- **Image Hover**: Shows "view" indicator, slight expansion

### Scroll Behavior
- **Smooth Scroll**: Lenis with luxury easing curve
- **Parallax**: Background layers move at 0.3x speed
- **Reveals**: Fade in + slide up (20px) with 100ms stagger
- **Performance**: GPU-accelerated, degrades gracefully

### Hover States
- **CTAs**: Scale 1.02, shadow elevation, glow effect
- **Cards**: Elevation increase, border reveal
- **Images**: Subtle scale 1.01, depth increase
- **Links**: Underline reveal, opacity increase

### Motion Philosophy
- **Intentional**: Every animation has purpose
- **Measured**: Slower pacing (600-800ms) for luxury feel
- **Restrained**: No bounce, no excessive movement
- **Accessible**: Respects `prefers-reduced-motion`

---

## Deliverables Checklist

- ✅ Design rationale documented
- ✅ Visual system summary table provided
- ✅ Interaction system described
- ✅ Implementation approach specified
- ✅ Performance constraints defined
- ✅ Accessibility standards maintained
- ✅ Brand alignment verified

---

**Next Steps**: Implement luxury components with magnetic cursor, texture overlays, and refined interactions while maintaining brand foundation and conversion focus.
