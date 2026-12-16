/**
 * Unicorn Graphics theme for Mantine 9.
 * Every value mirrors a token in the Unicorn Graphics design system (tokens.json).
 * Use with:  <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="light">
 * and import '@mantine/core/styles.layer.css' followed by './unicorn-graphics.css'.
 */
import {
  createTheme,
  defaultVariantColorsResolver,
  Loader,
  type CSSVariablesResolver,
  type MantineColorsTuple,
  type VariantColorsResolver,
} from '@mantine/core';
import { PrintLoader } from './print-loader';

/* color tokens */
export const ug = {
  paper: '#ffffff',
  ink: '#0b0b0b',
  inkMuted: '#2b2f33',
  inkSubtle: '#4a4f55',
  blue: '#0033ff',
  blueTint: '#eef2ff',
  blueSoft: '#cdd6ff',
  orange: '#ff6616',
  ruleSoft: 'rgba(0,0,0,0.2)',
  placeholder: '#6b7178',
} as const;

/* index 6 is the brand value; 0 is blue-tint and 2 is blue-soft */
const blue: MantineColorsTuple = ['#eef2ff', '#dde4ff', '#cdd6ff', '#a3b3ff', '#7089ff', '#3d5fff', '#0033ff', '#0029cc', '#001f99', '#001566'];
/* index 6 is the brand value; only ever a filled button */
const orange: MantineColorsTuple = ['#fff1e9', '#ffe0cf', '#ffc7a8', '#ffab7d', '#ff9058', '#ff7b36', '#ff6616', '#e0530a', '#b84206', '#8f3304'];
/* neutrals: 2 illus-grey, 5 placeholder, 6 ink-subtle, 7 ink-muted, 9 ink */
const gray: MantineColorsTuple = ['#f4f5f7', '#e9ebee', '#dde0e6', '#c8ccd3', '#a4a9b1', '#6b7178', '#4a4f55', '#2b2f33', '#1b1e21', '#0b0b0b'];

const sans = 'Archivo, system-ui, sans-serif';

/**
 * Buttons default to color "orange". Filled is the primary button: orange with an ink label,
 * turning ink with a paper label on hover. Orange is never text, so every other variant
 * of an orange button is drawn in ink and blue instead.
 */
const variantColorResolver: VariantColorsResolver = (input) => {
  const base = defaultVariantColorsResolver(input);
  if (input.color !== 'orange') return base;
  switch (input.variant) {
    case 'filled':
      return { background: ug.orange, hover: ug.ink, color: ug.ink, hoverColor: ug.paper, border: 'calc(0.09375rem * var(--mantine-scale)) solid transparent' };
    case 'subtle':
    case 'transparent':
      return { background: 'transparent', hover: input.variant === 'subtle' ? ug.blueTint : 'transparent', color: ug.ink, hoverColor: ug.blue, border: 'calc(0.09375rem * var(--mantine-scale)) solid transparent' };
    case 'light':
      return { background: ug.blueTint, hover: ug.blueSoft, color: ug.ink, border: 'calc(0.09375rem * var(--mantine-scale)) solid transparent' };
    case 'outline':
    case 'white':
      return { background: ug.paper, hover: ug.blueTint, color: ug.ink, border: `calc(0.09375rem * var(--mantine-scale)) solid ${ug.ink}` };
    default:
      return base;
  }
};

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    '--mantine-color-body': ug.paper,
    '--mantine-color-text': ug.ink,
    '--mantine-color-anchor': ug.ink,
    '--mantine-color-dimmed': ug.inkMuted,
    '--mantine-color-placeholder': ug.inkSubtle,
    '--mantine-color-error': ug.ink,
    '--mantine-color-default': ug.paper,
    '--mantine-color-default-color': ug.ink,
    '--mantine-color-default-border': ug.ink,
    '--mantine-color-default-hover': ug.blueTint,
  },
  dark: {},
});

