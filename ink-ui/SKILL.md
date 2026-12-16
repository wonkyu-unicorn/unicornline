---
name: ink-ui
description: Ink UI, a print-inspired design system for any web project, with or without React or Mantine: plain HTML/CSS classes (ink-button, ink-field, ink-table...) plus a Mantine 9 theme for React apps (flat ink on white paper, square corners, hairline frames with registration marks, one solid black main action, cyan for touch). Use whenever building, restyling or reviewing any screen, component, form, dialog, table or page in this project, or when asked for "Ink UI", "the house style" or "the design system". Covers setup, tokens, the process and paper palettes, component rules, motion timings and do/don'ts.
---

# Ink UI

Ink UI draws an interface the way a print job is prepared and printed: white paper sheets on a warm grey board, flat process inks, 1px hairline frames, square corners, and the marks a layout program puts on a page. It is a working-tool style (dense, fixed sizes, 16px body), not a marketing look.

## Pick the layer for the project

Ink UI comes in two layers that share the same tokens, palette, fonts and timings. Look at the project first:

| The project uses | Use | Entry | Examples to copy |
|---|---|---|---|
| React + **Mantine 9** | Mantine components, restyled by `ink.css` and the theme | `src/css/index.css` + `src/theme.ts` | `src/showcase/chapters/*.tsx`, `references/components.md` |
| **Anything else**: plain HTML, server templates, Vue, Svelte, Astro, React without Mantine, a single-file mock | Plain elements with `ink-*` classes | `src/css/plain.css` | `reference.html`, `references/plain-html.md` |

