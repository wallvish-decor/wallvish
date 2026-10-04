import type { ReactNode } from 'react';
import './LegalPage.css';

export type LegalSection = { heading: string; body: ReactNode };

type Props = { eyebrow: string; title: string; updated: string; intro: ReactNode; sections: LegalSection[] };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Shared layout for Privacy Policy and Terms & Conditions: title band, contents list, numbered sections. */
export function LegalPage({ eyebrow, title, updated, intro, sections }: Props) {
  return (
    <>
      <section className="legal-hero bg-navy tone-dark">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="title legal-hero__title">{title}</h1>
        <p className="legal-hero__updated">Last updated: {updated}</p>
      </section>

      <section className="section legal">
        <nav className="legal__toc" aria-label="On this page">
          <p className="service-tag">On this page</p>
          <ol>
            {sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slug(s.heading)}`}>{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal__body">
          <div className="legal__intro">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.heading} id={slug(s.heading)} className="legal__section">
              <h2>
                <span className="legal__num">{String(i + 1).padStart(2, '0')}</span>
                {s.heading}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
