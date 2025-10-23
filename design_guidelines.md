# Design Guidelines: Warehouse Onboarding Task Management System

## Design Approach
**Selected Approach:** Design System - Productivity-Focused
**Rationale:** This is a utility-driven application for warehouse management requiring clarity, efficiency, and data organization. Drawing inspiration from Linear's clean interface combined with Material Design's organizational patterns.

**Key Design Principles:**
- Clarity over decoration - information must be easily scannable
- Task-focused hierarchy - critical actions always prominent
- Print-friendly layouts - reports must translate well to paper
- Professional warehouse environment aesthetic

---

## Core Design Elements

### A. Color Palette

**Primary Brand Colors:**
- Primary Blue: 210 100% 45% (trust, professionalism, action buttons)
- Primary Dark: 210 50% 25% (headers, emphasis)

**Functional Colors:**
- Success Green: 142 75% 45% (completed tasks)
- Warning Orange: 35 85% 55% (tasks due soon - 24-48 hours)
- Danger Red: 358 75% 50% (overdue tasks)
- Info Blue: 200 95% 55% (notifications, helper text)

**Neutral Palette (Dark Mode Primary):**
- Background: 220 15% 12%
- Surface: 220 15% 16%
- Surface Elevated: 220 15% 20%
- Border: 220 10% 25%
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%
- Text Muted: 0 0% 50%

**Light Mode (for printing/reports):**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Border: 220 10% 90%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 40%

---

### B. Typography

**Font Families:**
- Primary: Inter (via Google Fonts) - body text, UI elements
- Headings: Inter Semi-Bold/Bold - all headings
- Monospace: JetBrains Mono - timestamps, dates

**Typographic Scale:**
- Display (h1): text-4xl font-bold (new hire name, main dashboard heading)
- Section Headers (h2): text-2xl font-semibold (review forms, "Week 1 Tasks")
- Subsection (h3): text-xl font-semibold (task categories, card titles)
- Body Large: text-base (task descriptions, form fields)
- Body: text-sm (helper text, metadata)
- Small: text-xs (timestamps, secondary info)

**Line Heights:**
- Headings: leading-tight
- Body: leading-relaxed
- Forms: leading-normal

---

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Tight spacing: p-2, gap-2 (compact lists, form groups)
- Standard spacing: p-4, gap-4 (cards, between sections)
- Generous spacing: p-8, gap-8 (page sections, major components)
- Section breaks: py-12, py-16, py-20 (between major dashboard sections)

**Grid System:**
- Dashboard: 12-column responsive grid
- Task lists: Single column on mobile, 2-column on tablet/desktop for side-by-side comparison
- Review forms: Max-width container (max-w-4xl) centered for readability

**Container Strategy:**
- Dashboard main: max-w-7xl mx-auto px-4
- Forms/Reports: max-w-4xl mx-auto px-6 (print-optimized)
- Modals: max-w-2xl

---

### D. Component Library

**Navigation:**
- Top navigation bar with logo (US Electrical Services banner), search, and user profile
- Sidebar navigation (collapsible on mobile) with: Dashboard, Active Onboardings, Reports, Settings
- Breadcrumb navigation for deep pages (Dashboard > New Hire Name > 30-Day Review)

**Dashboard Components:**

1. **Stats Cards Row:**
   - 4 cards showing: Active New Hires, Tasks Due Today, Overdue Tasks, Upcoming Reviews
   - Icon + number + label layout
   - Colored accent borders (left-4 border) matching status

2. **New Hire Cards Grid:**
   - Cards with: Avatar placeholder, Name (large), Role, Start Date, Progress bar
   - Quick actions: View Details, Send Reminder
   - Status badge (On Track / Needs Attention / Overdue)

**Task Management:**

3. **Task Checklist Component:**
   - Grouped by time period (collapsible accordions): Pre-Start, Day 1-3, Week 1, etc.
   - Each task row: Checkbox, Task title, Responsible person tag, Due date badge, Timestamp (when completed)
   - Hyperlinks preserved in task descriptions (underlined, primary color)
   - Overdue tasks highlighted with red left border
   - Completed tasks: checked, timestamp shown, slightly muted

