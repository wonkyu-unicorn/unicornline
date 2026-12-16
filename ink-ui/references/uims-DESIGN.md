> Background only. This is the design document of the app Ink UI was made for (UIMS, an order system for a print shop). Its "Ink UI" section is current; where its older sections (Colors, Elevation, Components) disagree with Ink UI, `SKILL.md` wins. Paths in it are that repo's (`web/src/theme/...`); in this folder they are under `src/`.

# Design: Unicorn Graphics order system

## Overview

The order system wears the Unicorn Graphics brand, black ink on white paper, Archivo, square corners and one orange button, tuned for a screen people work in all day. Most of every screen is black and white; colour is spent only where it means something: the one main action, the things you can act on, an order's status and late work. Figures, identifiers and statuses lead; labels, rules and chrome step back so the data is what you see.

The brand is inherited, not restated. Its files live unchanged in `web/src/theme/unicorn-graphics/` (`theme.ts`, `unicorn-graphics.css`, `fonts.css`, `print-loader.tsx`) and are re-copied whole when the brand changes, never edited per screen. The app's tuning layer is `web/src/theme/theme.ts` (working type scale, `dimmed` lightened to a real secondary ink, outline ink badges, 12px table gutters) and `web/src/theme/uims.css` (the `--uims-*` palette, status marks, money emphasis, rules, black focus, board and job-row layouts). Where the two disagree, the tuning layer wins; this file says which value to use when.

Density is a working density, not a website's: 16px body instead of the brand's 18px, fixed type sizes that never rescale with the viewport, 12px table gutters instead of 24px.

**Key Characteristics:**
- Black ink on white paper; colour only where it carries meaning.
- One orange filled button per screen, for the one main action.
- Blue only for things you can act on.
- Status is a coloured square plus a word; the word always carries the meaning.
- Money reads by weight and words: owed is bold, nothing owed steps back, credit is said.
- Square corners everywhere; lines sit only below what they separate.

## Ink UI

Since 2026-12-03 the app wears **Ink UI** over the brand: print-inspired, flat ink on white paper. It lives in `web/src/theme/ink.css` and `web/src/theme/inkTheme.ts` (merged into the app theme in `theme.ts`), is switched on for the whole app by `<body class="ink-ui" data-ink-palette="paper">` (`web/index.html`), and takes its timings from `web/src/theme/motion.ts` (as `--ink-*` variables). Every part is shown at `/ink` (not in the menu; no sign-in). Where this section and the rest of this file disagree, Ink wins; the rest still holds for type, words, money and the meaning of colour. Paper UI (below) is kept only for its `/paper` screen, which switches `<body>` to it while open.

- **Board and sheets:** the header and each screen are white sheets on the warm grey board. No printer's marks and no layout guides in the app (those are only on `/ink`).
- **Inks:** black is the app's ink; cyan is the interactive blue; magenta is late or a problem; process yellow (with a 50–900 scale) is a warning; green is done. Paper's palette, set by `data-ink-palette="paper"`.
- **Words on colour** are always the colour's own 900 shade on a 100–300 tint of it (5.6:1 or better): buttons, badges, notices, messages, status badges. Use `color` or the `ink-tone-k / c / m / y / ok` classes. Problems are a magenta notice titled "Error: …" (`ErrorAlert`).
- **Containers** (Card, Paper withBorder, Fieldset, EmptyState, `.ink-frame`) are registered frames: a soft hairline with a plus mark at each corner. Things that float (menus, dialogs, the side panel) have a black frame and a flat black shadow.
- **Fields** show focus as four corner squares in the state's colour, with a marker (! error, ? warning, ✓ valid). Dropdowns are joined to the field or button that opened them.
- **Status** is a coloured badge (`StatusBadge`): quote a paper frame, open process yellow, shipped green, invoiced solid black.
- **Buttons** are Paper-style slips with square corners: solid by default, Cancel and other secondary actions `variant="light"`, text buttons `subtle`. Nothing changes under the pointer; a click or keyboard focus presses the button down (its shadow and sheen go, it drops 1px). Subtle buttons turn cyan under the pointer.
- **Lists** share one toolbar above the table (`ListToolbar`): the search (`SearchBox`: recent searches, suggestions, "Did you mean …?", a clear button), the filters, then the count and pages as text. The job board uses the same search and toolbar.
- **Asking first:** anything that removes or can't be undone asks in `ConfirmModal` (never the browser's confirm box), the action named for what it does.
- **Typed dates** are MM/DD/YYYY everywhere (`typedDate` in `format.ts`), forgiving about how they are typed (12/15, 12/15/26).
- **Motion:** dropdowns, dialogs and notices feed out of an edge; checking stamps ink down; the loader is three dots. Every timing has a name in `motion.ts`.

