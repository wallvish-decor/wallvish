import type { ReactNode } from 'react';

export type InfoItemData = {
  title: ReactNode;
  text?: ReactNode;
  /** Defaults to the 1-based index, zero padded */
  num?: string;
};

type ListProps = {
  items: InfoItemData[];
  /** row = side-by-side columns on desktop; column = stacked list */
  layout?: 'row' | 'column';
  gap?: number;
  /** For row layout: wrap into this many columns instead of a single row */
  columns?: number;
  /** Hide the 01/02 counters */
  numbered?: boolean;
  className?: string;
};

export const pad = (n: number) => String(n).padStart(2, '0');

export function InfoItem({ num, title, text }: InfoItemData) {
  return (
    <li className="info-item">
      {num && <span className="info-item__num">{num}</span>}
      <h3 className="info-item__title">{title}</h3>
      {text && <p className="info-item__text">{text}</p>}
    </li>
  );
}

export function InfoList({ items, layout = 'column', gap = 22, columns, numbered = true, className = '' }: ListProps) {
  const style =
    layout === 'row'
      ? { columnGap: gap, ...(columns ? { gridAutoFlow: 'row', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : {}) }
      : undefined;
  return (
    <ol
      className={`info-list info-list--${layout} ${columns ? 'info-list--wrap' : ''} ${className}`}
      style={style}
    >
      {items.map((item, i) => (
        <InfoItem key={i} {...item} num={numbered ? (item.num ?? pad(i + 1)) : undefined} />
      ))}
    </ol>
  );
}
