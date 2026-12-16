// Ink UI's changes to the Mantine theme, merged into the app's theme (theme.ts). Styles are in
// theme/ink.css; these are the props CSS can't set: where dropdowns sit, and how things Mantine
// mounts and unmounts come and go.
import { createElement } from 'react';
import { createTheme, type MantineTransition } from '@mantine/core';
import { X } from 'lucide-react';
import { cssEase, duration, ease, ms } from './motion';

/**
 * Feed: fed out from an edge like a sheet from a printer, and back in when it leaves. The
 * hidden state clips it to nothing at the edge it comes from; ink.css says which edge for each
 * component (--ink-feed-from, by the dropdown's data-position). The open state still reaches
 * 12px past the box, so frames' corner marks and the printed shadow show.
 */
const feed: MantineTransition = {
  in: { clipPath: 'inset(-12px)' },
  out: { clipPath: 'var(--ink-feed-from)' },
  transitionProperty: 'clip-path',
};

/** In at the feed speed with the arriving curve; out quicker, at the exit speed. */
const fedOut = {
  transition: feed,
  duration: ms(duration.feed),
  exitDuration: ms(duration.exit),
  timingFunction: cssEase(ease.out),
};

/** A fade that is done before the eye looks for it. */
const quickFade = {
  transition: 'fade' as const,
  duration: ms(duration.fast),
  exitDuration: ms(duration.fast),
  timingFunction: cssEase(ease.out),
};

export const inkTheme = createTheme({
  // Mantine drops its transitions to nothing when the system asks for reduced motion; ink.css
  // does the same for its own.
  respectReducedMotion: true,
  components: {
    // A dropdown opened from a field or a button is joined to it: it starts on the target's own
    // frame line (-1px), so the two share one rule and read as one frame, and it is fed out of
    // that line. Select, Autocomplete, the date pickers and Menu all open through Popover;
    // Combobox and the date fields carry their own placement, so they are set here too.
    Popover: { defaultProps: { offset: -1, transitionProps: fedOut } },
    Combobox: { defaultProps: { offset: -1, transitionProps: fedOut } },
    DatePickerInput: { defaultProps: { popoverProps: { offset: -1, transitionProps: fedOut } } },
    // A typed date field (DateInput) tells Mantine's popover not to mark the field as open
    // (withRoles: false), so ink.css couldn't see it: no open frame on the field, no state ink or
    // corners on its calendar. Turning the roles back on gives it aria-expanded like the others.
    DateInput: { defaultProps: { popoverProps: { offset: -1, transitionProps: fedOut, withRoles: true } } },
    // Filled is Mantine's default look, but Mantine only writes data-variant when a variant is
    // given, and ink.css styles each variant by it. Naming the default puts it on every button.
    Button: { defaultProps: { variant: 'filled' } },
    ActionIcon: { defaultProps: { variant: 'filled' } },
    ThemeIcon: { defaultProps: { variant: 'filled' } },
    // Every close and clear button (dialogs, panels, messages, fields) shows Lucide's X, like the
    // app's other icons; ink.css sizes it as Mantine sized its own.
    CloseButton: { defaultProps: { icon: createElement(X, { strokeWidth: 1.75, 'aria-hidden': true }) } },
    // Every message's close button says what it closes.
    Notification: { defaultProps: { closeButtonProps: { 'aria-label': 'Close message' } } },
    // A hover card is a preview, not part of the control: it floats clear of the link and fades.
    HoverCard: { defaultProps: { offset: 8, transitionProps: quickFade } },
    // A tooltip is a slug of type: there, then gone.
    Tooltip: { defaultProps: { transitionProps: quickFade } },
    // A dialog is a sheet fed down from its top edge, at the arriving speed; the dim fades with it.
    Modal: {
      defaultProps: {
        transitionProps: {
          transition: feed,
          duration: ms(duration.enter),
          exitDuration: ms(duration.exit),
          timingFunction: cssEase(ease.out),
        },
      },
    },
    // A drawer keeps Mantine's slide from its edge, at the app's panel speeds.
    Drawer: {
      defaultProps: {
        transitionProps: {
          duration: ms(duration.enter),
          exitDuration: ms(duration.exit),
          timingFunction: cssEase(ease.out),
        },
      },
    },
    // What a loading overlay covers clears quickly when the work is done.
    LoadingOverlay: { defaultProps: { transitionProps: quickFade } },
    // Things that open in place (a section, the rest of a note, a bar's new length) move at the
    // speed of new content replacing old.
    Accordion: { defaultProps: { transitionDuration: ms(duration.refresh) } },
    Spoiler: { defaultProps: { transitionDuration: ms(duration.refresh) } },
    Progress: { defaultProps: { transitionDuration: ms(duration.refresh) } },
    RingProgress: { defaultProps: { transitionDuration: ms(duration.refresh) } },
  },
});
