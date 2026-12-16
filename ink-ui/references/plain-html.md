# Ink UI in plain HTML

The plain layer (`src/css/plain.css`, components in `src/css/ink-components.css`) gives every Ink UI part as ordinary HTML with `ink-*` classes, for any project: no React, no Mantine, no build step. `reference.html` shows each one live; copy markup from there. When to use which part is the same as in `components.md`.

Setup: link `src/css/plain.css` and put `class="ink-ui" data-ink-palette="process"` on `<body>`.

State comes from HTML wherever HTML has it, so markup stays accessible: `:checked`, `disabled`, `readonly`, `aria-invalid`, `aria-selected`, `aria-current`, `aria-pressed`, `aria-expanded`, `aria-busy`, `<details open>`, `<dialog open>`. Otherwise `data-*`.

## Classes shared with the Mantine layer

| Class | On | Does |
|---|---|---|
| `ink-tone-k` / `-c` / `-m` / `-y` / `-ok` | alert, notification, badge, button, theme icon, menu item | Prints it in that ink: words in its 900 shade on a 100–300 tint |
| `ink-state-warning` / `ink-state-valid` | `.ink-field` | Yellow `?` / green `✓` frame and marker; `.ink-hint` in the state's text ink |
| `ink-frame` | any block | Soft hairline with a plus mark at each corner (containers) |
| `ink-sheet` | a screen's main block | White sheet on the grey board (add `ink-pad` for 32px inside) |
| `ink-loader` | `span` with three `span.ink-loader-dot` | The three-dot loader; size with `--loader-size` |
| `ink-mono` | text | The mono face |

## Layout and type

| Part | Markup |
|---|---|
| Column | `<main class="ink-container">` (max 1440px, 16 / 32px gutters) |
| Sheet | `<div class="ink-sheet ink-pad">` |
| Stack / row | `<div class="ink-stack">` (24px) / `<div class="ink-group">` (12px, wraps); `style="--ink-gap: 32px"` to change one |
| Headings | `<h1 class="ink-h1">` page title (one per page), `ink-h2` panel, `ink-h3 ink-section-title` section (rule under), `ink-h4` |
| Text | `<p class="ink-text">`, `ink-text-sm` (14px), `ink-text-2` secondary, `ink-text-3` nothing to see, `ink-num` tabular figures |
| Status mark (square + word) | `<span class="uims-status" data-status="open">Open</span>` (from `uims-patterns.css`) |
| Money nothing owed | `<span class="uims-money-none">$0.00</span>`; owed is `<b>`; a credit is written "$X credit" |

## Buttons

```html
<button class="ink-button">Save order</button>                         <!-- the one main action -->
<button class="ink-button" data-variant="black">Edit</button>
<button class="ink-button" data-variant="light">Cancel</button>
<button class="ink-button" data-variant="subtle">Remove</button>
<button class="ink-button" data-size="sm">…</button>  <!-- 44px, smaller type; data-size="lg" 56px (a page's submit); default 44px -->
<button class="ink-button ink-cancel">Cancel</button>   <!-- framed magenta; data-variant="filled" where cancelling is the main thing -->
<button class="ink-button ink-tone-m" data-variant="light">Void invoice</button>
<button class="ink-button" aria-busy="true">Saving <span class="ink-loader" aria-hidden="true">…dots…</span></button>
<button class="ink-icon-button" data-variant="black" aria-label="Print" data-tooltip="Print"><svg>…</svg></button>
<span class="ink-button-group"><button class="ink-button" …>Day</button><button …>Week</button></span>
<button class="ink-toggle" aria-pressed="true">Show voided</button>
<button class="ink-close" aria-label="Close">×</button>
```

`<a class="ink-button">` works too. Disabled: `disabled` (or `aria-disabled="true"` on a link). Under the pointer the frame turns cyan and nothing else changes; pressed or keyboard-focused, it sinks 1px into the sheet.

## Fields

```html
<div class="ink-field">                         <!-- + ink-state-warning | ink-state-valid -->
  <label class="ink-label" for="po">PO number <span class="ink-required">*</span></label>
  <p class="ink-description" id="po-d">Six digits.</p>
  <div class="ink-input-wrap">
    <span class="ink-input-section" data-position="left">$</span>   <!-- optional, before or after -->
    <input class="ink-input" id="po" aria-describedby="po-d po-e" aria-invalid="true">
  </div>
  <p class="ink-error" id="po-e">Error: A PO number has 6 digits.</p>  <!-- or .ink-hint for warning / valid -->
</div>
```