## Paper UI (the /paper screen only)

From 2026-12-02 to 2026-12-03 the app wore **Paper UI**: an imitation of physical paper made with subtle shadows. It lives in `web/src/theme/paper.css`, applies only under `.paper-ui`, and takes its timings from `web/src/theme/motion.ts` (as `--paper-*` variables set in `theme.ts`). Every part is shown, with live tuners, at `/paper` (not in the menu). The rest of this section describes that screen only.

The depth model:
- **Desk** (0): the background, warm grey. Every screen is a **sheet** (+1) laid on it.
- **Wells** (−1): pressed into the sheet: a toggle that is on, the page you're on in the menu, trays, totals, an empty state, a board stage. Things you fill in (fields, checkboxes, radios, switch and slider tracks, segmented controls) lie **flat** in the well grey at rest and press in only while focused or held down.
- **Slips** (+2): things you press are raised: buttons, thumbs, the chosen segment, pills, keycaps, page buttons, board cards. They rise a little under the pointer and sit down when clicked.
- **Lifted** (+3): menus, dropdowns, tooltips, dialogs, notices and the side panel, with a long soft shadow and no edge.
- **Printed** (flat): text, figures, links, tables, badges, status marks. A rule on a sheet is a crease.

What changes from the brand rules below:
- **No borders.** Edges come from shadow alone; no ink outlines on fields, buttons, panels or dropdowns.
- **Rounded things you can touch** (16px); sheets, trays and floating panels stay square.
- **State colours are pastel stocks** (rose, butter, mint, lavender, stone), each with its own ink, and shadows on coloured stock take its colour. Problems are a rose tray titled "Error: …" (`ErrorAlert`).
- **Blue still means touch:** a ticked checkbox, a chosen radio, a slider's fill and a chosen date are the interactive blue.
- **Loading** is ink stamped down dot by dot (the default `Loader`); a reloading element can peel off by its corner (`features/paper/Peel.tsx`).
- **Motion:** checking stamps ink straight down; switches and segments drift like paper in a breeze (`driftSpring`); every timing has a name in `motion.ts`.

## Colors

A near-monochrome ink-on-paper palette with three text steps, two line weights, two brand accents with strict jobs, and four status marks.