export const theme = createTheme({
  white: ug.paper,
  black: ug.ink,
  colors: { blue, orange, gray },
  primaryColor: 'blue',
  primaryShade: 6,
  autoContrast: true,
  luminanceThreshold: 0.3,
  variantColorResolver,

  fontFamily: sans,
  fontSmoothing: true,
  headings: {
    fontFamily: sans,
    fontWeight: '650',
    textWrap: 'balance',
    sizes: {
      h1: { fontSize: 'clamp(50px, 8.2vw, 124px)', lineHeight: '0.9', fontWeight: '800' }, // display-md
      h2: { fontSize: 'clamp(34px, 4.6vw, 68px)', lineHeight: '1.04', fontWeight: '500' }, // heading-xl
      h3: { fontSize: 'clamp(24px, 2.2vw, 32px)', lineHeight: '1.1', fontWeight: '650' }, // heading-lg
      h4: { fontSize: '24px', lineHeight: '1.1', fontWeight: '650' }, // heading-md
      h5: { fontSize: '20px', lineHeight: '1.1', fontWeight: '650' }, // heading-sm
      h6: { fontSize: '14px', lineHeight: '1.3', fontWeight: '700' }, // label
    },
  },
  fontSizes: { xs: '12px', sm: '14px', md: '16px', lg: '18px', xl: '21px' }, // caption, label, body-sm, body, lead
  lineHeights: { xs: '1.3', sm: '1.3', md: '1.4', lg: '1.5', xl: '1.35' },
  fontWeights: { regular: '400', medium: '600', bold: '700' },

  // space-1 … space-32
  spacing: { xxs: '4px', xs: '8px', sm: '12px', md: '16px', lg: '24px', xl: '32px', xxl: '48px', '3xl': '64px', '4xl': '96px', '5xl': '128px' },
  radius: { xs: '0px', sm: '0px', md: '0px', lg: '0px', xl: '0px' },
  defaultRadius: 0,
  shadows: {
    xs: '0 1px 2px rgba(11,11,11,0.06), 0 2px 8px rgba(11,11,11,0.08)', // shadow-sm
    sm: '0 1px 2px rgba(11,11,11,0.06), 0 2px 8px rgba(11,11,11,0.08)', // shadow-sm
    md: '0 2px 4px rgba(11,11,11,0.06), 0 8px 24px rgba(11,11,11,0.12)', // shadow-md
    lg: '0 4px 8px rgba(11,11,11,0.06), 0 16px 48px rgba(11,11,11,0.16)', // shadow-lg
    xl: '0 8px 16px rgba(11,11,11,0.08), 0 32px 96px rgba(11,11,11,0.22)', // shadow-xl
  },
  // Mantine breakpoints are min-width. sm is bp-sm (640px), md is bp-md (900px), xl is size-container (1360px).
  breakpoints: { xs: '30em', sm: '40em', md: '56.25em', lg: '75em', xl: '85em' },

  cursorType: 'pointer',
  focusRing: 'auto',
  respectReducedMotion: true,

  components: {
    Container: { defaultProps: { size: 1360 } },
    Divider: { defaultProps: { color: ug.ruleSoft } },
    Text: { defaultProps: { size: 'lg' } },
    Anchor: { defaultProps: { underline: 'always', fw: 600 } },
    List: { defaultProps: { size: 'md', spacing: 'xxs', listStyleType: 'square' } },

    Button: { defaultProps: { color: 'orange', size: 'md', loaderProps: { size: 20 } } },
    CloseButton: { defaultProps: { size: 'xl' } },
    Burger: { defaultProps: { size: 'md', color: ug.ink } },

    TextInput: { defaultProps: { size: 'md' } },
    Textarea: { defaultProps: { size: 'md', autosize: true, minRows: 3 } },
    NumberInput: { defaultProps: { size: 'md' } },
    Select: { defaultProps: { size: 'md', checkIconPosition: 'right', comboboxProps: { shadow: 'md' } } },
    FileInput: { defaultProps: { size: 'md' } },
    InputBase: { defaultProps: { size: 'md' } },
    Checkbox: { defaultProps: { size: 'md' } },
    Radio: { defaultProps: { size: 'md' } },
    SegmentedControl: { defaultProps: { size: 'md', color: ug.ink, withItemsBorders: false } },
    Chip: { defaultProps: { size: 'md', variant: 'outline', radius: 0 } },
    Fieldset: { defaultProps: { variant: 'unstyled' } },

    Tabs: { defaultProps: { color: ug.ink } },
    Pagination: { defaultProps: { color: ug.ink, size: 'lg' } },
    NavLink: { defaultProps: { variant: 'light' } },
    Stepper: { defaultProps: { size: 'md', iconSize: 36, radius: 0 } },

    Alert: { defaultProps: { variant: 'light' } },
    Notification: { defaultProps: { withBorder: true } },
    // the loader is four lines that print row by row; see print-loader.tsx
    Loader: { defaultProps: { loaders: { ...Loader.defaultLoaders, print: PrintLoader }, type: 'print' } },
    Progress: { defaultProps: { size: 'sm' } },
    EmptyState: { defaultProps: { align: 'left' } },

    Modal: { defaultProps: { centered: true, shadow: 'xl', padding: 'lg', overlayProps: { color: ug.ink, backgroundOpacity: 0.4, blur: 0 } } },
    Drawer: { defaultProps: { shadow: 'lg', padding: 'lg', overlayProps: { color: ug.ink, backgroundOpacity: 0.4, blur: 0 } } },
    Menu: { defaultProps: { shadow: 'md', position: 'bottom-start' } },
    Popover: { defaultProps: { shadow: 'lg', withArrow: false } },
    Tooltip: { defaultProps: { color: ug.ink, withArrow: false } },

    Accordion: { defaultProps: { variant: 'default' } },
    Badge: { defaultProps: { variant: 'light', size: 'lg', radius: 0 } },
    Table: { defaultProps: { verticalSpacing: 'sm', horizontalSpacing: 'lg', borderColor: ug.ruleSoft, fz: 'md' } },
    DataList: { defaultProps: { withDivider: true, size: 'md' } },
  },
});