- `.ink-input` goes on `input`, `select` (gets a chevron) and `textarea` (grows with `field-sizing`, else resizable). Money: `class="ink-input ink-num"` right-aligns figures.
- Focused: blue frame and four corner squares. `aria-invalid="true"`: magenta frame, `!` marker. Warning / valid: yellow `?` / green `✓`.
- `readonly`: dashed frame, no corners. `disabled`: flat 5% black.
- Group: `<fieldset class="ink-fieldset ink-frame"><legend>Ship to</legend>…</fieldset>`.
- Dates: `<input type="date" class="ink-input">` or a typed `MM/DD/YYYY` text field. There is no plain calendar picker.

### A list joined to its field

```html
<div class="ink-combobox">
  <div class="ink-input-wrap">
    <input class="ink-input" role="combobox" aria-expanded="true" aria-controls="cust-list" aria-autocomplete="list">
  </div>
  <div class="ink-listbox" id="cust-list" role="listbox">          <!-- hidden when closed -->
    <div class="ink-listbox-scroll">                                <!-- for long lists -->
      <div class="ink-option" role="option" aria-selected="true">Acme Printing</div>
      <div class="ink-option" role="option" data-active>Bayside Signs</div>  <!-- under the keyboard -->
      <div class="ink-option" role="option" aria-disabled="true">Delta Press</div>
    </div>
  </div>
</div>
```

The page opens and closes it (`hidden`, `aria-expanded`) and moves `data-active`; `reference.html` has the script. Group label: `.ink-option-group`; no results: `.ink-listbox-empty`. Chosen values as pills: `<span class="ink-pill">Banner <button class="ink-pill-remove" aria-label="Remove Banner">×</button></span>`.

## Choices

```html
<label class="ink-check"><input type="checkbox" checked><span class="ink-check-box" aria-hidden="true"></span> Tax exempt</label>
<label class="ink-check"><input type="radio" name="d"><span class="ink-check-box" aria-hidden="true"></span> Deliver</label>
<label class="ink-switch"><input type="checkbox" role="switch"><span class="ink-switch-track" aria-hidden="true"></span> Email invoices</label>
<label class="ink-chip"><input type="checkbox"><span>Late only</span></label>
<div class="ink-segmented" role="radiogroup" aria-label="View">
  <label><input type="radio" name="v" checked><span>List</span></label>
  <label><input type="radio" name="v"><span>Board</span></label>
</div>
<input class="ink-slider" type="range" value="40" style="--fill: 40%">   <!-- update --fill on input -->
<label class="ink-choice-card">
  <span class="ink-check"><input type="radio" name="p"><span class="ink-check-box" aria-hidden="true"></span></span>
  <span><b>Proof first</b><span class="ink-check-description">We send a proof and wait.</span></span>
</label>
```

Indeterminate checkbox: set `input.indeterminate = true` in script. A help line under a choice: `.ink-check-description`.

## Navigation

| Part | Markup |
|---|---|
| Link | `<a class="ink-link" href>` |
| Top menu | `<nav class="ink-topnav"><a aria-current="page">Orders</a><a>Customers</a></nav>` |
| Breadcrumbs | `<nav class="ink-breadcrumbs"><a class="ink-link">Customers</a><span>A-1042</span></nav>` |
| Side list | `<a class="ink-navlink" aria-current="page">Company</a>` |
| Tabs | `<div class="ink-tabs" role="tablist"><button role="tab" aria-selected="true" aria-controls="p1">Jobs</button>…</div><div class="ink-tab-panel" role="tabpanel" id="p1">…</div>`; `data-variant="pills"` on the list for solid chosen tabs |
| Pages | `<nav class="ink-pagination"><button disabled aria-label="Previous page">‹</button><button aria-current="page">2</button><span>…</span></nav>` plus "Showing 26–50 of 214" in words |
| Steps | `<ol class="ink-steps"><li data-state="done"><span class="ink-step-icon"></span><span class="ink-step-label">Details</span></li><li data-state="current">…</li><li>…</li></ol>` |

## Feedback

```html
<div class="ink-alert ink-tone-m" role="alert">
  <p class="ink-alert-title">Error: Couldn't save</p>
  <div class="ink-alert-message">The server didn't answer. Try again.</div>
</div>
<div class="ink-notifications" aria-live="polite">                 <!-- once per page, bottom right -->
  <div class="ink-notification ink-tone-ok" role="status">
    <p class="ink-notification-title">Saved</p>
    <p class="ink-notification-description">Order A-1042 is up to date.</p>
    <button class="ink-close" aria-label="Close message">×</button>
  </div>
</div>
<span class="ink-loader" style="--loader-size: 36px" role="status" aria-label="Loading">
  <span class="ink-loader-dot"></span><span class="ink-loader-dot"></span><span class="ink-loader-dot"></span>
</span>
<div class="ink-progress" role="progressbar" aria-valuenow="60"><div class="ink-progress-section" style="width: 60%"></div></div>
<span class="ink-skeleton" style="width: 70%"></span>
<div class="ink-frame ink-empty"><div class="ink-empty-body">
  <p class="ink-empty-title">No orders match</p><p class="ink-empty-description">Clear a filter.</p>
</div></div>
<div class="ink-loading-overlay"><span class="ink-loader">…</span></div>  <!-- in a position: relative part -->
```

