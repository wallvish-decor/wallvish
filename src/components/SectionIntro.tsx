import type { CSSProperties, ReactNode } from 'react';

type Props = {
  eyebrow: string;
  /** A string, or an array of lines that break deliberately on desktop */
  title: string | string[];
  text?: ReactNode;
  /** Desktop max width in px (design: 760 by default) */
  width?: number;
  as?: 'h1' | 'h2';
  className?: string;
};

export function TitleLines({ title }: { title: string | string[] }) {
  if (typeof title === 'string') return <>{title}</>;
  return (
    <>
      {title.map((line) => (
        <span key={line} className="title-line">
          {line}
        </span>
      ))}
    </>
  );
}

export function SectionIntro({ eyebrow, title, text, width = 760, as: Heading = 'h2', className = '' }: Props) {
  return (
    <div className={`section-intro ${className}`} style={{ '--intro-w': `${width}px` } as CSSProperties}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading className="title">
        <TitleLines title={title} />
      </Heading>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}
