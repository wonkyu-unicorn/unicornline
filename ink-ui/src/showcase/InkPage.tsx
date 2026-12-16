// Ink UI: a design system drawn the way a print job is prepared and printed (theme/ink.css has
// the plate model). This is its library reference at /ink, not in the menu: a document of ten
// pages on a pasteboard, each with printer's marks and guides you can turn on, and a pages panel
// that follows where you are. It needs no data and no sign-in.
import { useEffect, useState } from 'react';
import { Anchor, NativeSelect, SegmentedControl, Switch, TableOfContents, Text } from '@mantine/core';
import { useReducedMotion } from '@mantine/hooks';
import { Link } from 'react-router';
import { Buttons } from './chapters/Buttons';
import { Choices } from './chapters/Choices';
import { DataDisplay } from './chapters/DataDisplay';
import { Feedback } from './chapters/Feedback';
import { Foundations, type Palette } from './chapters/Foundations';
import { Inputs } from './chapters/Inputs';
import { Navigation } from './chapters/Navigation';
import { Overlays } from './chapters/Overlays';
import { Pickers } from './chapters/Pickers';
import { Typography } from './chapters/Typography';

/** The document's pages, in order: their element id and title. */
const CHAPTERS = [
  { id: 'foundations', title: 'Foundations' },
  { id: 'buttons', title: 'Buttons' },
  { id: 'inputs', title: 'Inputs' },
  { id: 'choices', title: 'Choices' },
  { id: 'pickers', title: 'Pickers' },
  { id: 'navigation', title: 'Navigation' },
  { id: 'feedback', title: 'Feedback' },
  { id: 'overlays', title: 'Overlays' },
  { id: 'data-display', title: 'Data display' },
  { id: 'typography', title: 'Type and tables' },
];

export function InkPage() {
  // The app wears Ink UI already (index.html); this makes sure of it (coming from /paper, say),
  // and puts <body> back as it was on leaving.
  useEffect(() => {
    const body = document.body;
    const hadPaper = body.classList.contains('paper-ui');
    const hadInk = body.classList.contains('ink-ui');
    const title = document.title;
    body.classList.remove('paper-ui');
    body.classList.add('ink-ui');
    document.title = 'Ink UI · UIMS';
    return () => {
      if (!hadInk) body.classList.remove('ink-ui');
      if (hadPaper) body.classList.add('paper-ui');
      document.title = title;
    };
  }, []);

  // Which inks the document prints in: Paper UI's colours (the default) or process CMYK. Set on
  // <body> so dropdowns and dialogs outside the page print in the same inks.
  const [palette, setPalette] = useState<Palette>('paper');
  useEffect(() => {
    const previous = document.body.dataset.inkPalette;
    document.body.dataset.inkPalette = palette;
    return () => {
      if (previous === undefined) delete document.body.dataset.inkPalette;
      else document.body.dataset.inkPalette = previous;
    };
  }, [palette]);

  const reduceMotion = useReducedMotion();
  const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';
  const [guides, setGuides] = useState(false);
  const [marks, setMarks] = useState(true);
  const [jump, setJump] = useState(CHAPTERS[0].id);

  // The slug's time stamp: when the screen was opened, as a layout program stamps the output.
  const [stamp] = useState(() => {
    const now = new Date();
    return `${now.toLocaleDateString('en-US')} ${now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  });

  const goTo = (id: string) => {
    setJump(id);
    document.getElementById(id)?.scrollIntoView({ behavior });
  };

  return (
    <>
      <div className="ink-workspace" data-guides={guides || undefined} data-marks={marks || undefined}>
        <header className="ink-appbar">
          <div className="ink-appbar-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <span className="ink-doc-tab">
                <b>ink-ui.indd</b> @ 100%
              </span>
              <Anchor component={Link} to="/orders" size="sm">
                Back to the app
              </Anchor>
              <NativeSelect
                className="ink-page-jump"
                aria-label="Go to page"
                size="sm"
                value={jump}
                onChange={(e) => goTo(e.currentTarget.value)}
                data={CHAPTERS.map((c, i) => ({ value: c.id, label: `${String(i + 1).padStart(2, '0')} ${c.title}` }))}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px 24px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Text size="sm" fw={700} id="ink-palette-label">
                  Inks
                </Text>
                <SegmentedControl
                  size="xs"
                  aria-labelledby="ink-palette-label"
                  value={palette}
                  onChange={(v) => setPalette(v as Palette)}
                  data={[
                    { value: 'paper', label: 'Paper' },
                    { value: 'process', label: 'Process CMYK' },
                  ]}
                />
              </div>
              <Switch label="Guides" checked={guides} onChange={(e) => setGuides(e.currentTarget.checked)} />
              <Switch label="Printer's marks" checked={marks} onChange={(e) => setMarks(e.currentTarget.checked)} />
            </div>
          </div>
        </header>

        <div className="ink-layout">
          <nav className="ink-pages-panel" aria-label="Pages">
            <div className="ink-pages-panel-title">Pages</div>
            <TableOfContents
              size="sm"
              minDepthToOffset={0}
              scrollSpyOptions={{
                selector: '[data-toc]',
                getDepth: () => 1,
                getValue: (el) => el.dataset.toc ?? '',
                offset: 120,
              }}
              getControlProps={({ data }) => ({
                onClick: () => data.getNode().closest('.ink-page')?.scrollIntoView({ behavior }),
                children: data.value,
              })}
            />
          </nav>

          <main className="ink-spread">
            <Foundations stamp={stamp} palette={palette} />
            <Buttons stamp={stamp} />
            <Inputs stamp={stamp} />
            <Choices stamp={stamp} />
            <Pickers stamp={stamp} />
            <Navigation stamp={stamp} />
            <Feedback stamp={stamp} />
            <Overlays stamp={stamp} />
            <DataDisplay stamp={stamp} />
            <Typography stamp={stamp} />
          </main>
        </div>
      </div>
    </>
  );
}
