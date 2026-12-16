// Ink UI's whole Mantine theme, in one place: the Unicorn Graphics brand underneath (./brand/theme.ts:
// Archivo, square corners, the orange and the blue), the working-screen tuning on top of it (a fixed
// type scale, a real secondary ink, 12px table gutters), then Ink UI's own props (./inkTheme.ts:
// joined dropdowns and how things come and go). The styles are in ./css/ (import ./css/index.css
// once). Exported from the UIMS repo's web/src/theme/theme.ts, without the Paper UI parts.
//
// Use:
//   <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="light">
// with <body class="ink-ui" data-ink-palette="paper"> in index.html.
import { createTheme, Loader, mergeThemeOverrides, type CSSVariablesResolver } from '@mantine/core';
import { InkLoader } from './InkLoader';
import { inkTheme } from './inkTheme';
import { cssEase, duration, ease } from './motion';
import { theme as unicornGraphics, cssVariablesResolver as brandVariables } from './brand/theme';

const working = createTheme({
  // Common breakpoints (min-width): 576 / 640 / 768 / 1024 / 1280px. The column stops growing at
  // 1440px.
  breakpoints: { xs: '36em', sm: '40em', md: '48em', lg: '64em', xl: '80em' },
  // Working type scale. Page titles keep the condensed display face (h1); everything below it is
  // plain Archivo at fixed sizes, so screens never rescale.
  headings: {
    sizes: {
      h1: { fontSize: '44px', lineHeight: '1' }, // page title
      h2: { fontSize: '24px', lineHeight: '1.15', fontWeight: '650' }, // panel or dialog title
      h3: { fontSize: '22px', lineHeight: '1.2', fontWeight: '650' }, // section title
      h4: { fontSize: '18px', lineHeight: '1.25', fontWeight: '650' }, // sub-section
      h5: { fontSize: '18px', lineHeight: '1.25', fontWeight: '650' },
    },
  },
  // Nothing below 13px (the brand's caption size is 12px).
  fontSizes: { xs: '13px' },
  components: {
    Container: { defaultProps: { size: 1440 } },
    // Body text is 16px on a working screen (the brand website uses 18px).
    Text: { defaultProps: { size: 'md' } },
    // Tags are ink outlines: blue is kept for things you can act on.
    Badge: { defaultProps: { variant: 'outline', color: 'black' } },
    // 12px gutters instead of the brand's 24px, so data columns get the room.
    Table: { defaultProps: { horizontalSpacing: 'sm' } },
    Autocomplete: { defaultProps: { size: 'md' } },
    MultiSelect: { defaultProps: { size: 'md' } },
    TagsInput: { defaultProps: { size: 'md' } },
    PasswordInput: { defaultProps: { size: 'md' } },
    // Ink's loader (three dots) everywhere, buttons' loading state included.
    Loader: {
      defaultProps: {
        type: 'ink',
        loaders: { ...Loader.defaultLoaders, ink: InkLoader },
      },
    },
  },
});

export const theme = mergeThemeOverrides(unicornGraphics, working, inkTheme);

/** Ink's CSS transitions (css/ink.css) take their timings from ./motion.ts, as these variables. Ink's
 *  buttons and checks borrow Paper UI's names for four of them (--paper-*). css/motion-vars.css
 *  holds the same values for pages without this resolver. */
const MOTION = {
  '--paper-snap': `${duration.snap}s`,
  '--paper-move': `${duration.refresh}s`,
  '--paper-stamp': `${duration.stamp}s`,
  '--paper-unstamp': `${duration.unstamp}s`,
  '--ink-round': `${duration.round}s`,
  '--ink-feed': `${duration.feed}s`,
  '--ink-enter': `${duration.enter}s`,
  '--ink-exit': `${duration.exit}s`,
  '--ink-fast': `${duration.fast}s`,
  '--ink-refresh': `${duration.refresh}s`,
  '--ink-ease-out': cssEase(ease.out),
  '--ink-ease-in': cssEase(ease.in),
  '--ink-ease-lift': cssEase(ease.lift),
  '--ink-ease-fall': cssEase(ease.fall),
};

/** Brand colour variables plus Ink's timings, with "dimmed" (secondary text) one real step lighter than ink. */
export const cssVariablesResolver: CSSVariablesResolver = (t) => {
  const brand = brandVariables(t);
  return {
    ...brand,
    variables: { ...brand.variables, ...MOTION },
    light: {
      ...brand.light,
      // The brand's dimmed (#2b2f33) is too close to ink to read as secondary. 8.3:1 on white.
      '--mantine-color-dimmed': '#4a4f55',
    },
  };
};
