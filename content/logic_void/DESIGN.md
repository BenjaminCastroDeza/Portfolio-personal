---
name: Logic & Void
colors:
  surface: '#fcf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fcf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45464d'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#fcf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  mono-label:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: '0'
spacing:
  unit: 8px
  container-max: 960px
  gutter: 32px
  section-padding: 128px
  element-gap: 24px
---

## Brand & Style

This design system is built for the high-level computer scientist, prioritizing structural logic and information density over visual flair. The brand personality is clinical, precise, and authoritative, echoing the aesthetics of a well-documented API or a high-end research paper.

The style is **Pure Minimalism**. It avoids all decorative flourishes, including animations, gradients, and shadows. Visual interest is instead generated through mathematical spacing, rigorous typographic hierarchy, and the intentional use of empty space to isolate key concepts. The objective is to provide a zero-friction reading experience that communicates technical competence through restraint.

## Colors

The palette is strictly functional, utilizing a monochromatic scale to establish hierarchy. 

- **Primary:** A deep Slate Black used for headings and primary text to ensure maximum contrast and readability.
- **Secondary:** A Slate Gray used for subheaders and meta-data, creating a clear visual distinction from primary content.
- **Accent:** A soft Slate Blue reserved exclusively for interactive elements (links) and terminal-style highlights.
- **Neutral/Background:** A crisp white foundation with a subtle cool-gray surface color for distinct content blocks, maintaining a "laboratory" feel.

## Typography

This design system uses **Inter** for the vast majority of the interface to leverage its exceptional legibility and neutral, systematic tone. **Space Grotesk** is introduced sparingly as a label font to provide a subtle nod to technical and scientific environments without disrupting the minimalist flow.

Type scales are generous, favoring vertical rhythm. Headlines use tighter tracking and heavier weights to anchor sections, while body text uses a comfortable 1.6 line-height to facilitate long-form technical reading.

## Layout & Spacing

The layout follows a **Fixed Grid** model centered on a 960px maximum width. This narrow container mimics the measure of a technical manuscript, preventing line lengths from becoming too wide for optimal tracking.

The spacing rhythm is aggressive. Sections are separated by large vertical gaps (128px+) to force the user to focus on one project or concept at a time. The internal logic follows an 8px base unit. Alignment is strictly flush-left; centered text should be avoided to maintain the "structured data" appearance.

## Elevation & Depth

In keeping with the flat design philosophy, this design system rejects shadows and Z-axis depth. Hierarchy is established through:

1.  **Low-contrast outlines:** Sections and cards are defined by 1px solid borders in a light gray (`#E2E8F0`).
2.  **Tonal layers:** A subtle background shift from white to a very light gray (`#F8FAFC`) is used to denote secondary content areas or code blocks.
3.  **Negative space:** Depth is perceived through the distance between elements rather than their "height" off the page. No elements should overlap.

## Shapes

The shape language is **Sharp**. A 0px border-radius is applied to all elements, including buttons, input fields, and images. This reinforces a rigid, engineering-focused aesthetic. The only exception is the natural curvature of the typography. Lines are consistently 1px thick—neither hairline nor bold—to maintain a blueprint-like quality.

## Components

- **Buttons:** Rectangular with 1px solid primary-color borders. Fill is transparent (Ghost style) for secondary actions and solid primary-color for main CTAs. Text is uppercase `mono-label`.
- **Chips / Tags:** Small, rectangular boxes with a light gray background and no border. Used for listing tech stacks (e.g., "Python", "AWS").
- **Cards:** Simple containers with a 1px border. No hover lift or shadow. Content inside should have 32px of internal padding.
- **Lists:** Unordered lists use a simple dash `-` or a square bullet to maintain the technical tone.
- **Input Fields:** Bottom-border only or 1px full-border rectangles. No glows or shadows on focus; focus is indicated by a weight change in the border or a shift to the accent color.
- **Code Blocks:** Syntax highlighting should use a muted, professional scheme. The container should have a subtle gray background and no rounded corners.
- **Data Tables:** Minimalist tables with only horizontal dividers. No vertical lines. Headers should be in `mono-label` typography.