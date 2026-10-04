import { useId, useState, type ReactNode } from 'react';

export type FaqItem = { question: string; answer: ReactNode; /** Topic label above the question (FAQ page) */ tag?: string };

type Props = {
  items: FaqItem[];
  /** Indexes open on first render (the design shows some answers expanded) */
  defaultOpen?: number[];
  /** Circular toggle + topic tags, as on the FAQ page */
  rich?: boolean;
};

export function Accordion({ items, defaultOpen = [0], rich = false }: Props) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className={rich ? 'accordion accordion--rich' : 'accordion'}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div className="accordion__item" key={item.question}>
            {item.tag && <p className="accordion__tag">{item.tag}</p>}
            <h3>
              <button
                type="button"
                className="accordion__summary"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span className="accordion__question">{item.question}</span>
                <span className="accordion__sign" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div id={panelId} className="accordion__answer" hidden={!isOpen}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
