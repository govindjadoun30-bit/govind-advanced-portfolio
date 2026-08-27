# Govind Jadoun — Advanced Portfolio

## Project Overview

This project is a responsive personal portfolio developed as part of the Week 5 Advanced CSS & Modern Layouts project.

The portfolio focuses on modern CSS techniques including CSS Grid, Flexbox, CSS custom properties, animations, transitions, advanced selectors, responsive layouts, and BEM-style CSS organization.

The design uses a clean **gold + white visual direction** with a modern professional interface and an optional dark theme.

---

## Objectives

The main objectives of this project are:

- Build a modern responsive personal portfolio
- Apply CSS Grid for complex page layouts
- Use Flexbox for component-level alignment
- Implement CSS variables for reusable design tokens
- Create a Light/Dark theme system
- Add smooth animations and transitions
- Implement scroll-based reveal animations
- Apply advanced selectors and pseudo-elements
- Follow BEM-style CSS naming conventions
- Ensure the portfolio works across desktop, tablet and mobile devices
- Maintain accessible focus and reduced-motion behavior

---

## Week 5 Requirements Covered

### CSS Grid

CSS Grid is used for major two-dimensional layouts including:

- Hero section
- About section
- Skills section
- Projects section
- Approach section
- Contact section

The project grid also uses different column and row configurations for featured and wide project cards.

### Flexbox

Flexbox is used for one-dimensional component layouts such as:

- Navigation
- Navigation links
- Hero actions
- Project tags
- Profile card alignment
- Footer/content alignment

### CSS Variables

CSS custom properties are used to maintain reusable design tokens for:

- Primary colors
- Secondary colors
- Background colors
- Text colors
- Border colors
- Shadows
- Border radius
- Spacing
- Transitions
- Typography

This makes the design easier to maintain and update.

### Theme Switching

The portfolio supports both:

- Light Mode
- Dark Mode

The selected theme is stored using `localStorage`, allowing the preference to remain available after refreshing the page.

### Animations and Transitions

The portfolio includes:

- Hero entrance animation
- Floating visual card animation
- Scroll reveal animations
- Project card hover effects
- Card movement and 3D interaction
- Button hover transitions
- Navigation hover effects
- Profile card interactions
- Smooth scrolling

Animations primarily use `transform` and `opacity` for smoother browser rendering.

### Advanced Selectors

The project uses modern CSS selectors and pseudo-elements including:

- `:hover`
- `:focus`
- `:focus-visible`
- `:last-child`
- `::before`
- `::after`

These selectors are used for interactive states, decorative elements and visual effects.

### BEM Methodology

The CSS follows BEM-style naming conventions.

Examples:

```text
project-card
project-card__visual
project-card__content
project-card__title
project-card--featured
project-card--wide