# Design Spec: Premium Visual Pivot (Inspired by thecrib.ng)

## 1. Overview
Transition the website from a "Bold & Energetic" aesthetic to a "Premium, Sophisticated, and Professional" identity. The goal is to mirror the high-end, clean, and trustworthy feel of `thecrib.ng` while maintaining the domain-specific copywriting for Today's Timothy.

## 2. Visual Identity

### 2.1 Color Palette
- **Primary (Deep Trust):** `#0A192F` (Deep Navy) or `#1A1A1A` (Rich Black)
- **Accent (Luxury):** `#C5A059` (Champagne Gold) or `#B8860B` (Dark Goldenrod)
- **Secondary/Neutral:** `#F8F9FA` (Off-white background), `#E9ECEF` (Light Gray dividers)
- **Text:** `#212529` (Primary), `#6C757D` (Muted/Secondary)

### 2.2 Typography
- **Font Family:** Poppins (Retained)
- **Styling:** 
    - Headings: Increased `letter-spacing: 0.02em`, semi-bold weight, centered alignment for key sections.
    - Body: Increased `line-height: 1.7` for readability and "airy" feel.

### 2.3 UI Elements
- **Cards:** Replace heavy glassmorphism with minimal white cards, thin `1px` borders (`#E9ECEF`), and soft `box-shadow: 0 10px 30px rgba(0,0,0,0.05)`.
- **Buttons:** 
    - Primary: Solid Deep Navy with Gold text or Gold with Navy text.
    - Secondary: Outline style with thin borders, no heavy gradients.
- **Spacing:** Significant increase in `padding` and `margin` between sections to create a sense of luxury and space.

## 3. Layout Structure (Landing Page)

### 3.1 Hero Section
- **Visual:** High-resolution, professional image with a sophisticated dark overlay.
- **Content:** Centered headline, elegant sub-headline, and a clean primary CTA button.
- **Motion:** Slow fade-in of text elements.

### 3.2 Trust/Partner Section
- A clean, horizontal strip of monochromatic logos (grayscale), maintaining a professional corporate look.

### 3.3 Feature/Benefits Grid
- Minimalist 3-column grid.
- Small, elegant gold icons instead of large colorful graphics.
- Plenty of white space around each item.

### 3.4 Event Teaser
- Professional banner image with a clean, floating info-card.
- Sophisticated countdown timer (minimalist numbers, no loud colors).

### 3.5 Footer
- Deep Navy background, gold accents for links, clean social icons in a simple row.

## 4. Motion & Interaction
- **Style:** Transition from "Bouncy/Energetic" to "Smooth/Fluid."
- **Animations:** 
    - Use `opacity` and `translateY` (slow glide) for scroll reveals.
    - Remove confetti and high-frequency animations.
    - Retain the testimonials carousel but with a slower, smoother transition.

## 5. Copywriting Strategy
- **Tone:** Inspiring, Prestigious, and Authoritative.
- **Mapping:**
    - *Property Portal (thecrib.ng)* $\rightarrow$ *Spiritual/Educational (Today's Timothy)*
    - "Manage your properties" $\rightarrow$ "Elevate your spiritual journey"
    - "Find the perfect home" $\rightarrow$ "Discover your divine purpose"
    - "Professional Management" $\rightarrow$ "Guided Excellence"

## 6. Technical Implementation
- **CSS:** Update `css/ttc-theme.css` with new design tokens.
- **JS:** Refactor `js/ttc-animations.js` to replace high-energy effects with smooth transitions.
- **HTML:** Update `index.html` structure to match the minimalist, spaced-out layout.
