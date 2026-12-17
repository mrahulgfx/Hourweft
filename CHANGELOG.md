# Changelog

## 2026-12-17 — Design pass 2 (branch `design/ui-polish`)

Polish within the existing layout. No copy changed. Every screen and dialog checked at 1440x900 and 390x844 (plus a 360px overflow check), in light and dark, with reduced motion on. Result on 78 page/size/theme combinations: no horizontal overflow, no console errors, no clickable element without a pointer cursor, no text arrows; only the "Ctrl K" key cap and the avatar initial stay at 11px (as in the first pass).

### All screens
- Fixed: `cn()` silently dropped the type-scale classes (`text-section-heading`, `text-page-title`, `text-card-metric`, `text-card-label`, `text-meta`) whenever a colour class sat next to them, because tailwind-merge read them as colours. Settings section titles rendered at 14px regular instead of the 18px section heading. (`lib/utils.ts`)
- The avatar is solid brand blue instead of an indigo-to-violet gradient. (`avatar.tsx`)
- Buttons and the theme toggle transition colour and transform only, not `transition-all`. (`ui/button.tsx`, `theme-toggle.tsx`)
- Stat cards no longer glow on hover: they are not clickable, and hover stays neutral. The Vengeance UI `GlowBorderCard` wrapper stays; only its glow layer is hidden. (`ui/stat-card.tsx`)

### Phones
- The header avatar now opens the profile menu (Profile details, Change password, Appearance, Sign out). Below 768px the sidebar is hidden, so none of these could be reached before. 44px target with a focus ring; the menu opens below the avatar. (`profile-menu.tsx` gains a `placement="header"` option, `layout/mobile-top-bar.tsx`)

### Overview
- The greeting name is no longer a lone blue word in the headline. (`app/(app)/page.tsx`)
- Weekly Activity and Monthly Target drop their icon tiles (Monthly Target's was amber, a second accent) and match the Today's Timeline header: 18px title, muted meta line, muted value on the right. (`dashboard/weekly-chart.tsx`, `dashboard/progress-ring.tsx`, `app/(app)/page.tsx`)
- Monthly Target: the ring shows one decimal (7.5h) like the line above it; it used to round to whole hours (8h). (`dashboard/progress-ring.tsx`)
- Weekly Activity day labels and the ring percentage are no longer uppercase with wide tracking; bars no longer animate with `transition-all`. (`dashboard/weekly-chart.tsx`, `dashboard/progress-ring.tsx`)

### Daily Log
- Fixed: stepping to another day showed "No work logged on this day" for about a second, even on days with entries, because the page threw away its list and refetched the whole month on every day change. It now keeps each loaded month and filters the day from it, so days in the same month switch at once. A new month shows the loading skeleton until its entries arrive instead of a false empty state, and a late reply can no longer overwrite a newer one. (`app/(app)/daily/page.tsx`)

### Timesheet
- Month view "Week N" labels and the week grid's day labels lose the uppercase tracking class. (`app/(app)/timesheet/page.tsx`)

### Date picker and menus
- The calendar uses the brand blue for today and the selected day (was indigo); weekday labels go from 11.2px uppercase to 12px; day buttons get a visible focus ring; month arrows are darker. (`ui/calendar.tsx`)
- The theme tick in the profile menu is brand blue (was indigo). (`profile-menu.tsx`)

### Dialogs, drawer and search
- Close buttons: a 32px target with a hover surface and a visible keyboard focus ring, instead of a faded 16px icon (the dialog's had no focus style at all). (`ui/dialog.tsx`, `ui/drawer.tsx`)
- Dialog descriptions use the muted ink token; `slate-500` had no dark variant and fell to about 3:1 on the dark card. (`ui/dialog.tsx`)
- Ctrl+K search: hints, counts, icons and the key cap move from `neutral-400/500` (about 2.5:1 on white) to the ink tokens. (`ui/search-modal.tsx`)
- Form errors in the entry drawer and Settings use `red-600`/`red-400` like the sign-in form (`red-500` is under 4.5:1 on white). (`entry-drawer.tsx`, `app/(app)/settings/page.tsx`)

### Sign in
- The main buttons lose the blue drop shadow under them. (`app/(auth)/login/page.tsx`)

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

### Sign in / Create account redesign
- Layout: split screen. Form on the left with the logo pinned top and the note pinned bottom; on the right an inset deep-navy brand panel with a soft brand-blue glow. The animated light-lines background and the floating card are gone. (`login/page.tsx`)
- Brand visual: a fine woven grid with a few lit threads (logged hours woven into the week), in its own band so no text sits over it. Threads draw in once; off under reduced motion. (`components/weave.tsx`, `globals.css` `weft-in`)
- Phones: a short woven band with the tagline replaces the panel.
- Create account is now two steps, Basic details then Security, with a stepper. Continue checks only step 1's fields; Back keeps what was typed.
- Icons: Login2 / IdBadge2 tabs, At (email), LockPassword, UserSquareRounded (name), CameraPlus and PhotoUp (photo), ShieldLock, and one icon per feature (ClockEdit, CalendarStats, FileExport).
- Placeholders: every field has one (`name@company.com`, `Enter your password`, `Your full name`, `Type your answer`).
- Dark mode: the page used to force light mode (in the page and in the first-paint script in `lib/theme.tsx`); it now follows the user's theme, with all colours on the theme tokens.
- Inputs and buttons 48px tall; error text `red-600`/`red-400` for contrast.
- Profile photo removed from Create account; it is set later from the Profile dialog.
- Transitions: the active tab pill slides between Sign in and Create account; switching forms fades the old one out (150ms) before the new one rises in (240ms); Create account steps slide in from the side they come from. Under reduced motion everything switches at once.
- Spacing on one rhythm: tabs to heading 40px, heading to fields 32px, field to field 16px, label to input 8px, last field to the main button 24px (forms are flex columns, so the gaps are exact).

### Icons: Tabler
- Every icon now comes from `@tabler/icons-react` (added); `lucide-react` is removed. The imports are aliased to the old local names (`IconClock as Clock3`), so no JSX changed. The sidebar collapse/expand icons are now Tabler's sidebar icons. (`package.json`, 29 files in `src`)
- `components.json` now has `"iconLibrary": "tabler"`, so future `shadcn add` installs use Tabler.

### Timesheet rows
- Day-view rows now match the shared entry row: the category shows as a chip, the time column is right-aligned, and phones show the time range inline. (`timesheet/page.tsx`)
