import type { CSSProperties } from 'react';
import { List, SimpleGrid, Stack, Text } from '@mantine/core';
import { duration } from '../../motion';
import { Page, Spec } from '../parts';

export type Palette = 'paper' | 'process';

// Each ink keeps its job in both palettes; its name (and its contrast) depends on the palette.
const INKS = [
  {
    name: { paper: 'Ink', process: 'Black' },
    token: '--ink-k',
    kind: { paper: 'Ink', process: 'Process' },
    job: 'Everything: text, frames, a ticked box, the chosen option.',
  },
  {
    name: { paper: 'Interactive blue', process: 'Cyan' },
    token: '--ink-c',
    kind: { paper: 'C plate', process: 'Process' },
    job: 'Touch: focus, hover, a selected frame, a switch that is on.',
  },
  {
    name: { paper: 'Late red', process: 'Magenta' },
    token: '--ink-m',
    kind: { paper: 'M plate', process: 'Process' },
    job: 'Problems: errors, late work.',
  },
  {
    name: { paper: 'Yellow', process: 'Yellow' },
    token: '--ink-y',
    kind: { paper: 'Process', process: 'Process' },
    job: 'Highlighter: a selected row, marked text, a warning.',
  },
  {
    name: { paper: 'Action Orange', process: 'Action Orange' },
    token: '--ink-spot',
    kind: { paper: 'Spot', process: 'Spot' },
    job: 'The one main action on a screen.',
  },
  {
    name: { paper: 'Paper', process: 'Paper' },
    token: '--ink-paper',
    kind: { paper: 'Stock', process: 'Stock' },
    job: 'The page.',
  },
];

// Process yellow's scale (theme/ink.css): tints on paper, the ink, then shades with black.
const YELLOW_SCALE = [
  { step: 50, use: 'Faintest wash' },
  { step: 100, use: 'A hovered highlight' },
  { step: 200, use: 'A warning notice, a light tag' },
  { step: 300, use: '' },
  { step: 400, use: 'A selected row, marked text' },
  { step: 500, use: 'The ink: a warning marker, an open order' },
  { step: 600, use: '' },
  { step: 700, use: 'Lightest line that shows (3.8:1)' },
  { step: 800, use: 'Text: a warning message (5.4:1)' },
  { step: 900, use: 'Small text (11:1)' },
];

// Words on a colour: each ink's tint to print on, and its own deep shade to print with.
const PAIRS = [
  { ink: 'k', name: 'Black', sample: 'Board refreshed' },
  { ink: 'c', name: 'Cyan', sample: 'Sent to press' },
  { ink: 'y', name: 'Yellow', sample: 'Warning: no proof' },
  { ink: 'm', name: 'Magenta', sample: 'Error: not saved' },
  { ink: 'ok', name: 'Green', sample: 'Saved' },
  { ink: 'spot', name: 'Spot', sample: 'New order' },
];

const TEXT_STEPS = [
  {
    token: '--ink-text',
    name: { paper: 'Text', process: 'Text' },
    use: 'Everything by default',
    ratio: { paper: '19.7:1', process: '19:1' },
  },
  {
    token: '--ink-text-2',
    name: { paper: 'Text 2', process: 'Text 2' },
    use: 'Labels beside values, notes, descriptions',
    ratio: { paper: '8.3:1', process: '7.6:1' },
  },
  {
    token: '--ink-text-3',
    name: { paper: 'Text 3', process: 'Text 3' },
    use: 'Nothing to see: an empty value, a disabled label',
    ratio: { paper: '4.9:1', process: '4.8:1' },
  },
  {
    token: '--ink-c-text',
    name: { paper: 'Blue text', process: 'Cyan text' },
    use: 'A link or control under the pointer',
    ratio: { paper: '9.6:1', process: '6:1' },
  },
  {
    token: '--ink-m-text',
    name: { paper: 'Red text', process: 'Magenta text' },
    use: 'An error message, the word "Late"',
    ratio: { paper: '7.6:1', process: '6.3:1' },
  },
];

