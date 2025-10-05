# SmritiSaar Legal Laws Segregator - Design Guidelines

## Design Approach
**Reference-Based Approach**: Legal/professional applications with emphasis on trust, authority, and functionality. Draw inspiration from established legal tech platforms while maintaining the distinctive red/gold brand identity.

## Core Design Principles
- **Authority & Trust**: Professional legal interface that conveys reliability
- **Search-First**: Query input is the primary interaction point
- **Bilingual Support**: Seamless English/Tamil language support
- **Information Density**: Display complex legal data clearly without overwhelming users

---

## Color Palette

### Brand Colors
- **Primary Red**: #8b0000 (Dark Red) - Main brand color for authority and legal gravitas
- **Primary Red Light**: #cc0000 - Interactive elements and hover states
- **Primary Red Dark**: #660000 - Gradients and depth
- **Accent Gold**: #ffd700 - Strategic highlights, icons, borders for premium feel

### Light Mode
- **Background**: #fff5f5 (Light pink tint)
- **Card Background**: #ffffff (Pure white)
- **Text**: #333333 (Dark gray)
- **Borders**: #ffcccc (Light red tint)
- **Shadows**: rgba(139, 0, 0, 0.1)

### Dark Mode
- **Background**: #1a0000 (Very dark red)
- **Card Background**: #2a0000 (Dark red-black)
- **Text**: #ffcccc (Light red tint)
- **Borders**: #660000 (Dark red)
- **Shadows**: rgba(102, 0, 0, 0.3)

---

## Typography

### Font Family
- Primary: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif

### Hierarchy
- **Logo/Brand**: 28px, weight 700
- **Tagline**: 16px, opacity 0.9
- **Section Titles**: 20px, weight 600
- **Case Titles**: 18px, weight 600
- **Body Text**: 16px, line-height 1.6
- **Filter Labels**: 14px, weight 600
- **Small Text/Details**: 14px

---

## Layout System

### Spacing Units
- Use Tailwind units: 2, 4, 8, 12, 15, 20, 25, 30, 40 (p-4, m-8, gap-20, etc.)
- Container max-width: 1200px
- Section padding: 20-30px
- Card padding: 20-25px
- Input padding: 12-16px

### Grid System
- Advanced filters: Auto-fit grid, minmax(200px, 1fr)
- Case cards: Single column, stacked vertically
- Pipeline steps: 5 equal columns (20% each)

---

## Component Library

### Header
- Gradient background (135deg, dark red to red)
- Gold bottom border (4px)
- Logo with scale icon + text + tagline
- Theme toggle button (light/dark mode)

### Search Section
- Prominent card with shadow
- Large input field with rounded corners
- Red action button attached to input (border-radius: 0 8px 8px 0)
- Example query chips below (pill-shaped, light red background)

### Advanced Filters
- Separate card section
- Grid layout for filter groups
- Dropdowns and date inputs with consistent styling
- Labels in brand red color

### ML Pipeline Visualization
- Horizontal 5-step progress indicator
- Circular icons (80px) connected by line
- Icons: fas fa-keyboard → fas fa-brain → fas fa-filter → fas fa-list-ul → fas fa-file-alt
- Active state: Red background, white icon
- Inactive: White/dark background, red icon

### Case Cards
- White/dark card with border
- Hover effect: translateY(-3px) with enhanced shadow
- Case title in red
- Details row with icons (court, calendar, gavel, language)
- Applicable laws section with light background pills
- Tags for batch/document ID

### Buttons
- Primary: Red background (#8b0000), white text, rounded corners
- Hover: Darker red (#660000)
- Theme toggle: Semi-transparent white background, rounded pill

### Form Inputs
- 2px border in light/dark red tints
- Rounded corners (8px)
- Focus state: Border color changes to primary red
- Consistent padding (12-16px)

---

## Images
**No hero images required** - This is a utility-focused legal tool where the search interface is the hero element. Focus remains on functionality over visual storytelling.

---

## Dark Mode Implementation
- Maintain ALL functionality in both modes
- Smooth transitions (0.3s) between modes
- Form inputs, dropdowns, and date pickers must have proper dark backgrounds
- Ensure text contrast meets accessibility standards in both modes

---

## Key Interactions
- **Search**: Primary call-to-action, immediately visible
- **Example chips**: Clickable to populate search query
- **Filter toggles**: Show/hide advanced options
- **Case card hover**: Subtle lift effect
- **Pipeline animation**: Visual feedback during processing

---

## Responsive Behavior
- Mobile: Stack all elements vertically
- Tablet: 2-column filter grid
- Desktop: Full multi-column layouts
- Maintain readability at all breakpoints