Tones: `ink-tone-m` problem, `-y` warning, `-c` information, `-ok` done, `-k` news. The title always says it in words.

## Menus, dialogs, panels, tooltips

```html
<details class="ink-menu">                                         <!-- data-align="end" to hang from the right -->
  <summary class="ink-button" data-variant="black">Actions</summary>
  <div class="ink-menu-dropdown" role="menu">
    <div class="ink-menu-label">Order</div>
    <button class="ink-menu-item" role="menuitem">Duplicate <kbd>D</kbd></button>
    <hr class="ink-menu-divider">
    <button class="ink-menu-item ink-tone-m" role="menuitem">Delete</button>
  </div>
</details>

<dialog class="ink-dialog" aria-labelledby="dt">                    <!-- open with .showModal() -->
  <header class="ink-dialog-header">
    <h2 class="ink-dialog-title" id="dt">Remove payment?</h2>
    <button class="ink-close" aria-label="Close">×</button>
  </header>
  <p class="ink-text">What happens, in a sentence.</p>
  <div class="ink-dialog-actions">
    <button class="ink-button">Remove payment</button>
    <button class="ink-button" data-variant="light">Cancel</button>
  </div>
</dialog>

<dialog class="ink-drawer" aria-labelledby="pt">…same header, then content…</dialog>  <!-- side panel, 960px -->
<div class="ink-popover" popover id="tip">…</div>                   <!-- position it yourself -->
<button … data-tooltip="Ctrl+P">Print</button>                    <!-- CSS-only tooltip, above -->
```

A dialog asking before something that can't be undone names its button for what it does. Close a menu on pick and on an outside click (`reference.html`). Dialogs and panels close on Escape by themselves.

## Data display

| Part | Markup |
|---|---|
| Status | `<span class="ink-badge ink-status" data-status="quote | open | shipped | invoiced | late">Open</span>` |
| Badge | `<span class="ink-badge">Wholesale</span>`; `data-variant="filled | light | dot"`; a tone class for a coloured one |
| Card | `<article class="ink-frame ink-card">…<div class="ink-card-section">…</div></article>` |
| Facts | `<dl class="ink-facts"><div><dt>PO</dt><dd>447102</dd></div></dl>` |
| Sections that open | `<details class="ink-accordion"><summary>Notes</summary><div>…</div></details>` in a row |
| Avatar | `<span class="ink-avatar">WK</span>` (or an `img` inside) |
| Counter | `<span class="ink-indicator">3</span>` |
| Keycap | `<kbd>Ctrl</kbd>` |
| Icon in a frame | `<span class="ink-theme-icon ink-tone-y" data-variant="filled"><svg>…</svg></span>` |
| Timeline | `<ol class="ink-timeline"><li data-state="done"><p class="ink-timeline-title">Quoted</p>…</li></ol>` |

## Type and tables

```html
<div class="ink-table-scroll">
  <table class="ink-table ink-rows-clickable">
    <thead><tr><th>Order</th><th>Customer</th><th class="ink-num">Total</th></tr></thead>
    <tbody>
      <tr tabindex="0"><td><a class="ink-row-link" href="…">A-1042</a></td><td>Acme</td><td class="ink-num">$1,204.50</td></tr>
      <tr aria-selected="true">…</tr>
    </tbody>
    <caption>Showing 3 of 214</caption>
  </table>
</div>
```

Also: `<mark>` (yellow highlighter), `<code>` and `<pre>` inside `.ink-ui`, `<blockquote class="ink-blockquote">…<cite>…</cite></blockquote>`, `<ul class="ink-list">`, `<hr class="ink-divider">` (`data-variant="soft"`).

## Motion

The plain layer uses the same named timings as CSS variables (`--ink-feed`, `--ink-enter`, `--ink-exit`, `--ink-fast`, `--ink-refresh`, `--paper-snap`, `--paper-move`, `--paper-stamp`, `--paper-unstamp`) and keyframes `ink-feed-down`, `ink-feed-right`, `ink-fade-in`, `ink-stamp`, `ink-slide-in`. Use them for anything you add: `animation: ink-feed-down var(--ink-feed) var(--ink-ease-out)`. Leaving is not animated by CSS alone (elements just go); if you animate an exit, use `--ink-exit` with `--ink-ease-in`. Reduced motion is handled: things fade instead.

## Keeping it in step

`ink-components.css` restates `ink.css` (each section names the one it follows). If the Mantine layer's look changes, change the matching plain section too, then open `reference.html` to check.
