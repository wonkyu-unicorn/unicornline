// The app's motion timings (DESIGN.md, Motion). Every animation uses these names, never its
// own numbers, so things that are alike move alike. Values are seconds, as Motion expects.

/** Durations. */
export const duration = {
  /** Controls reacting to the hand: a field's dropdown opening and closing. */
  snap: 0.05,
  /** Fades that clear the way: an overlay leaving, content appearing once it has loaded. */
  fast: 0.08,
  /** Things leaving: a panel sliding out. Always quicker than they came in. */
  exit: 0.15,
  /** Things arriving: a panel sliding in (as the spring's settle time). */
  enter: 0.3,
  /** New content replacing old in place: a list's new results, a count's new number. */
  refresh: 0.15,
  /** Paper UI: a whole element peeling off by its corner when nothing slows it down (the work
   *  finished at once). Slower work peels at its own pace instead. */
  peel: 0.6,
  /** Paper and Ink UI: ink stamped straight down into a checkbox or radio (drop, impact,
   *  settle); in Ink also a chosen chip's tick and a field's state marker. */
  stamp: 0.21,
  /** Paper and Ink UI: that ink lifting back off the sheet when unchecked. Quicker than it came
   *  down. */
  unstamp: 0.15,
  /** Paper UI: a slip carried across its tray (a switch's thumb, a segmented control's chosen
   *  option) — how long until it looks arrived. Its float past and back runs a little longer. */
  drift: 0.55,
  /** Paper UI: one round of the loader, its three dots stamped down and lifted off in turn. */
  loader: 1.2,
  /** Ink UI: one round of the loader: its three dots printed in turn, then cleared. */
  round: 0.9,
  /** Ink UI: something fed out from an edge, the way a sheet comes out of a printer: a
   *  dropdown out of its field or button, a notice or an error message onto the page. It leaves
   *  the same way, back into the edge, at the exit speed. */
  feed: 0.2,
} as const;

/** Waits: how long the app holds back before acting on what was typed or picked. */
export const delay = {
  /** A list's search runs once typing pauses this long. */
  search: 0.3,
  /** A search box's suggestions, and a field that looks things up as you type (a customer):
   *  quicker than a list's search, so they lead it. */
  suggest: 0.15,
  /** A date range filter applies one picked date on its own (the end date may never come). */
  firstDate: 0.2,
} as const;

/** Seconds as milliseconds, for APIs that take ms (Mantine, debounce hooks, timers). */
export const ms = (seconds: number) => Math.round(seconds * 1000);

/** Curves. */
export const ease = {
  /** Arriving: starts quick, settles gently. */
  out: [0.16, 1, 0.3, 1],
  /** Leaving: starts gently, gets out of the way. */
  in: [0.4, 0, 1, 1],
  /** Ink lifting off the sheet (a box unticked): fades late, then all at once. */
  lift: [0.6, 0, 1, 1],
  /** Ink coming down onto the sheet (the first frame of a stamp): falls faster as it lands. */
  fall: [0.55, 0, 1, 0.45],
} as const;

/** Arrivals that travel (a panel sliding in): a spring with no bounce. */
export const enterSpring = { type: 'spring', duration: duration.enter, bounce: 0 } as const;

/** Paper UI: a slip carried by air, like a sheet in a breeze. A gust takes it quickly, it
 *  floats a little past where it is going and drifts back to rest. The bounce is that float;
 *  `visualDuration` keeps it from feeling slow, as the float happens after it has arrived. */
export const driftSpring = {
  type: 'spring',
  visualDuration: duration.drift,
  bounce: 0.15,
} as const;

/** Ready-made transitions for Motion's `transition` prop. */
export const transitions = {
  enter: enterSpring,
  exit: { duration: duration.exit, ease: ease.in },
  /** A fade that should be done before the eye looks for it (overlay out, content in). */
  fade: { duration: duration.fast, ease: ease.out },
  /** New content fading in where old content was (new results, a new count). */
  refresh: { duration: duration.refresh, ease: ease.out },
  /** With "reduce motion" on: nothing travels, things fade at the exit speed. */
  reducedEnter: { duration: duration.exit, ease: ease.out },
  reducedExit: { duration: duration.fast, ease: ease.in },
} as const;

/** A curve written for CSS (Mantine's timingFunction, stylesheets). */
export const cssEase = (curve: readonly number[]) => `cubic-bezier(${curve.join(', ')})`;