In the Mantine layer you write ordinary Mantine components: `src/css/ink.css` restyles them through Mantine's static class names and data attributes, and `src/theme.ts` sets the props CSS can't (dropdown placement, transitions, default variants). In the plain layer `src/css/ink-components.css` styles native elements by class, and state comes from the HTML itself (`:checked`, `disabled`, `aria-invalid`, `aria-selected`, `aria-current`, `<dialog open>`). Don't mix them on one element, and don't load `plain.css` in a Mantine app (its element rules for `code`, `pre` and `kbd` would fight Mantine's).

Everything below (principles, palette, house rules, do / don't) applies to both layers.

## Files in this folder

| Path | What |
|---|---|
| `src/css/index.css` | Mantine layer: every stylesheet in load order. Import it once, after Mantine's `styles.layer.css` |
| `src/css/plain.css` | Plain layer: every stylesheet in load order, for projects without Mantine |
| `src/css/ink-components.css` | The plain layer's components (`ink-button`, `ink-field`, `ink-check`, `ink-menu`, `ink-dialog`, `ink-table`...) |
| `src/css/standalone.css` | Mantine's variables and the brand type, for the plain layer |
| `reference.html` | Every plain component with its markup and the little script a page needs. Open it in a browser |
| `src/css/ink.css` | Ink UI itself: tokens (`--ink-*`), the paper palette, every component. Source of truth for the look |
| `src/css/unicorn-graphics.css`, `fonts.css`, `src/fonts/` | The brand underneath: Archivo, square corners, type |
| `src/css/uims-patterns.css` | Working-screen patterns: status marks, money, lines below what they separate |
| `src/css/paper-tokens.css` | Paper UI tokens Ink borrows (button shine and shadows, rose / mint stocks) |
| `src/css/motion-vars.css` | Timings as CSS variables, for pages without the Mantine resolver |
| `src/theme.ts` | The Mantine theme (`theme`, `cssVariablesResolver`): brand + working tuning + `inkTheme` |
| `src/inkTheme.ts` | Ink's Mantine props: joined dropdowns, feed / fade transitions, default variants |
| `src/motion.ts` | Every duration, delay and curve, by name. Source of truth for motion |
| `src/InkLoader.tsx`, `ErrorAlert.tsx`, `ConfirmModal.tsx`, `StatusBadge.tsx` | Small house components |
| `src/showcase/` | The reference screen: every component in every state (`InkPage.tsx`, `chapters/*.tsx`) |
| `references/components.md` | What to use when, component by component (Mantine names) |
| `references/plain-html.md` | The same components as plain HTML: class, markup, states |
| `references/tokens.md` | Every token with its value in both palettes |
| `references/uims-DESIGN.md` | Background: the design doc of the app Ink was made for |

Before building a screen read `references/components.md` (when to use what), then either the matching `src/showcase/chapters/*.tsx` (Mantine) or `references/plain-html.md` and `reference.html` (plain).

## Setup: Mantine layer (once per app)

```tsx
import '@mantine/core/styles.layer.css';
import '@mantine/dates/styles.layer.css'; // if used
import '@mantine/notifications/styles.layer.css'; // if used
import './design-system/ink-ui/src/css/index.css';
import { theme, cssVariablesResolver } from './design-system/ink-ui/src';

<MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="light">
```

and in `index.html`: `<body class="ink-ui" data-ink-palette="process">`. The class must be on `<body>` (not a wrapper) so portals (menus, dialogs, notifications) are styled too. Light only; there is no dark mode.

Dependencies: `@mantine/core` 9, `@mantine/hooks`, `lucide-react` (the close icon), `motion` (for `motion.ts` springs; optional), React 19. `@mantine/dates` and `@mantine/notifications` if you use them. Styles use `color-mix()` and `:has()` (current browsers).

## Setup: plain layer (no Mantine, no React needed)

```html
<link rel="stylesheet" href="design-system/ink-ui/src/css/plain.css" />
<body class="ink-ui" data-ink-palette="process">
```

(or `import '.../ink-ui/src/css/plain.css'` from a bundler entry). No JavaScript dependency. The page adds only behaviour HTML lacks: opening a joined list, closing a menu on outside click, `dialog.showModal()`, switching tabs, showing a message. `reference.html`'s script has each in a few lines; in a framework, do the same with its own state. For icons use any line icon set at stroke 1.75 (Lucide matches the Mantine layer).

## Principles

1. **Ink on paper.** Most of every screen is black on white. Colour is spent only where it means something, and each ink has one job.
2. **Frames, not shadows.** Things you use are drawn with a 1px black hairline. Containers get a soft hairline with a plus mark at each corner. Only floating things have a shadow, and it is a hard printed 4px offset, never a blur.
3. **Square.** Every corner is 0px. No rounding, anywhere.
4. **Words carry meaning.** Status, errors and warnings are always said in words; colour helps scanning but never stands alone.
5. **Quiet motion.** Things feed out of an edge like paper from a printer, ink stamps down, and nothing flashes. Every timing has a name in `motion.ts`.
6. **Working density.** 16px body, fixed sizes that never rescale with the viewport, nothing below 13px.

## The process palette (the default)

`data-ink-palette="process"` is the house palette: CMYK process inks. Always use it unless told otherwise. `data-ink-palette="process"` prints the same jobs in Paper UI's colours (interactive blue `#0033ff`, late red `#c4141c` with rose stock, green `#13805a`); each token keeps its job in both.

| Ink | Token | Process value | Its one job |
|---|---|---|---|
| Black (K) | `--ink-k` | `#1b1a19` | Everything: text, frames, a ticked box, the chosen option, the current page, invoiced |
| Cyan (C) | `--ink-c`, `--ink-c-ui`, `--ink-c-text` | `#00aeef`, line `#0090c8`, text `#006a92` | **Touch**: focus, the hover frame, a focused field's frame and corners, a switch that is on, progress |
| Magenta (M) | `--ink-m`, `--ink-m-text` | `#ec008c`, text `#b00068` | **Problems**: errors, late work, a delete in a menu, Cancel |
| Yellow (Y) | `--ink-y`, `--ink-y-50…900` | `#fff200` process yellow | Highlighter: a warning, marked text, open status |
| Green (ok) | `--ink-ok`, `--ink-ok-text` | `#00873e`, text `#006b31` | Done / valid / shipped |
| Spot | `--ink-spot` | `= --ink-k`, solid black | **The one main action** on a screen, as a filled button with a paper label |
| Paper | `--ink-paper` | `#ffffff` | The page and every sheet |
| Board | `--ink-board` | `#e2e2df` | The grey pasteboard, only in a workspace (`.ink-workspace`: document pages, a PDF) |
| Text steps | `--ink-text`, `--ink-text-2`, `--ink-text-3` | `#1b1a19`, `#55534f`, `#75736e` | Everything / secondary (labels, counts, notes) / nothing to see ($0.00, a dash, placeholders) |

**Words on colour:** text on a coloured surface is always that colour's own `-900` shade on a `-100`–`-300` tint of it (5.6:1 or better). Pure cyan, magenta and yellow are never text. Use the tone classes rather than picking colours: `className="ink-tone-k | ink-tone-c | ink-tone-m | ink-tone-y | ink-tone-ok"` on Alert, Notification, Badge, ThemeIcon, Menu.Item. Yellow is never a line or text below `--ink-y-700` / `-800`.

Full token list: `references/tokens.md`.

## House rules (non-negotiable)

- **Hover is a cyan frame.** On everything you can press, tick or type in (buttons, fields, checkboxes, radios, switches, chips, segmented controls, page buttons) the 1px frame turns `--ink-c-ui` under the pointer. The fill and words never change. Links, rows, menu items and tabs turn their words cyan instead. A click or keyboard focus *presses* a button: its raised shadow and sheen give way to an inset shadow and it drops 1px (`transform: translateY(1px)`), at `--paper-move`.
- **Focus on fields: the blue focus border and four corner squares.** A focused field's 1px frame turns cyan (`--ink-c-ui`; `#0033ff` in the paper palette) and a solid 5×5px square appears centred on each of its four corners, in the same colour. In a state the frame and squares take the state's ink, with a 13px marker on the bottom-right corner: magenta `!` (Mantine `error` prop), yellow `?` (`ink-state-warning` on the root), green `✓` (`ink-state-valid`). The squares show only while focused or while the field's dropdown is open; the marker stays while the state does. Fields never get an outline ring.
- **Focus on everything else:** a 2px blue ring, 2px out (`--ink-focus`); buttons 3px out.
- **Timings from `motion.ts` only.** Never write a duration, delay or easing number in a component or stylesheet. Use `duration.*` / `delay.*` / `transitions.*` / `ms()` in TS, and `var(--ink-feed)`, `var(--ink-fast)`, `var(--paper-snap)` etc. in CSS. If no name fits, add one to `motion.ts` (and `motion-vars.css`) first.
- **The process palette** (`data-ink-palette="process"`) is the house palette.
- **One main action per screen**, in the spot colour (`<Button>` with the default colour, `variant="filled"`; plain `.ink-button`): solid black, paper label. A dialog is its own screen and gets its own.
- **Cancel is always magenta**: framed beside the action it backs out of, filled where cancelling is itself the main thing to do.
- **Screens are white sheets in a 1px black frame** on a white page, one centred column at most 1440px wide. The grey board shows only in a workspace (document pages, a PDF).
- **Square corners, 0px**, everywhere.

## Buttons

(Mantine props shown; in the plain layer the same choices are `data-variant="black | light | subtle"` and `data-size` on `.ink-button`.)

- Buttons are solid by default: `variant="filled"` (the spot, the main action), `color="black"`, `"light"`, `"default"` and `"outline"` all print solid black with a paper label and the paper sheen. A colour (`color` or a tone class) prints on that ink's tint instead: filled on the 300, light on the 100, worded in its 900.
- `variant="subtle"`: a bare label, no underline. Row-level and tertiary actions (Edit, Remove, Clear filters).
- **Cancel**: magenta, framed on paper beside the main action (`uims-cancel` with `variant="outline"`; plain `.ink-button.ink-cancel`), or filled on the magenta 300 tint where cancelling is the main thing (`data-variant="filled"`).
- Sizes: every button is 44px tall (`size` `xs`–`md`; `sm` sets smaller type), a page's submit 56px (`size="lg"`).
- Icon-only (`ActionIcon`) only where the icon is unmistakable, always with `aria-label` and a `Tooltip`. Icons are `lucide-react`, `strokeWidth={1.75}`.
- Order in a group: main action first, then the way out: `<Button>Save</Button><Button className="uims-cancel" variant="outline">Cancel</Button>`.
- Loading: `loading` prop; the three-dot ink loader prints over the label and the button keeps its fill.

## Fields

- Every field has a visible label above it (14px/700); help in `description`; a problem in `error`, worded "Error: …" or a plain sentence. Placeholders only show the shape of an answer.
- Every field is 44px tall (`size="md"`, the theme default). Money is `NumberInput` with `prefix="$"`, never a separate $ field; figures align right.
- Dropdowns (Select, MultiSelect, Autocomplete, date pickers, Menu) are **joined** to the field or button that opened them: offset -1px so they share one frame line, fed out of that edge, with a 4px black shadow along the bottom only. `inkTheme` sets this; don't override `offset` or `transitionProps`.
- Typed dates: MM/DD/YYYY.
- Disabled: flat 5% black, light frame, light text. Read-only: dashed black frame, no corners.

## Containers, floating things, layout

- `Card`, `Paper withBorder`, `Fieldset`, `EmptyState` and `.ink-frame` are **registered frames**: soft hairline (`--ink-rule-soft`) plus a black plus mark at each corner. No shadow; they don't float.
- Menus, popovers, dialogs and side panels **float**: black 1px frame and a flat black offset shadow (`--ink-float-shadow: 4px 4px 0`). Overlays are ink at 40%, no blur.
- A screen is a white sheet (`.ink-sheet`) on the grey board (`body` background). One centred column, max 1440px.
- **Lines only below what they separate:** a black rule under a section title and under a table's column titles; soft hairlines between rows; never a rule on top of a table or list.
- Spacing scale (Mantine): `xxs 4, xs 8, sm 12, md 16, lg 24, xl 32, xxl 48, 3xl 64`. Page blocks 32px apart (`xl`), a group's parts 24px (`lg`), controls 12px (`sm`). Page gutters 16px under `md`, 32px from `md`.
- Breakpoints (min-width): xs 576, sm 640, md 768, lg 1024, xl 1280px. Components inside panels respond to their own width with container queries.

## Type

One family, Archivo (variable), plus the system mono (`--ink-mono`) for anything a machine would print: codes, tooltips, IDs.

| Role | Spec | Mantine |
|---|---|---|
| Page title | 800, 44px, condensed (Archivo Condensed), line-height 1 | `<Title order={1}>` (one per page) |
| Panel / dialog title | 650, 24px | `Title order={2}`; Modal/Drawer titles |
| Section title | 650, 22px, black rule under it | `Title order={2} size="h3"` |
| Sub-section | 650, 18px | `Title order={3} size="h4"` |
| Body and data | 400, 16px, 1.5 | `Text` (default size `md`) |
| Identifier (order no.) | 700, 16px, tabular | `fw={700}` + `tabular-nums` |
| Label | 700, 14px | field labels |
| Note / help | 400, 14px, `--ink-text-2` | `Text size="sm" c="dimmed"` |
| Column title | 700, 13px, `--ink-text-2` | table `th` |

Weights: 400 reading, 600 nav / tabs / status words, 650 headings, 700 labels / identifiers / buttons / money still owed, 800 only the page title. Nothing below 13px. Figures that line up are tabular (`font-variant-numeric: tabular-nums`). No kicker or label above a heading.

## Status, errors, money

- **Status** is a filled badge with its word: `<StatusBadge status="open" />` (Badge `className="ink-status" data-status=…`). Quote: a bare paper frame. Open: yellow. Shipped: green. Invoiced: solid black. Late: magenta and always says "Late". The word carries the meaning. Plain: `<span class="ink-badge ink-status" data-status="open">Open</span>`.
- **Errors** on the page: `<ErrorAlert title="Couldn't save">…</ErrorAlert>` (a magenta-tint Alert titled "Error: …"). In a field: the `error` prop. Plain: `.ink-alert.ink-tone-m` with an `.ink-alert-title`, and `aria-invalid="true"` plus `.ink-error` on a field. Never colour alone.
- **Asking first:** anything that removes or can't be undone opens `ConfirmModal` (plain: a `dialog.ink-dialog`; never `window.confirm`), its button named for what it does ("Remove payment"), then a light Cancel.
- **Messages** (`notifications.show`) for something that happened out of view; `color` green / blue / yellow / red, or a tone class.
- **Money:** an amount still owed is bold; a zero balance is `--ink-text-3`; a credit is written "$X credit", never a minus sign or a colour.

## Motion (from `src/motion.ts`)

| Name | Value | Use |
|---|---|---|
| `snap` (`--paper-snap`) | 0.05s ease-out | Small state changes reacting to the hand (field corners appearing) |
| `fast` (`--ink-fast`) | 0.08s | Fades that clear the way: tooltips, overlay leaving, link colour |
| `exit` (`--ink-exit`) | 0.15s, `ease.in` | Anything leaving. Always quicker than its entrance |
| `refresh` (`--ink-refresh`, `--paper-move`) | 0.15s ease-out | New content replacing old in place; a button pressing down |
| `feed` (`--ink-feed`) | 0.2s ease-out | A dropdown, notice or message fed out of an edge (back in at `exit`) |
| `stamp` / `unstamp` | 0.21s / 0.15s | Ink stamped into a checkbox, radio or chip, and lifted off |
| `enter` (`--ink-enter`) | 0.3s, spring no bounce | Things that travel in: a dialog fed down, a side panel sliding in |
| `round` (`--ink-round`) | 0.9s | One round of the three-dot loader |
| `delay.search` / `suggest` / `firstDate` | 0.3s / 0.15s / 0.2s | Debounce a list search / suggestions / a lone picked date |

Curves: arrivals `ease.out` = `cubic-bezier(0.16, 1, 0.3, 1)`; exits `ease.in` = `cubic-bezier(0.4, 0, 1, 1)`. No bounce, no loops, no stagger, nothing flashes. When a list's results change, the old rows dim to half while loading, then new rows fade in at `refresh`. With reduced motion nothing travels: things fade or simply appear (`respectReducedMotion: true`; ink.css has its own `prefers-reduced-motion` block).

In TSX: `import { transitions, duration, ms } from '.../ink-ui/src/motion'` then `<motion.div transition={transitions.enter}>` or Mantine `transitionProps={{ duration: ms(duration.feed) }}`.

## Do

- In a Mantine app write plain Mantine and let the theme and `ink.css` style it; elsewhere use the `ink-*` classes. Reach for tone / state classes before `style` or custom CSS.
- Use `var(--ink-*)` tokens for any colour you must write; never a raw hex.
- Use one main (spot) button per screen; other buttons solid black too; magenta for Cancel; subtle for row actions.
- Use cyan only on things that respond to pointer or keyboard.
- Put words with every status, error and warning.
- Keep frames 1px, corners square, shadows only on floating things.
- Take every timing from `motion.ts`; add a named one there if nothing fits.
- Check how a component is used: `src/showcase/chapters/*.tsx` (Mantine) or `reference.html` (plain).

## Don't

- Don't change a button's fill or words on hover (its frame turns cyan, nothing else); don't add hover shadows or lifts.
- Don't round corners, add blur shadows, gradients (beyond the built-in sheen) or halftone / dot patterns for states.
- Don't put two main actions on one screen.
- Don't use cyan for status, tags or decoration; don't use red/magenta for anything but problems and late work.
- Don't set pure cyan, magenta or yellow as text; don't put words on a full-strength colour (except yellow, and paper on black).
- Don't put a focus ring on a field (it gets the cyan frame and corner squares), or remove focus styles.
- Don't override dropdown `offset` / `transitionProps`, or write durations in ms by hand.
- Don't put a rule on top of a table or list, box rows, or put a shadow on a card.
- Don't set text below 13px, or use weight and colour together to make one thing louder.
- Don't use `window.confirm`; use `ConfirmModal` or a `dialog.ink-dialog`.
- Don't hand-build a component the plain layer already has, or restyle an `ink-*` class per screen; add your own class after it if a screen truly needs more.
- Don't add dark mode styles; Ink is light only (`forceColorScheme="light"`).
- Don't edit the brand files (`src/brand/`, `src/css/unicorn-graphics.css`) per screen; tune in your own CSS loaded after `index.css`.

## Plain layer quick map

The full list, with markup, is `references/plain-html.md`; `reference.html` shows each one.

- Buttons: `<button class="ink-button">` (the spot, the main action), `data-variant="black | light | subtle"`, `.ink-cancel` for Cancel, `data-size="sm | lg"`, a tone class for a coloured one; `ink-icon-button` (with `aria-label` and `data-tooltip`), `ink-button-group`, `ink-toggle[aria-pressed]`, `ink-close`. Busy: `aria-busy="true"` with an `.ink-loader` inside.
- Fields: `.ink-field` > `.ink-label`, `.ink-description`, `.ink-input-wrap` > `input | select | textarea .ink-input`, then `.ink-error` (with `aria-invalid="true"` on the input) or `.ink-hint` (with `ink-state-warning | ink-state-valid` on `.ink-field`). Corner squares and markers come from `.ink-input-wrap`. A list joined to its field: `.ink-combobox` > `.ink-input-wrap` + `.ink-listbox` > `.ink-option`.
- Choices: `label.ink-check` > `input[type=checkbox | radio]` + `span.ink-check-box`; `label.ink-switch` > `input[role=switch]` + `span.ink-switch-track`; `label.ink-chip` > input + span; `.ink-segmented` of radio labels; `input[type=range].ink-slider` (keep `--fill` in step); `label.ink-choice-card`.
- Floating: `details.ink-menu` > `summary.ink-button` + `.ink-menu-dropdown` > `button.ink-menu-item`; `dialog.ink-dialog` and `dialog.ink-drawer` with `.ink-dialog-header`; `.ink-popover`; `[data-tooltip]`.
- Feedback: `.ink-alert.ink-tone-m` with `.ink-alert-title` ("Error: ..."); `.ink-notifications` > `.ink-notification.ink-tone-ok`; `.ink-loader`; `.ink-progress`; `.ink-skeleton`; `.ink-frame.ink-empty`; `.ink-loading-overlay`.
- Data: `.ink-badge` (`data-variant`, tones) and `.ink-badge.ink-status[data-status]`; `.ink-frame.ink-card`; `dl.ink-facts`; `details.ink-accordion`; `.ink-avatar`, `.ink-indicator`, `kbd`, `.ink-theme-icon`, `ol.ink-timeline`.
- Navigation: `.ink-link`, `.ink-topnav`, `.ink-breadcrumbs`, `.ink-tabs` (`role=tab`, `aria-selected`) + `.ink-tab-panel`, `.ink-navlink[aria-current=page]`, `.ink-pagination`, `ol.ink-steps` (`data-state="done | current"`).
- Type and layout: `.ink-h1` to `.ink-h4` (`.ink-section-title` adds the rule under), `.ink-text`, `.ink-text-2`, `.ink-text-3`, `.ink-num`, `.ink-mono`; `table.ink-table` (`.ink-rows-clickable`, `tr[aria-selected]`, `.ink-num` cells, `.ink-row-link`) in `.ink-table-scroll`; `.ink-container`, `.ink-sheet.ink-pad`, `.ink-stack`, `.ink-group` (`--ink-gap` inline). Status marks and money from `uims-patterns.css`: `.uims-status[data-status]`, `.uims-money-none`.
- Not in the plain layer: date pickers (use `<input type="date" class="ink-input">` or a library styled with the tokens), multi-select with typing, rich text. Build those from the tokens and the field rules above.
