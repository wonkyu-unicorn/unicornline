# Ink UI tokens

All tokens are CSS custom properties defined in `src/css/ink.css` ("Tokens", and the paper palette block right after it). Use them by name; never copy a hex into a component. Values are given for the **paper palette** (`<body data-ink-palette="paper">`, the house default) and for **process** (no attribute: CMYK, the showcase's alternative).

## Inks

| Token | Paper | Process | Job |
|---|---|---|---|
| `--ink-k` | `#0b0b0b` | `#1b1a19` | Black: text, frames, chosen things |
| `--ink-c` | `var(--mantine-color-blue-6)` `#0033ff` | `#00aeef` | Touch: focus, hover, on |
| `--ink-c-ui` | `#0033ff` | `#0090c8` | Touch as a line that must be seen (field frame, focus ring) |
| `--ink-c-text` | `var(--mantine-color-blue-7)` `#0029cc` | `#006a92` | Touch as text (subtle button hover) |
| `--ink-c-15` | `var(--mantine-color-blue-0)` `#eef2ff` | 15% cyan | A range of dates |
| `--ink-m` | `var(--uims-late)` `#c4141c` | `#ec008c` | Problems, late |
| `--ink-m-text` | `var(--paper-danger-700)` `#9b2c24` | `#b00068` | Error text |
| `--ink-m-10` | `var(--paper-danger-100)` `#fbe4e2` | 10% magenta | Error tint |
| `--ink-y` | `#fff200` | `#fff200` | Highlighter, warning, open |
| `--ink-spot` | `var(--ink-k)` | same | The one main action, solid black with a paper label |
| `--ink-ok` | `var(--uims-status-shipped)` `#13805a` | `#00873e` | Done, valid |
| `--ink-ok-text` | `var(--paper-success-700)` `#1f6a3c` | `#006b31` | Valid text |
| `--ink-paper` | `#ffffff` | `#ffffff` | The surface |
| `--ink-board` | `var(--paper-desk)` `#e6e5e1` | `#e2e2df` | The desk behind the sheets |
| `--ink-cm` / `--ink-my` / `--ink-cy` | lavender / rose / mint 400 | `#2e3192` / `#ed1c24` / `#00a651` | Overprints: extra series colours (charts, a split progress bar) |
| `--ink-status-open` | `var(--ink-y)` | `var(--ink-y)` | Open status |
| `--ink-status-shipped` | `#13805a` | `var(--ink-c)` | Shipped status |

## Text steps

| Token | Paper | Process | Use |
|---|---|---|---|
| `--ink-text` | `= --ink-k` | `= --ink-k` | Everything |
| `--ink-text-2` | `#4a4f55` (7.6–8.3:1) | `#55534f` | Secondary: labels beside values, counts, notes, column titles |
| `--ink-text-3` | `#6b7178` (4.8:1) | `#75736e` | Nothing to see: $0.00, a dash, placeholders, disabled |

Mantine's `--mantine-color-text`, `-dimmed`, `-placeholder` point at these under `body.ink-ui`, so `c="dimmed"` gives `--ink-text-2`.

## Tints and shades (computed with `color-mix`)

- Black tints: `--ink-k-5` (disabled fill), `--ink-k-10` (light button, skeleton), `--ink-k-16` (soft rules), `--ink-k-30` (disabled frame).
- For each of `c`, `m`, `spot`, `ok`, `status-open`, `status-shipped`: `-100` (20% on paper), `-200` (40%), `-300` (60%) to print on, and `-900` (25% ink + 75% black) to print with. Any `-900` on its own `-100…-300` is 5.6:1 or better. `--ink-k-100/200/300/900` map onto the black tints.
- Yellow scale: `--ink-y-50 … -400` tints, `-500` the ink, `-600 … -900` shades. Lightest line `-700` (3.8:1), lightest text `-800` (5.4:1), small text `-900`. `--ink-y-text` = `-800`. Selection and a selected row use `-400` (`--ink-y-80`).

## Tone classes

`.ink-tone-k | -c | -m | -y | -ok` set `--ink-tone` (the ink), `--ink-tone-tint` (100), `--ink-tone-wash` (200) and `--ink-tone-text` (900). Ink's component rules read these; put the class on the component.

## Lines, shadows, focus, type

| Token | Value | Use |
|---|---|---|
| `--ink-hair` | `1px` | Every frame and rule |
| `--ink-rule` | `1px solid var(--ink-k)` | Frames of things you use; rule under section titles and column titles |
| `--ink-rule-soft` | `1px solid var(--ink-k-16)` | Container frames; between rows |
| `--ink-float-shadow` | `4px 4px 0 var(--ink-k)` | Things that float: menus, dialogs, panels |
| `--ink-drop-shadow` | `0 8px 0 -4px var(--ink-k)` | A joined dropdown: along its bottom only |
| `--ink-focus` | `2px solid var(--ink-c-ui)` | Focus ring (2px offset; 3px on buttons). Fields use corner squares instead |
| `--ink-mono` | `ui-monospace, 'Cascadia Mono', Consolas, 'SF Mono', Menlo, monospace` | Codes, tooltips, machine-printed things |
| `--ink-guide-*` | magenta / violet / red | Layout guides on the showcase only |

## Borrowed tokens

- `--paper-*` (from `paper-tokens.css`): `--paper-desk`, the rose / butter / mint / lavender stocks (`--paper-danger-*`, `-warning-*`, `-success-*`, `-info-*`), and the button face: `--paper-shine`, `--paper-sheen`, `--paper-slip-shadow` (raised), `--paper-press-shadow` (pressed), and their `-off` versions.
- `--uims-*` (from `uims-patterns.css`): `--uims-ink`, `-ink-2`, `-ink-3`, `--uims-rule`, `--uims-rule-soft`, `--uims-status-quote | open | shipped | invoiced`, `--uims-late`.

## Motion variables

Set by `theme.ts`'s `cssVariablesResolver` (and `motion-vars.css`) from `src/motion.ts`:
`--paper-snap` 0.05s, `--ink-fast` 0.08s, `--ink-exit` 0.15s, `--ink-refresh` / `--paper-move` 0.15s, `--paper-unstamp` 0.15s, `--ink-feed` 0.2s, `--paper-stamp` 0.21s, `--ink-enter` 0.3s, `--ink-round` 0.9s, `--ink-ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`, `--ink-ease-in` `cubic-bezier(0.4, 0, 1, 1)`.

## Mantine theme values (src/brand/theme.ts + src/theme.ts)

- Colours: `blue` (brand `#0033ff` at 6, `#eef2ff` at 0), `orange` (`#ff6616` at 6), `gray` (ink neutrals). `primaryColor: 'blue'`, `black: '#0b0b0b'`, `white: '#ffffff'`.
- Radius: all `0`. Font: `Archivo, system-ui, sans-serif`; headings 650, h1 800 condensed.
- Font sizes: xs 13, sm 14, md 16, lg 18, xl 21px. Spacing: xxs 4, xs 8, sm 12, md 16, lg 24, xl 32, xxl 48, 3xl 64, 4xl 96, 5xl 128px.
- Breakpoints: xs 36em, sm 40em, md 48em, lg 64em, xl 80em. Container 1440px.