### Primary
- **Action Orange** (action-orange): the one main action on a screen, always as a filled button with an ink label that turns ink with a paper label on hover (New order, Save, the order's next step). Never text, never decoration.

### Secondary
- **Interactive Blue** (interactive-blue): things you can act on. Hover on links and clickable rows, the current page in the menu, the selected date, a board column a job is dragged over (blue-tint). Never status, never decoration.
- **Blue Tint / Blue Soft** (blue-tint, blue-soft): hover and active fills for subtle and default buttons, menu items and the active nav link.

### Neutral
- **Ink** (ink): everything by default: text, figures, identifiers, the invoiced status mark, the rule under headings and column titles, the focus outline. 19.6:1 on paper.
- **Ink 2** (ink-2, Mantine `dimmed`): secondary: labels beside values, counts, notes, column titles, a voided job. 8.3:1. The brand's own dimmed (#2b2f33) is too close to ink to read as secondary, so `theme.ts` replaces it.
- **Ink 3** (ink-3): nothing to see: a $0.00 balance, an empty value. 4.9:1.
- **Paper** (paper): the only surface colour.
- **Rule Soft** (rule-soft): between rows, under the money strip, between board jobs.

### Status and alert
- **Quote** (status-quote): drawn as an empty grey square; a quote is not a sale and owes nothing.
- **Open Amber** (status-open): in progress. 3.5:1, a non-text mark only.
- **Shipped Green** (status-shipped): out the door, not billed yet.
- **Invoiced** (status-invoiced): ink; billed.
- **Late Red** (late): only for late work, always with the word "Late" (the job board's "Late, due …"). 6.1:1.

### Named Rules
**The One Orange Rule.** One filled orange button per screen, for the main action. A modal or dialog counts as its own screen. Every other button is default (ink outline), subtle or transparent.

**The Blue Means Touch Rule.** Blue appears only on something that responds to the pointer or keyboard. It is never a status, a tag or an accent.

**The Ink Errors Rule.** Errors stay in ink and are said in words ("Error: …"), with a heavier 1.5px ink inset on the field. Red is reserved for late work.

**The Spend Colour Once Rule.** Never use weight and colour together to make one thing louder; pick one.

## Typography

**Display Font:** Archivo Condensed (Archivo pinned to its narrowest width), with system-ui
**Body Font:** Archivo variable, with system-ui, sans-serif

**Character:** One family. The condensed cut is only for the page title; everything below it is plain Archivo at fixed sizes, so screens never rescale between desk, floor and phone.

### Hierarchy
- **Page title** (800, 44px, 0.9, condensed): one per page: Orders, New order, Job board, a customer's name. `Title order={1}`.
- **Panel title** (650, 24px, 1.1): the heading of an order panel (Drawer), a dialog (Modal) or an empty state. Set by the brand stylesheet on those components.
- **Section title** (650, 22px, 1.2): a section on a page (Order details, Jobs, Contacts), with an ink rule under it. `Title order={2} size="h3"` plus the section class.
- **Panel section** (650, 18px, 1.25): Jobs and Payments inside the order panel, a step below its 24px title. `Title order={3} size="h4"`.
- **Panel lead** (650, 18px, 1.25): the customer link that opens the order panel, the first thing read.
- **Figure** (400, 24px, 1.2, tabular): headline figures in the money strip: an order's total, paid and balance; a customer's orders, last order, invoiced and outstanding. Regular weight, so an amount still owed (bold) is the one heavy figure in the row.
- **Body and data** (400, 16px, 1.5): table cells, field values, sentences.
- **Identifier** (700, 16px, tabular): order no., job no. or company in a list; same size as the row, bolder.
- **Label** (700, 14px, 1.3): field labels, fact labels, the label over a figure (in ink-2 there, beside a value).
- **Status word** (600, 14px, 1.3): the word beside a status square, never truncated.
- **Note** (400, 14px): help under a field, counts, "Showing only", board job details; ink-2.
- **Column title** (700, 13px): table headings and the job-row headings in the order form; ink-2.
- **Small note** (400, 13px): the role under the signed-in name, the sync status, secondary lines in Data review; ink-2.

Weights: 400 for reading, 600 for nav, tabs and status words, 650 for headings, 700 for labels, identifiers, buttons and an amount still owed, 800 only for the page title.

### Named Rules
**The 13px Floor Rule.** Nothing below 13px. The brand's 12px caption is lifted to 13px (`fontSizes.xs`).

**The Aligned Figures Rule.** Figures that line up in a column, identifiers and headline figures are always tabular.

**The One Title Rule.** One page title, then the content. No labels or kickers above headings.

## Layout

An app shell: everything sits in one centred column at most **1440px** wide (`.uims-frame`). The header is a sheet across the top of the desk: the logo (56px, 44px under lg), the menu, and an account button (name and role) that opens Change password and Sign out. Under lg the menu folds into a button that opens it as a sheet over the page, with the account links at its foot. Spacing follows the brand scale (4, 8, 12, 16, 24, 32, 48, 64px); page stacks use 32px between blocks, 24px inside a group, 12px between controls; page gutters are 16px under md and 32px from md.

Breakpoints are the common ones (min-width, set in `theme.ts`): xs 576px, sm 640px, md 768px, lg 1024px (the full menu in the header), xl 1280px (the menu at the header's true centre). The brand stylesheet keeps its own media queries.

Tables use 12px gutters and 12px vertical padding so data columns get the room. Wide tables scroll inside their own container rather than the page. Components that live in panels respond to their own width with container queries at 900px:

- **Job board:** seven equal columns with no sideways scrolling; under 900px of room they stack into one.
- **Order form job rows:** at 900px of room or more, one line per job under 13px column titles; below that, each job wraps onto labelled lines.
- **Money strip:** figures sit in a row of equal cells (min 10rem) and wrap on a phone rather than squeeze.

An order opens in a right-side panel (960px) over the list, so the list stays in place.

### Named Rules
**The Order Panel Reading Order Rule.** An order panel reads: customer (panel lead) and status, then total / paid / balance, then the actions, then the facts (dates, PO, contact, terms, addresses), then jobs and payments. A quote shows only its total.

**The Next Step Rule.** In the order panel the next step is orange only when it is unambiguous: "Mark invoiced" for a shipped, not yet invoiced order; "Record payment" for an invoiced order with a balance. An open order or a quote gets no orange; every other action is a default or subtle button.

## Elevation & Depth

Flat. Depth comes from ink rules and the soft row lines, not from shadows or tinted surfaces. Shadows (the brand's soft two-layer ambient shadows) appear only on surfaces that float above the page: drawers, modals, menus, popovers and combobox dropdowns, each also drawn with a 1px ink border; and on a board job while it is being dragged. Overlays are ink at 40% with no blur.

### Named Rules
**The Lines Below Rule.** Lines only ever sit below what they separate: an ink rule under a page section title, under a table's column titles and under a board column heading; soft lines between rows. No rule on top of tables, lists or section headings.

**The Floating Only Rule.** A shadow means the surface floats. Cards, rows and board jobs at rest are flat and unboxed.

## Motion

Motion explains what changed and never makes anyone wait. It uses the Motion library (`motion/react`) and one shared set of timings in `web/src/theme/motion.ts`. Every animation takes its numbers from there by name; none has its own.

| Name | Value | Used for |
|---|---|---|
| `snap` | 0.05s, ease-out | Controls reacting to the hand (the /paper screen's dropdowns; small Ink state changes) |
| `feed` | 0.2s, ease-out | Ink UI: a dropdown, dialog or notice fed out of an edge (and back in at `exit`) |
| `stamp` / `unstamp` | 0.21s / 0.15s | Ink stamped into a checkbox, radio or chip, and lifted off again |
| `round` | 0.9s | One round of Ink's three-dot loader |
| `enter` | spring, 0.3s settle, no bounce | Things arriving that travel: the order panel sliding in |
| `exit` | 0.15s, ease-in | Things leaving: the order panel sliding out. Always quicker than the entrance |
| `fade` | 0.08s, ease-out | Fades that clear the way: the overlay leaving (so the page is back at once, while the panel still slides out at `exit`), an order's details fading in once loaded |
| `refresh` | 0.15s, ease-out | New content replacing old in place: a list's new results fading in, a count's new number, a filter tag arriving |
| `reducedEnter` / `reducedExit` | 0.15s / 0.08s fades | With the computer's "reduce motion" setting: nothing travels, things fade instead |

Curves: arrivals use `ease.out` (`0.16, 1, 0.3, 1`, quick then settling); exits use `ease.in` (`0.4, 0, 1, 1`, gentle then gone). No bounce, no loops.

Hover and press feedback is quick and flat (Ink's `--ink-fast` colour change, the press at Paper's `--paper-move`); nothing moves under the pointer.

**Waits** are named too (`delay` in `motion.ts`): a list's search runs once typing pauses for `search` (0.3s), suggestions and type-to-find fields ask after `suggest` (0.15s), and a date range filter applies one picked date after `firstDate` (0.2s).

**When a list's results change** (filter, search, sort, page): the rows on screen dim to half (`fade`) while the next results load, then the new rows fade in (`refresh`); the result count fades in with its new number. Nothing slides, staggers or flashes. The first load of a screen doesn't animate, and neither does a background refresh of the same results. Pieces: `web/src/components/useResultsMotion.ts` (rows) and `web/src/components/SwapText.tsx` (count).

Built so far: the order panel (`web/src/components/SidePanel.tsx`) and the Orders and Customers lists' results. Dialogs, menus, dropdowns and notices are timed in `inkTheme.ts`.

### Named Rules
**The Shared Timings Rule.** A new animation picks an existing name from `theme/motion.ts`. If none fits, add a name there (and to this table) rather than a number in a component.

**The Exit Faster Rule.** Every exit is quicker than its entrance; anything covering the page clears with `fade`.

## Shapes

Square corners everywhere (0px), inherited from the brand: buttons, fields, badges, status marks, panels and dialogs. Controls carry 1.5px ink edges; floating surfaces a 1px ink border. The only recurring geometry is the 10px status square.

## Components

### Buttons
- **Shape:** square (0px), 700 weight; 52px tall by default, 56px for a page's submit (`size="lg"`), 44px for small in-row actions.
- **Primary:** orange fill with a dark orange label (`--ink-spot-900`, 5.2:1), 24px side padding; no hover change. Subject to The One Orange Rule.
- **Default:** solid black with a paper label (Ink UI: buttons are solid by default; outline variants print solid black too). The secondary action (Edit order, Duplicate, Edit customer).
- **Light:** a muted fill. Cancel, and other ways out of a form or dialog, at the size of the button beside it.
- **Subtle:** no border, no underline; under the pointer the text turns cyan. Row-level and tertiary actions (Undo invoice, Edit, Remove, the board's next-stage action, Clear filters).
- **Focus:** pressed down, as when clicked (Ink UI).

### Status marks
A 10px square in the status colour (1.5px border, filled; empty for a quote), 8px gap, then the word in 14px/600 ink, never truncated. The word carries the meaning; the square is for scanning a list.

### Badges
Tags are ink outlines on paper (Mantine Badge default `variant="outline" color="black"`), square, 700, no uppercase. Used for account facts such as customer type and "Tax exempt". Never coloured.

### Money
- **Owed:** an amount still owed is bold (700).
- **Nothing owed:** a zero balance is ink-3.
- **Credit:** an overpaid balance is written "$X credit", never a minus sign or a colour.
- **Money strip:** a row of figures (14px/700 ink-2 label over a 24px/400 tabular value) with a soft rule below; the balance or outstanding uses the owed / nothing-owed treatment, so it is the only bold figure.

### Tables and lists
- **Rules:** ink rule under the column titles, soft lines between rows, none on top.
- **Gutters:** 12px horizontal, 12px vertical; 16px body, tabular figures; column titles 13px/700 ink-2.
- **Clickable rows:** a whole row opens its order or customer; hover turns the row text blue (0.2s), with no row background. The row's identifier is a real link reachable by Tab but styled like the row (inherit colour and weight, tabular figures, no underline). A value with its own action (filter by it, email it) is plain until hovered, then underlined.
- **Sub-jobs:** indented 24px under their job. A voided job is struck through in ink-2 and kept for its number.

### Inputs / Fields
- **Style:** paper, 1.5px ink border, square, every field 52px tall (one-line textareas start at 52px and grow).
- **Focus:** a close black outline (2px, 1px offset) with an ink border, replacing the brand's blue ring on fields.
- **Labels:** 14px/700 above the field; help text 14px ink-2.
- **Error:** a 1.5px ink inset and a 14px message that begins "Error:" in bold. No red.

### Navigation
A top menu in the header sheet (centred from the xl breakpoint), the current page underlined; under lg it folds into a side menu. The logo is 56px; the account button (name and role, Lucide chevron) opens Change password and Sign out.

### Job board
Seven stage columns (Prepress to Shipped) headed by 14px/700 titles with a count in ink-2 and an ink rule below. Jobs are unboxed entries separated by soft lines: job no. as a bold link, customer 14px/600, description and quantity in 14px, the due date in ink-2 or, when late, "Late, due …" in late red. A dragged job lifts with a shadow at 60% opacity; the column under it tints blue.

## Do's and Don'ts

### Do:
- **Do** keep one filled orange button per screen, for the main action; in the order panel, only for the unambiguous next step.
- **Do** use blue only on things that respond to pointer or keyboard: link and row hover, focus, the current page, the selected date.
- **Do** show status as the 10px square plus the word: quote empty grey, open amber, shipped green, invoiced black.
- **Do** make an amount still owed bold, a zero balance ink-3, and a credit "$X credit".
- **Do** use ink, ink-2 and ink-3 for the three text steps: everything, secondary, nothing to see.
- **Do** put lines only below what they separate: ink under section titles and column titles, soft between rows.
- **Do** keep figures, identifiers and money tabular.
- **Do** say errors in words, in ink, starting "Error:".
- **Do** change the brand by re-copying `web/src/theme/unicorn-graphics/`; tune the app in `theme.ts` and `uims.css`.

### Don't:
- **Don't** use orange as text, or put two orange buttons on one screen.
- **Don't** use blue for status, tags or decoration.
- **Don't** use red for anything but late work, and never without the word "Late".
- **Don't** use weight and colour together to make one thing louder; pick one.
- **Don't** set any text below 13px.
- **Don't** put a label or kicker above a heading.
- **Don't** show a credit as a minus sign or a colour.
- **Don't** let status depend on colour alone.
- **Don't** box rows or board jobs, or put shadows on anything that does not float.
- **Don't** round corners.
