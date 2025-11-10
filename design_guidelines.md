# Design Guidelines: Family Budget Management System

## Design Approach
**Selected Approach:** Design System (Dashboard-Oriented)
**Primary Inspiration:** Linear's clarity + Notion's data organization + Modern fintech dashboards
**Rationale:** Financial management requires clarity, scannable data presentation, and efficient workflows. Users need quick access to key metrics and transaction management.

## Typography System

**Font Stack:**
- Primary: Inter (via Google Fonts) - exceptional readability for data-heavy interfaces
- Monospace: JetBrains Mono - for numerical values, amounts, dates

**Hierarchy:**
- Page Titles: text-3xl font-semibold
- Section Headers: text-xl font-semibold
- Card Titles: text-lg font-medium
- Body Text: text-base font-normal
- Labels/Meta: text-sm font-medium
- Numerical Data: text-lg font-mono font-semibold
- Small Meta: text-xs font-medium

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Tight spacing: gap-2, p-2 (within cards, between inline elements)
- Standard spacing: gap-4, p-4 (card padding, form fields)
- Section spacing: gap-6, py-6 (between card sections)
- Major spacing: gap-8, p-8 (dashboard grid gaps, page padding)
- Large sections: py-12 (between major page sections)

**Container Structure:**
- Dashboard: max-w-7xl mx-auto px-4
- Forms/Modals: max-w-2xl
- Cards: Full width within grid constraints

## Core Components

### Dashboard Layout
Primary 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Summary Cards Row: 3 metric cards showing Total Balance, Monthly Income, Monthly Expenses
- Charts Section: 2-column layout (pie chart for category breakdown + line chart for trends)
- Recent Transactions: Full-width table below charts

### Summary Metric Cards
- Large numerical display (text-3xl font-mono)
- Label above number (text-sm uppercase tracking-wide)
- Compact footer with period indicator
- Subtle border, rounded-lg corners
- Padding: p-6

### Transaction Table
- Headers: Sticky, font-semibold, text-sm uppercase
- Rows: Alternating treatment for scanability
- Columns: Date (w-32), Description (flex-1), Category (w-40), Amount (w-32 text-right font-mono)
- Row padding: py-3 px-4
- Action buttons: Inline on hover (Edit/Delete icons)

### Add Transaction Form
Full-width modal (max-w-2xl) with:
- Header with title and close button
- Form grid: 2 columns for Type/Date, full-width for Description
- Category dropdown with icon indicators
- Amount input with currency symbol prefix
- Action buttons: Cancel (secondary) + Save (primary), right-aligned

### Category Filter Chips
Horizontal scrollable row (flex gap-2 overflow-x-auto pb-2)
- Pill-shaped buttons (rounded-full px-4 py-2)
- Active state with distinct visual treatment
- "All" chip always present

### Charts Container
- Card wrapper with p-6
- Chart title (text-lg font-semibold mb-4)
- Chart canvas area (min-h-64)
- Use Chart.js or Recharts library via CDN

### Navigation
Top horizontal bar (fixed/sticky):
- Logo/Title left
- Main nav items center (Dashboard, Transactions, Categories, Settings)
- Add Transaction button right (prominent primary button)
- Height: h-16, padding: px-6

### Form Elements
- Input fields: h-12, rounded-lg, px-4, border-2
- Labels: text-sm font-medium mb-2 block
- Select dropdowns: Consistent height with inputs
- Date picker: Native input[type="date"] styled consistently
- Spacing between fields: space-y-4

### Buttons
- Primary: px-6 py-3 rounded-lg font-medium
- Secondary: Same dimensions, different visual treatment
- Icon buttons: w-10 h-10 rounded-lg (for table actions)
- Large CTA: px-8 py-4 text-lg (Add Transaction in nav)

### Category Tags
Small inline badges:
- rounded-full px-3 py-1 text-xs font-medium
- Icon + label combination
- Use within table cells and forms

## Data Visualization

**Chart Types:**
- Donut Chart: Category expense breakdown (center shows total)
- Line Chart: Balance over time trend
- Both charts: Clean grid lines, clear labels, legend below chart

**Chart Styling:**
- Consistent padding within chart cards
- Tooltips on hover with formatted currency values
- Responsive sizing (aspect ratio maintained)

## Responsive Behavior

**Desktop (lg:):**
- 3-column metric cards
- 2-column chart layout
- Full table with all columns

**Tablet (md:):**
- 2-column metric cards
- Stacked charts (1 column)
- Table scrolls horizontally if needed

**Mobile:**
- Single column everything
- Metric cards stack vertically
- Transaction table: Card-based layout instead of table
- Bottom sheet for Add Transaction form

## Animations
Minimal, purposeful only:
- Modal fade-in/slide-up (duration-200)
- Dropdown menus: Simple fade (duration-150)
- NO hover animations, transitions, or scroll effects
- Success/error states: Brief fade-in notification

## Accessibility
- All interactive elements: Focus rings with offset
- Form inputs: Associated labels with proper for/id
- Buttons: Clear focus states
- Table: Proper semantic markup (thead, tbody, th, td)
- ARIA labels for icon-only buttons
- Keyboard navigation fully supported

## Icons
**Library:** Heroicons (via CDN)
- Navigation: outline variants
- Actions: mini/solid variants (20px)
- Categories: Custom mapping (<!-- CUSTOM ICON: food, transport, etc. -->)
- Status indicators: outline variants

---

**Key Principle:** Clarity and efficiency over decoration. Every element serves the goal of quick budget comprehension and frictionless transaction management.