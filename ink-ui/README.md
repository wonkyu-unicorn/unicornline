# Ink UI: portable design system

Ink UI is the look of the UIMS web app: flat ink on white paper, square corners, hairline frames with registration marks, one solid black main action and cyan for anything you can touch. This folder is a self-contained copy you can drop into **any** web project, and it doubles as a **Claude skill** (`SKILL.md`) so Claude in that project builds in this style.

It has two layers on the same tokens, fonts and timings:

- **Plain layer**, for any project (plain HTML, server templates, Vue, Svelte, React without Mantine): one stylesheet, `src/css/plain.css`, and `ink-*` classes on ordinary elements. No JavaScript dependency. `reference.html` shows every part with its markup.
- **Mantine layer**, for React + Mantine 9 apps: Mantine's own components restyled, plus a Mantine theme. This is what the UIMS app itself runs.

Exported 2026-12-04 from `uims-web` (`web/src/theme/`, `web/src/features/ink/`, `DESIGN.md`), then brought up to the Ink UI design system of 2026-12-16 (the shared design-system artifact, synced from `uims-web@43daa76`): the process palette as the house palette, the spot as solid black, 44px buttons and fields, the cyan hover frame, magenta Cancel, white page with black-framed sheets. The tokens, base rules, motion and the plain layer (`ink-components.css`) follow that version. The Mantine-layer component rules in `ink.css` and the showcase were only partly updated (the main button, tokens, sheet and header); re-export from `uims-web` to bring them fully in step. The originals there stay the source of truth.

```
ink-ui/
  SKILL.md              Claude's guide: principles, tokens, house rules, do / don't
  README.md             this file: how to hook it up
  reference.html        the plain layer: every part, live, with its markup (open in a browser)
  references/           components.md (what to use when), plain-html.md (plain markup), tokens.md,
                        uims-DESIGN.md (background)
  src/
    index.ts            exports theme, cssVariablesResolver, motion, and the small components
    theme.ts            the Mantine theme: brand + working tuning + inkTheme
    inkTheme.ts         Ink's Mantine props (joined dropdowns, transitions)
    motion.ts           every timing, by name
    InkLoader.tsx  ErrorAlert.tsx  ConfirmModal.tsx  StatusBadge.tsx
    brand/              Unicorn Graphics Mantine theme + print loader (unchanged copies)
    css/                plain.css (plain layer entry) and index.css (Mantine entry) import the rest
                        in order: ink.css, ink-components.css (plain components), standalone.css,
                        unicorn-graphics.css, uims-patterns.css, paper-tokens.css, motion-vars.css,
                        fonts.css
    fonts/              Archivo variable fonts (SIL OFL, see OFL.txt)
    showcase/           the /ink reference screen: every component in every state
```

## Hooking it up in a project without Mantine

**1. Copy the folder** into the project, e.g. `<project>/design-system/ink-ui/` (or wherever its static files or styles live).

**2. Load the stylesheet** once, in the page's `<head>` or the app's style entry:

```html
<link rel="stylesheet" href="/design-system/ink-ui/src/css/plain.css" />
```

(With a bundler: `import './design-system/ink-ui/src/css/plain.css';`. Fonts load relative to that file, so keep `src/css/` and `src/fonts/` together.)

**3. Switch it on:** `<body class="ink-ui" data-ink-palette="process">`.

**4. Build with the classes** from `reference.html` / `references/plain-html.md`. Add the few behaviours HTML lacks (open a joined list, close a menu on an outside click, `dialog.showModal()`, tabs, messages): `reference.html`'s script has each, and in a framework you'd use its own state instead.

**5. Make Claude use it:** see step 5 below (the skill works for both layers; `SKILL.md` tells Claude to pick the plain layer when the project has no Mantine).

## Hooking it up in a React + Mantine project

**1. Copy the folder** into the other project, e.g. `<project>/design-system/ink-ui/` (anywhere inside its source tree works; the paths below assume that one and a Vite app in `<project>/`).

