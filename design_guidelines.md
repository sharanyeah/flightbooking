# Backpack Travel Dashboard Design Guidelines

## Design Approach
**System-Based Approach**: Using Skyscanner's Backpack Design System
- Justification: Travel booking platform requiring consistency, trust, and usability over visual novelty
- Leverages Skyscanner's proven travel UX patterns and component library
- Ensures accessibility and mobile-first responsive design

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Backpack Blue: 215 100% 69% (primary actions, navigation)
- Sky Blue: 204 100% 97% (backgrounds, cards)

**Supporting Colors:**
- Gray Scale: 220 9% 46% to 0 0% 100% (text hierarchy)
- Success Green: 150 100% 33% (confirmations)
- Warning Orange: 25 100% 57% (alerts, price highlights)

### B. Typography
- **Primary**: Skyscanner Relative (Backpack's system font)
- **Hierarchy**: BpkText components (xs, sm, base, lg, xl, xxl)
- **Weights**: Regular (400), Medium (500), Bold (700)

### C. Layout System
**Tailwind Spacing Primitives**: 2, 4, 6, 8, 12, 16
- Cards: p-6, gap-4
- Sections: py-8, px-4
- Grid gaps: gap-6 (desktop), gap-4 (mobile)

### D. Component Library

**Core Components:**
- BpkCard: Elevated travel option containers with subtle shadows
- BpkButton: Primary (solid blue), Secondary (outline), sizes sm/base
- BpkText: Consistent typography hierarchy
- BpkSpinner: Loading states for booking actions
- BpkBadge: Price highlights, amenity tags

**Layout Components:**
- Dashboard header with BpkText xxl for main title
- Responsive grid: 3-column desktop, 1-column mobile
- TravelCard component with image, details, and booking CTA

**Navigation:**
- Clean header with app title and minimal navigation
- Tab-style category filters (Flights, Hotels, Cars, Activities)

### E. Visual Treatments

**Cards Design:**
- Clean white backgrounds with subtle elevation
- Rounded corners (border-radius: 8px)
- Travel images at top of cards (16:9 aspect ratio)
- Price prominence with larger text and accent color
- Clear booking CTAs with primary button styling

**Data Presentation:**
- Structured information hierarchy
- Icon usage for amenities and features
- Price formatting with currency symbols
- Star ratings for hotels using Backpack's rating component

### F. Responsive Behavior
- **Desktop**: 3-column grid layout with generous spacing
- **Tablet**: 2-column grid with adjusted card sizing
- **Mobile**: Single column stack with full-width cards
- Touch-friendly button sizes (minimum 44px height)

### G. Interactions
- **Booking Confirmations**: Browser alerts with booking details
- **Card Hover**: Subtle elevation increase on desktop
- **Loading States**: BpkSpinner during simulated booking process
- **No complex animations**: Focus on utility and speed

## Content Strategy
**Dummy Data Categories:**
- 20+ flight routes with varied pricing and airlines
- 15+ hotels per destination with full amenity details
- Multiple car rental options across vehicle types
- 10+ activities per destination with pricing and descriptions
- Coverage for major destinations: Paris, London, Tokyo, NYC, Barcelona, Rome

**Professional Standards:**
- Real-world pricing and realistic travel details
- Comprehensive hotel amenities and car specifications
- Authentic activity descriptions and tour information
- Consistent data structure across all travel types