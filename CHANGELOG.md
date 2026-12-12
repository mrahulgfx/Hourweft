# Changelog

## 2026-12-12 — Design pass (branch `design/ui-polish`)

Polish within the existing layout and components. No copy changed. Checked in the browser at 1440px and 375px, in light and dark.

### All screens
- Every button, link, tab and option now shows a pointer cursor. Tailwind v4 had dropped it, so 15 of the 24 clickable elements on the dashboard showed the arrow. (`Frontend/src/app/globals.css`)
- Text under 12px raised to 12px: weekday labels, bottom-nav labels, category chips, timeline times, the progress-ring percentage and the week-grid labels. Only the "Ctrl K" key hint and the avatar initial stay at 11px. (`weekly-chart.tsx`, `bottom-nav.tsx`, `entry-row.tsx`, `today-timeline.tsx`, `vertical-timeline.tsx`, `progress-ring.tsx`, `timesheet/page.tsx`)
- Spacing follows one rule: 40px between groups (page header, stats, panels, lists) and 16px from a heading to its content. (`page.tsx`, `daily/page.tsx`, `timesheet/page.tsx`, `settings/page.tsx`, `import/page.tsx`)
- Form controls share one look: the same radius (rounded-xl), a firmer border (slate-300 in light, slate-700 in dark), a hover border, and a darker placeholder colour for contrast. (`input.tsx`, `textarea.tsx`, `select.tsx`, `date-field.tsx`, `time-select.tsx`)
- Empty states: larger description text, and the radius now matches the cards. (`empty-state.tsx`)

### Overview (dashboard)
- Fixed: the Weekly Activity bars never showed, because each day column collapsed to 0px height. (`weekly-chart.tsx`)
- Fixed: Today's Timeline drew entries outside 09:00–18:00 in the wrong place; a 03:30–07:45 entry was drawn from 09:00. Entries are now clipped to the window. The hour labels moved from a horizontal row under the chart to a vertical axis that matches the gridlines, and blocks span the full width. (`today-timeline.tsx`, `page.tsx`)
- Stat cards on phones are a compact row (label left, number right), so the four stats take about half the height they did. (`stat-card.tsx`)
- Fixed: on phones the stat numbers stayed at "0m". The counter's `-100px` in-view margin also shrank the viewport on the left and right, so numbers near the edge never animated. The margin is now vertical only. (`stats-counter.tsx`)
- The category chip on entry rows was invisible (card colour on card colour). It now has its own fill. (`entry-row.tsx`)

### Daily Log
- Same compact phone stats and counter fix as the Overview.
- 40px between stats, Daily Timeline and Detailed Log; 16px from each heading to its content.

### Timesheet
- The Export and Filter buttons now match the 40px height of the controls beside them; they were 32px. (`timesheet/page.tsx`, `filter-popover.tsx`)
- Group spacing as above. Week-grid labels raised to 12px.

### Import
- Header spacing; the "Supports .xlsx and .pdf…" hint raised to 14px.

### Settings
- 40px between section cards (was 16px), so each section reads as its own group.

### Mobile navigation
- The bottom-nav "+" button grew from 36px to 44px (touch target) and gained hover and focus-visible states; nav items are at least 56px tall.

### Login
- Pointer cursor on the Sign in / Create account tabs and buttons (global fix).
- At 375px the "Create account" tab wrapped onto two lines; it now stays on one. (`login/page.tsx`)

### Icons: Tabler
- Every icon now comes from `@tabler/icons-react` (added); `lucide-react` is removed. The imports are aliased to the old local names (`IconClock as Clock3`), so no JSX changed. The sidebar collapse/expand icons are now Tabler's sidebar icons. (`package.json`, 29 files in `src`)
- `components.json` now has `"iconLibrary": "tabler"`, so future `shadcn add` installs use Tabler.

### Timesheet rows
- Day-view rows now match the shared entry row: the category shows as a chip, the time column is right-aligned, and phones show the time range inline. (`timesheet/page.tsx`)