4. **Task Detail Modal:**
   - Task title, full description, responsible person, due date
   - Completion section: Checkbox, "Mark Complete" button, auto-captured timestamp display
   - Notes field for adding context
   - Action history log

**Forms & Reviews:**

5. **Profile Form:**
   - Two-column layout on desktop: Personal info (left) + Contact info (right)
   - Fields: Team Member Name, Start Date, Hiring Manager, Hiring Manager's Manager, Safety Leader, HR Contact, Buddy (name + email)
   - Clear visual grouping with subtle background boxes

6. **Review Forms (30/60/90-day, Two-week Expectations):**
   - Print-optimized layout (single column, generous margins)
   - Company logo in header (US Electrical Services banner)
   - Review period title, date, team member name prominent
   - Sections: Performance Summary, Strengths, Areas for Improvement, Goals
   - Text areas with visible borders for handwritten notes in print
   - Signature section: Two columns (Hiring Manager | Team Member), each with: Print Name, Signature line, Date field
   - "Print" button (hidden when printing) with PDF export option

**Data Display:**

7. **Progress Indicators:**
   - Linear progress bars showing overall completion (e.g., "45% Complete - 18 of 40 tasks")
   - Color-coded: < 50% = orange, 50-90% = blue, > 90% = green

8. **Notification Center:**
   - Bell icon with badge count in top nav
   - Dropdown panel showing recent notifications
   - Each notification: Icon, message, timestamp, quick action link

**Buttons & Actions:**

- Primary actions: Solid blue background, white text (Submit, Save, Mark Complete)
- Secondary actions: Outline variant with blue border (Cancel, Back)
- Danger actions: Red background for destructive actions (Delete, Remove)
- Icon buttons for compact areas (edit, delete, expand)

**Forms:**
- Input fields: Dark surface background, light border, focus ring in primary color
- Labels: text-sm font-medium above fields
- Helper text: text-xs text-muted below fields
- Date pickers: Calendar dropdown, clear date display
- Select dropdowns: Custom styled with chevron icon
- Validation: Red border + error message for invalid fields

---

### E. Animations

**Minimal, Purposeful Motion:**
- Task check animation: Quick scale + color change (150ms)
- Accordion expand/collapse: Smooth height transition (200ms)
- Modal enter/exit: Fade + slight scale (250ms)
- Loading states: Subtle pulse on skeleton loaders
- NO scroll-triggered animations, parallax, or decorative motion

---

## Page-Specific Layouts

### Dashboard (Home)
- Hero section: Welcome banner with "Onboarding Dashboard" title, quick stats summary
- Stats cards in 4-column grid (responsive to 2-col on tablet, 1-col mobile)
- Active new hires grid (3 columns desktop, 2 tablet, 1 mobile)
- Upcoming tasks list (chronological)
- Recent notifications feed

### New Hire Detail Page
- Header: New hire name, avatar, role, start date, progress bar
- Tabs: Overview (summary), Tasks (full checklist), Reviews (forms), Activity Log
- Task checklist organized in collapsible time period sections
- Floating action button for quick email/reminder

### Review Forms
- Clean, centered layout (max-w-4xl)
- Company logo at top
- Form title and metadata
- Content sections with ample white space
- Signature area at bottom
- Print button in top-right (screen only)

---

## Accessibility & Responsiveness

- All interactive elements minimum 44px touch target
- Keyboard navigation support throughout
- ARIA labels on all icons and actions
- High contrast ratios maintained (WCAG AA)
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Print styles: Hide navigation, optimize margins, ensure logo visibility

---

## Images & Assets

**Company Logo:**
- US Electrical Services banner image in header (dark mode compatible version)
- Included on all printable review forms

**Icons:**
- Use Heroicons (outline for secondary actions, solid for primary/status)
- Task status icons, notification icons, action icons throughout

**No Hero Images:** This is a utility application - no decorative hero imagery needed. Focus on data clarity and task completion.