**2. Install the dependencies** (Mantine 9 and the icons Ink uses):

```powershell
npm install @mantine/core@9 @mantine/hooks@9 @mantine/dates@9 @mantine/notifications@9 lucide-react motion
```

(`@mantine/dates` and `@mantine/notifications` only if you use date fields or messages; `motion` only for `motion.ts`'s springs in your own animations; `dayjs` comes with `@mantine/dates`.)

**3. Wire it into the app's entry** (e.g. `src/main.tsx`):

```tsx
import '@mantine/core/styles.layer.css';
import '@mantine/dates/styles.layer.css';
import '@mantine/notifications/styles.layer.css';
import '../design-system/ink-ui/src/css/index.css';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { theme, cssVariablesResolver } from '../design-system/ink-ui/src';

createRoot(document.getElementById('root')!).render(
  <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="light">
    <Notifications />
    <App />
  </MantineProvider>,
);
```

Use the `styles.layer.css` builds (not `styles.css`), and load `index.css` after them.

**4. Switch it on in `index.html`:**

```html
<body class="ink-ui" data-ink-palette="process">
```

The class goes on `<body>` so menus, dialogs and messages that Mantine renders in portals are styled too. `data-ink-palette="process"` is the house palette (`"paper"` prints the same jobs in Paper UI's colours).

**5. Make Claude use it.** Either:

- **As a project skill (recommended):** copy or move the folder to `<project>/.claude/skills/ink-ui/` (the `SKILL.md` must be at the top of the skill folder). Claude then loads it whenever it works on UI. If you keep the code under `design-system/ink-ui/` instead, copy just `SKILL.md` and `references/` into `.claude/skills/ink-ui/` and change the paths in `SKILL.md` from `src/...` to `design-system/ink-ui/src/...`.
- **Or from `CLAUDE.md`:** add a line such as: `UI follows Ink UI: read design-system/ink-ui/SKILL.md before building or changing any screen.`

**6. Optional: the reference screen.** Route `src/showcase/InkPage.tsx` (e.g. at `/ink`) to see every component in every state. It uses `react-router`'s `Link` once (a link back to `/orders`, the UIMS home); remove that link or swap it for your router's. Its chapters are the best examples to copy from.

**7. Check it:** open `reference.html` (plain layer) in a browser, or the app; the page should be a white sheet in a black frame on white, buttons solid black with square corners and a cyan frame under the pointer, and a focused field should show a cyan frame with four corner squares.

## Notes

- **TypeScript paths:** the files import each other relatively (`./motion`, `./brand/theme`), so no alias is needed. If the other project's `tsconfig` uses `verbatimModuleSyntax` or `noUncheckedIndexedAccess`, the files already compile under those (they come from a strict project).
- **Formatting:** house style is single quotes, 120 columns, trailing commas. Don't run a formatter over these files if the other project's style differs, or a later re-export will be hard to compare.
- **Not included:** the UIMS app's own screens and layouts (order form, job board, app shell). `ink.css` still has a section styling that app's shell classes (`.uims-header`, `.uims-list-toolbar`, ...); it matches nothing elsewhere and is a usable pattern if you adopt those class names. Paper UI (the earlier system) is left out except for the tokens Ink borrows.
- **The plain layer restates the Mantine layer's look** in its own rules (`ink-components.css`), so a later change to `ink.css` has to be repeated there by hand; each of its sections names the `ink.css` section it follows. It has no calendar picker or typed multi-select: use `<input type="date" class="ink-input">`, or style a library with the tokens.
- **Don't load `plain.css` in a Mantine app:** its rules for bare `code`, `pre` and `kbd` would fight Mantine's components. Use `index.css` there.
- **Updating:** re-copy `web/src/theme/ink.css`, `inkTheme.ts`, `motion.ts` and `web/src/features/ink/` from `uims-web`, bring any look changes into `ink-components.css`, then compare `theme.ts` with that repo's `web/src/theme/theme.ts` (this one leaves out the Paper parts) and update `motion-vars.css` if a timing changed.
