# NewWork Style Guide

## Color Palette

### Brand Colors (Blue)

Used for primary actions, active states, and branding.

- **Brand 50**: `#eff4ff` (Backgrounds, tints)
- **Brand 100**: `#dbe6fe` (Borders, accents)
- **Brand 500**: `#3b82f6` (Primary Buttons, Focus rings)
- **Brand 600**: `#2563eb` (Hover states, Active links)
- **Brand 700**: `#1d4ed8` (Darker hover states)

### Neutral Colors (Slate)

Used for text, borders, and structural elements.

- **Neutral 50**: `#f8fafc` (Page Background)
- **Neutral 100**: `#f1f5f9` (Secondary Backgrounds)
- **Neutral 200**: `#e2e8f0` (Borders)
- **Neutral 500**: `#64748b` (Secondary Text, Icons, Placeholders)
- **Neutral 600**: `#475569` (Body Text)
- **Neutral 900**: `#0f172a` (Headings, Primary Text)
- **White**: `#ffffff` (Card Backgrounds, Input Backgrounds)

### Status Colors

- **Success**: Green-500 (`#22c55e`) for positive actions/status.
- **Error**: Red-600 (`#dc2626`) for errors and destructive actions.

## Typography

**Font Family**: Inter, sans-serif.

### Text Colors

To ensure WCAG AA Compliance (4.5:1 contrast ratio):

- **Headings**: `text-neutral-900`
- **Body Text**: `text-neutral-900` (or `text-neutral-600` on white backgrounds)
- **Secondary Text**: `text-neutral-500` (Minimum contrast for small text). Avoid `text-neutral-400` for text below 18px.
- **Inverse Text**: `text-white` (On Brand-500/600 backgrounds).

## Components

### Buttons

- **Primary**: `bg-brand-600 text-white`. Hover: `bg-brand-700`.
- **Secondary**: `bg-white text-neutral-900 border border-neutral-200`. Hover: `bg-neutral-50`.
- **Ghost**: `bg-transparent text-neutral-600`. Hover: `bg-neutral-100 text-neutral-900`.

### Inputs

- **Background**: `bg-white`.
- **Text**: `text-neutral-900` (Explicitly set).
- **Border**: `border-neutral-200`.
- **Placeholder**: `text-neutral-500`.
- **Icon**: `text-neutral-500`.
- **Focus**: `ring-2 ring-brand-500`.

### Cards

- **Background**: `bg-white`.
- **Border**: `border-neutral-200`.
- **Text**: `text-neutral-900`.
- **Shadow**: `shadow-premium` (Custom soft shadow).

## Accessibility Checklist

1. Ensure all text has a contrast ratio of at least 4.5:1 against its background.
2. Use `text-neutral-500` or darker for icons and placeholders.
3. Ensure interactive elements have visible focus states (`focus:ring-2`).
4. Test across different screen sizes (Responsive Design).