const TYPE = [
  {
    name: 'Display',
    spec: 'Archivo Condensed 800 · 44px',
    sample: 'Job board',
    style: {
      fontFamily: 'var(--mantine-font-family-headings)',
      fontStretch: '62.5%',
      fontWeight: 800,
      fontSize: 44,
      lineHeight: 1,
    },
  },
  { name: 'Section', spec: 'Archivo 650 · 22px', sample: 'Order details', style: { fontWeight: 650, fontSize: 22 } },
  { name: 'Body', spec: 'Archivo 400 · 16px', sample: 'Ship to 14 Quay St. by courier.', style: { fontSize: 16 } },
  { name: 'Label', spec: 'Archivo 700 · 14px', sample: 'Customer', style: { fontWeight: 700, fontSize: 14 } },
  {
    name: 'Mono',
    spec: 'System mono · 13px',
    sample: 'PREFLIGHT · 24-1188',
    style: { fontFamily: 'var(--ink-mono)', fontSize: 13 },
  },
] satisfies { name: string; spec: string; sample: string; style: CSSProperties }[];

const SPACING = [
  ['xxs', 4],
  ['xs', 8],
  ['sm', 12],
  ['md', 16],
  ['lg', 24],
  ['xl', 32],
  ['xxl', 48],
] as const;

const MOTION = [
  {
    name: 'feed',
    value: duration.feed,
    use: 'Fed out from an edge: a dropdown from its field or button, an error, a notice, a pill',
  },
  { name: 'enter', value: duration.enter, use: 'A dialog fed down from its top edge; a drawer sliding in' },
  {
    name: 'exit',
    value: duration.exit,
    use: 'Anything leaving, back the way it came; a box unticked. Always quicker than it came',
  },
  {
    name: 'stamp',
    value: duration.stamp,
    use: 'Ink stamped onto a ticked box or radio (Paper UI’s stamp), a chosen chip’s tick, a field’s state marker',
  },
  { name: 'unstamp', value: duration.unstamp, use: 'That ink lifting back off when unticked' },
  {
    name: 'refresh',
    value: duration.refresh,
    use: 'New content in place: a tab’s panel, a section opening, a bar’s new length, a switch block moving over',
  },
  {
    name: 'fast',
    value: duration.fast,
    use: 'A tooltip or hover card appearing and going; a loading overlay clearing',
  },
  { name: 'snap', value: duration.snap, use: 'A button lightening under the pointer, a field’s corners appearing' },
  { name: 'round', value: duration.round, use: 'One round of the loader: three dots printed in turn, then cleared' },
];

