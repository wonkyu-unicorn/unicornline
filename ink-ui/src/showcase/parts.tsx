// The building blocks of the Ink UI reference (/ink): a document page with printer's marks, a
// component entry ("spec"), and a few small icons. Styles are in theme/ink.css.
import type { ReactNode, SVGProps } from 'react';
import { Badge } from '@mantine/core';
import { STATUS_LABEL, type Status } from './data';

/** The colour bar's patches: solids, black tints, overprints, then the spot colour. */
const COLOR_BAR = [
  'var(--ink-c)',
  'var(--ink-m)',
  'var(--ink-y)',
  'var(--ink-k)',
  'color-mix(in srgb, var(--ink-k) 75%, white)',
  'color-mix(in srgb, var(--ink-k) 50%, white)',
  'color-mix(in srgb, var(--ink-k) 25%, white)',
  'var(--ink-cm)',
  'var(--ink-my)',
  'var(--ink-cy)',
  'var(--ink-spot)',
];

/** A registration target: a circle with a cross through it. */
function RegMark({ edge }: { edge: 'top' | 'bottom' | 'left' | 'right' }) {
  return (
    <svg className="ink-reg" data-edge={edge} viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="10" cy="10" r="2.5" fill="currentColor" />
      <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * One document page: the white sheet with crop marks, registration targets, a colour bar and
 * the slug outside its trim, and guides over it (both shown or hidden by the workspace). Its
 * title is an h2, so the pages panel can list it.
 */
export function Page(props: {
  id: string;
  folio: string;
  title: string;
  lead?: ReactNode;
  stamp: string;
  children: ReactNode;
}) {
  return (
    <article className="ink-page" id={props.id} aria-labelledby={`${props.id}-title`}>
      <span className="ink-crop" data-corner="tl" />
      <span className="ink-crop" data-corner="tr" />
      <span className="ink-crop" data-corner="bl" />
      <span className="ink-crop" data-corner="br" />
      <RegMark edge="top" />
      <RegMark edge="bottom" />
      <RegMark edge="left" />
      <RegMark edge="right" />
      <div className="ink-colorbar" aria-hidden>
        {COLOR_BAR.map((c) => (
          <span key={c} style={{ background: c }} />
        ))}
      </div>
      <div className="ink-slug" aria-hidden>
        <span>ink-ui.indd</span>
        <span>Page {props.folio}</span>
        <span>{props.stamp}</span>
        <span>C · M · Y · K · Action Orange</span>
      </div>
      <div className="ink-guides" aria-hidden>
        <div className="ink-guides-margin">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>

      <header style={{ marginBottom: 40 }}>
        <div className="ink-chapter-head">
          <span className="ink-folio">{props.folio}</span>
          <h2 className="ink-chapter-title" id={`${props.id}-title`} data-toc={props.title}>
            {props.title}
          </h2>
        </div>
        {props.lead && (
          <p className="ink-spec-note" style={{ marginTop: 12, marginBottom: 0 }}>
            {props.lead}
          </p>
        )}
      </header>
      {props.children}
    </article>
  );
}

/**
 * A component's entry: its name, the Mantine component(s) it is, a note on when to use it, and
 * a specimen. `wide` makes it span both columns of the page's grid.
 */
export function Spec(props: { title: string; api: string; note?: ReactNode; wide?: boolean; children: ReactNode }) {
  return (
    <section className="ink-spec" style={props.wide ? { gridColumn: '1 / -1' } : undefined}>
      <div className="ink-spec-head">
        <h3 className="ink-spec-title">{props.title}</h3>
        <span className="ink-spec-api">{props.api}</span>
      </div>
      {props.note && <p className="ink-spec-note">{props.note}</p>}
      <div className="ink-specimen">{props.children}</div>
    </section>
  );
}

/** A small mono caption over one state in a specimen ("Hover", "Disabled"...). */
export function StateLabel({ children }: { children: ReactNode }) {
  return <span className="ink-state-label">{children}</span>;
}

/** An order status as a badge in its colour (theme/ink.css, order status). */
export function StatusMark({ status }: { status: Status }) {
  return (
    <Badge variant="filled" className="ink-status" data-status={status}>
      {STATUS_LABEL[status]}
    </Badge>
  );
}

// ---------- icons: 1.5px strokes, square ends, drawn on a 20px grid ----------
type IconProps = SVGProps<SVGSVGElement> & { size?: number };
function Icon({ size = 20, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}
export const IconPlus = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10 4v12M4 10h12" />
  </Icon>
);
export const IconPencil = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 16l1-4 8-8 3 3-8 8-4 1zM11 6l3 3" />
  </Icon>
);
export const IconTrash = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" />
  </Icon>
);
export const IconCopy = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 7h9v9H7zM4 13V4h9" />
  </Icon>
);
export const IconPrint = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 8V3h8v5M6 14H3V8h14v6h-3M6 11h8v6H6z" />
  </Icon>
);
export const IconCheck = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 10l4 4 8-8" />
  </Icon>
);
export const IconSearch = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM13.5 13.5L17 17" />
  </Icon>
);
export const IconAlert = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10 3l8 14H2L10 3zM10 8v4M10 14v1" />
  </Icon>
);
export const IconBold = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 4h5a3 3 0 0 1 0 6H6zM6 10h6a3 3 0 0 1 0 6H6z" />
  </Icon>
);
export const IconItalic = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 4h6M5 16h6M12 4l-4 12" />
  </Icon>
);
export const IconUnderline = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 3v6a4 4 0 0 0 8 0V3M5 17h10" />
  </Icon>
);
export const IconFile = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 2h7l4 4v12H5zM12 2v4h4" />
  </Icon>
);