export function Foundations({ stamp, palette }: { stamp: string; palette: Palette }) {
  return (
    <Page
      id="foundations"
      folio="01"
      title="Foundations"
      stamp={stamp}
      lead="The inks, tints, type, spacing and motion every part is drawn with. Each value is a CSS variable in theme/ink.css (motion in theme/motion.ts)."
    >
      <Stack gap={48}>
        <Stack gap="md" maw={760}>
          <span className="ink-mono">Unicorn Graphics · Order system · Design system 02</span>
          <h1 className="ink-display">Ink UI</h1>
          <Text size="lg">
            An interface drawn the way a job goes to press. Hairline frames instead of shadows; process inks with one
            job each; flat tints; the marks a printer puts round a page. Motion is quiet: things feed out of an edge and
            ink is stamped on, without a flash.
          </Text>
          <List spacing={6} size="md">
            <List.Item>
              <b>Frames, not depth.</b> Anything you fill in or press is a 1px black frame. Only things that float cast
              a shadow, a hard printed one.
            </List.Item>
            <List.Item>
              <b>One ink, one job.</b> The C plate is touch, M a problem, Y a highlighter, and black everything else.
              Printed in process inks or in Paper UI's colours, the jobs are the same.
            </List.Item>
            <List.Item>
              <b>Flat tints.</b> A lighter colour is a percentage of the ink, printed solid. No state is ever a dot
              pattern.
            </List.Item>
            <List.Item>
              <b>Words carry meaning.</b> A colour never says something on its own: errors start "Error:", late work
              says "Late".
            </List.Item>
          </List>
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40} verticalSpacing={48}>
          <Spec title="Inks" api="--ink-k · --ink-c · --ink-m · --ink-y · --ink-spot">
            <Stack gap={0}>
              {INKS.map((s) => (
                <div className="ink-swatch-row" key={s.token}>
                  <span className="ink-swatch-chip" style={{ background: `var(${s.token})` }} />
                  <div>
                    <Text fw={700} size="sm">
                      {s.name[palette]} <span className="ink-mono">{s.token}</span>
                    </Text>
                    <Text size="sm" c="dimmed">
                      {s.job}
                    </Text>
                  </div>
                  <span className="ink-mono">{s.kind[palette]}</span>
                </div>
              ))}
            </Stack>
          </Spec>

          <Spec
            title="Tints"
            api="color-mix · --ink-k-5 … --ink-y-80"
            note="A lighter colour is a percentage of the ink, printed solid. Disabled things are 5% black; a range of dates is 15% cyan; a selected row is 80% yellow."
          >
            <Stack gap="sm">
              {(['k', 'c', 'm', 'y'] as const).map((ink) => (
                <div className="ink-tints" key={ink}>
                  <span className="ink-mono">{ink.toUpperCase()}</span>
                  {[5, 15, 30, 60, 100].map((n) => (
                    <span
                      key={n}
                      style={{ background: `color-mix(in srgb, var(--ink-${ink}) ${n}%, var(--ink-paper))` }}
                    />
                  ))}
                </div>
              ))}
              <div className="ink-tints ink-mono">
                <span />
                <span>5%</span>
                <span>15%</span>
                <span>30%</span>
                <span>60%</span>
                <span>100%</span>
              </div>
            </Stack>
          </Spec>

          <Spec
            title="Yellow scale"
            api="--ink-y-50 … --ink-y-900"
            note="Process yellow in ten steps. Yellow is too light to see as a line or read as text, so it has shades as well as tints: below 700 it is only ever a fill."
          >
            <Stack gap={0}>
              {YELLOW_SCALE.map((y) => (
                <div className="ink-swatch-row" key={y.step}>
                  <span className="ink-swatch-chip" style={{ background: `var(--ink-y-${y.step})` }} />
                  <Text size="sm" c="dimmed">
                    {y.use}
                  </Text>
                  <span className="ink-mono">{y.step}</span>
                </div>
              ))}
            </Stack>
          </Spec>

          <Spec
            title="Words on colour"
            api="--ink-*-100 · -200 · -300 · -900 · ink-tone-*"
            note="Text on a colour is always that colour's own deep shade (900), printed on a tint of it (100–300): 5.6:1 or better for every ink, in both palettes. A full-strength fill carries words only where its shade still reads on it: yellow, and the orange button."
          >
            <Stack gap="xs">
              {PAIRS.map((p) => (
                <div
                  key={p.ink}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 16,
                    padding: '8px 12px',
                    background: `var(--ink-${p.ink}-200)`,
                    color: `var(--ink-${p.ink}-900)`,
                    border: `var(--ink-hair) solid var(--ink-${p.ink}-900)`,
                  }}
                >
                  <Text span fw={700} c="inherit">
                    {p.sample}
                  </Text>
                  <span className="ink-mono">
                    {p.ink}-900 on {p.ink}-200
                  </span>
                </div>
              ))}
            </Stack>
          </Spec>

          <Spec
            title="Text"
            api="--ink-text · -2 · -3"
            note="Three steps of black, and two inks dark enough to set text in on paper. Pure cyan, magenta and yellow are never used for text; on a colour, words take its shade (Words on colour)."
          >
            <Stack gap={0}>
              {TEXT_STEPS.map((t) => (
                <div className="ink-scale-row" key={t.token}>
                  <span className="ink-mono">{t.ratio[palette]}</span>
                  <div>
                    <Text fw={700} style={{ color: `var(${t.token})` }}>
                      {t.name[palette]}
                    </Text>
                    <Text size="sm" c="dimmed">
                      {t.use}
                    </Text>
                  </div>
                </div>
              ))}
            </Stack>
          </Spec>

          <Spec
            title="Type"
            api="Archivo · system mono"
            note="One family, and mono for anything a machine would print: codes, column titles, the slug."
          >
            <Stack gap={0}>
              {TYPE.map((t) => (
                <div className="ink-scale-row" key={t.name}>
                  <span className="ink-mono">{t.name}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={t.style}>{t.sample}</div>
                    <span className="ink-mono" style={{ color: 'var(--ink-text-2)' }}>
                      {t.spec}
                    </span>
                  </div>
                </div>
              ))}
            </Stack>
          </Spec>

          <Spec
            title="Spacing"
            api="theme.spacing · xxs … xxl"
            note="The brand's scale, unchanged. Blocks 32px apart, a group's parts 24px, controls 12px."
          >
            <Stack gap={0}>
              {SPACING.map(([name, px]) => (
                <div className="ink-scale-row" key={name}>
                  <span className="ink-mono">
                    {name} · {px}
                  </span>
                  <span className="ink-scale-bar" style={{ width: px * 4 }} />
                </div>
              ))}
            </Stack>
          </Spec>

          <Spec
            title="Frames and rules"
            api="--ink-rule · --ink-rule-soft · --ink-float-shadow"
            note="A black hairline frames what you can use. A container (Card, Paper, Fieldset, a panel) is a soft frame registered with a black plus mark at each corner. A soft rule separates rows. Things that float get a hard 4px offset. Corners are square."
          >
            <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="lg">
              <Stack gap={6}>
                <div style={{ height: 56, border: 'var(--ink-rule)' }} />
                <span className="ink-mono">Frame</span>
              </Stack>
              <Stack gap={6}>
                <div className="ink-frame" style={{ height: 56 }} />
                <span className="ink-mono">Container</span>
              </Stack>
              <Stack gap={6}>
                <div style={{ height: 56, borderBottom: 'var(--ink-rule-soft)' }} />
                <span className="ink-mono">Soft rule</span>
              </Stack>
              <Stack gap={6}>
                <div style={{ height: 56, border: 'var(--ink-rule)', boxShadow: 'var(--ink-float-shadow)' }} />
                <span className="ink-mono">Floating</span>
              </Stack>
            </SimpleGrid>
          </Spec>

          <Spec
            title="Focus"
            api="--ink-focus"
            note="Everything that takes the keyboard shows a 2px cyan ring, 2px out. A field shows a square on each of its four corners instead: cyan, or the colour of its state."
          >
            <SimpleGrid cols={2} spacing="md">
              <Stack gap={6}>
                <div style={{ height: 44, border: 'var(--ink-rule)', outline: 'var(--ink-focus)', outlineOffset: 2 }} />
                <span className="ink-mono">Ring</span>
              </Stack>
              <Stack gap={6}>
                <div style={{ position: 'relative' }}>
                  <div style={{ height: 44, border: '1px solid var(--ink-c-ui)' }} />
                  <HandlesDemo />
                </div>
                <span className="ink-mono">Corners</span>
              </Stack>
            </SimpleGrid>
          </Spec>

          <Spec
            title="Motion"
            api="theme/motion.ts"
            note="Every timing has a name; nothing has its own number. Things arrive with a curve that settles and leave with one that gets out of the way. With reduced motion nothing is fed, stamped or slid: things fade, or simply appear."
          >
            <Stack gap={0}>
              {MOTION.map((m) => (
                <div className="ink-scale-row" key={m.name}>
                  <span className="ink-mono">
                    {m.name} · {m.value}s
                  </span>
                  <Text size="sm">{m.use}</Text>
                </div>
              ))}
            </Stack>
          </Spec>
        </SimpleGrid>
      </Stack>
    </Page>
  );
}

/** A focused field's four corner squares, drawn standing still for the Focus specimen. */
function HandlesDemo() {
  const spots: CSSProperties[] = [
    { left: -2, top: -2 },
    { right: -2, top: -2 },
    { left: -2, bottom: -2 },
    { right: -2, bottom: -2 },
  ];
  return (
    <>
      {spots.map((s, i) => (
        <span key={i} style={{ position: 'absolute', width: 5, height: 5, background: 'var(--ink-c-ui)', ...s }} />
      ))}
    </>
  );
}
