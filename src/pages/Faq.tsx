import { useState } from 'react';
import searchIcon from '../assets/faq/search.svg';
import whatsappIcon from '../assets/shared/message-circle.svg';
import { Accordion, type FaqItem } from '../components/Accordion';
import { Button } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { HeroVideo } from '../components/Hero';
import { Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { asset } from '../data/assets';
import { contact, routes } from '../data/site';
import './Faq.css';

type Q = FaqItem & { open?: boolean };
type Section = { id: string; eyebrow: string; title: string; text: string; image?: string; imageSide?: 'left' | 'right'; bg: string; items: Q[] };

const categories = [
  'Customized Wallpapers', 'Standard Wallpapers', 'Curtains', 'Window Blinds', 'Wooden Flooring',
  'Vinyl Flooring', 'Consultation', 'Measurement', 'Installation', 'Maintenance',
];

const sections: Section[] = [
  {
    id: 'wall-surfaces',
    eyebrow: '01 · Wall surfaces',
    title: 'Wallpapers, Bespoke and Curated',
    text: 'Questions about artwork, references, scale and selecting from an existing collection.',
    image: asset('home/material-detail.webp'),
    imageSide: 'left',
    bg: 'bg-ivory',
    items: [
      { tag: 'Customized Wallpapers', open: true, question: 'Can wallpaper be customized according to my design?', answer: 'A custom direction can begin with your preferred artwork, palette, wall dimensions and the room context. Feasibility, scale and production details can be reviewed before any selection is finalized.' },
      { tag: 'Customized Wallpapers', question: 'Can I use my own reference image?', answer: 'Yes. Share the image with your enquiry; its resolution, crop and suitability for the wall size can then be discussed.' },
      { tag: 'Standard Wallpapers', open: true, question: 'How do I choose from standard wallpaper options?', answer: 'Consider the room size, light, existing furniture and desired visual weight. Samples or available references can support the selection conversation.' },
      { tag: 'Standard Wallpapers', question: 'Can standard wallpaper be considered for more than one room?', answer: 'Yes. One pattern or a coordinated family can carry through several rooms; quantities are confirmed after measurement.' },
    ],
  },
  {
    id: 'window-styling',
    eyebrow: '02 · Window styling',
    title: 'Curtains and Window Blinds',
    text: 'Guidance around fabric exploration, privacy, light and combining categories.',
    image: asset('home/window-blinds.webp'),
    imageSide: 'right',
    bg: 'bg-beige',
    items: [
      { tag: 'Curtains', open: true, question: 'Can I explore curtain fabrics before finalizing?', answer: 'Fabric exploration can form part of the selection conversation. Available swatches, colour, weight, fall and light-filtering preferences can be considered before a final choice.' },
      { tag: 'Window Blinds', question: 'What should I consider when choosing blinds?', answer: 'Window size and orientation, the privacy you need through the day, how much light to filter and how the blind sits with curtains or joinery.' },
      { tag: 'Curtains · Window Blinds', open: true, question: 'Can I combine wallpapers and curtains for one project?', answer: 'Yes, both categories can be discussed together. Sharing the whole room helps colour, pattern, fabric and proportion be considered as one composition.' },
    ],
  },
  {
    id: 'underfoot',
    eyebrow: '03 · Underfoot',
    title: 'Wooden and Vinyl Flooring',
    text: 'An editorial overview of material direction, rooms and care considerations.',
    image: asset('home/wooden-flooring.webp'),
    imageSide: 'left',
    bg: 'bg-ivory',
    items: [
      { tag: 'Wooden Flooring', open: true, question: 'What information is useful when discussing wooden flooring?', answer: 'Share the room type, existing subfloor if known, approximate area, preferred tone and how the space is used. Material and installation suitability should be confirmed for the site.' },
      { tag: 'Vinyl Flooring', question: 'Where can vinyl flooring be considered?', answer: 'Living spaces, bedrooms, kitchens and many commercial interiors—suitability is confirmed against the room’s use and subfloor.' },
      { tag: 'Wooden Flooring · Vinyl Flooring', open: true, question: 'Can flooring be coordinated with wallpapers and curtains?', answer: 'The categories can be considered together so undertones, texture and visual continuity are discussed across the room.' },
      { tag: 'Maintenance', question: 'How should I care for the selected flooring?', answer: 'Follow the care guidance supplied for the specific product and finish; it is shared once your selection is confirmed.' },
    ],
  },
];

const planning: Q[][] = [
  [
    { tag: 'Consultation', open: true, question: 'How can I arrange a consultation?', answer: 'Use the design consultation form, contact form, verified phone number or WhatsApp path. Share your city, property type, preferred service and consultation type so the next conversation has context.' },
    { tag: 'Consultation', open: true, question: 'What information should I share before a site visit?', answer: 'Share the address area, property type, rooms, service interests, known measurements, project stage and any access considerations. Appointment details should be confirmed separately.' },
    { tag: 'Measurement', question: 'Do you help with measurements?', answer: 'Measurement support can be discussed as part of your enquiry; final dimensions should be verified on site before production.' },
    { tag: 'Measurement', question: 'Should I send approximate dimensions first?', answer: 'Yes, approximate dimensions help frame the first conversation, even though they will be confirmed later.' },
  ],
  [
    { tag: 'Installation', open: true, question: 'Do you provide installation services?', answer: 'Installation requirements can be included in your enquiry. Availability, scope, site readiness and any related conditions should be confirmed for the selected material and location.' },
    { tag: 'Installation', question: 'What should be prepared before installation?', answer: 'Clear access to the walls, windows or floor area, and any preparation steps agreed for your specific material.' },
    { tag: 'Maintenance', open: true, question: 'How do I care for wallpaper, curtains or blinds?', answer: 'Use care instructions that correspond to the final material, fabric or mechanism. Avoid assuming one cleaning method applies to every product.' },
    { tag: 'Maintenance', question: 'Where can I find product-specific care guidance?', answer: 'Care guidance is shared with your selected products; you can also ask the studio at any time.' },
  ],
];

function filterItems(items: Q[], query: string, category: string | null) {
  const q = query.trim().toLowerCase();
  return items.filter(
    (i) =>
      (!category || i.tag?.includes(category)) &&
      (!q || i.question.toLowerCase().includes(q) || String(i.answer).toLowerCase().includes(q)),
  );
}

function FaqList({ items, filtering }: { items: Q[]; filtering: boolean }) {
  // Remount when the visible set changes so open state matches the new list.
  const key = items.map((i) => i.question).join('|');
  const open = items.flatMap((item, i) => (filtering || item.open ? [i] : []));
  return <Accordion key={key} items={items} defaultOpen={open} rich />;
}

export default function Faq() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const filtering = Boolean(query.trim() || category);

  const visibleSections = sections.map((s) => ({ ...s, items: filterItems(s.items, query, category) }));
  const visiblePlanning = planning.map((col) => filterItems(col, query, category));
  const total = visibleSections.reduce((n, s) => n + s.items.length, 0) + visiblePlanning.flat().length;

  return (
    <>
      <section className="faq-hero">
        <div className="faq-hero__copy">
          <p className="eyebrow">Questions, considered</p>
          <div className="faq-hero__headline">
            <h1 className="faq-hero__title">Everything You Need to Begin with Confidence.</h1>
            <p className="faq-hero__text">
              Explore considered guidance across wallpapers, window styling, flooring and the consultation journey. Final
              details can be confirmed around your space and selected materials.
            </p>
          </div>
          <p className="faq-hero__meta">10 topics · Editorial reference</p>
        </div>
        <div className="faq-hero__image">
          <HeroVideo name="faq" />
          <span className="concept-label">Surfaces · light · proportion</span>
        </div>
      </section>

      <section className="faq-finder bg-navy" aria-label="Find a question">
        <label className="faq-search">
          <img src={searchIcon} width={21} height={21} alt="" />
          <span className="visually-hidden">Search questions</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Browse questions by topic or keyword"
          />
          <span className="faq-search__meta">{filtering ? `${total} result${total === 1 ? '' : 's'}` : 'Visual index'}</span>
        </label>
        <div className="faq-categories" role="group" aria-label="Filter by topic">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`faq-category ${category === c ? 'is-active' : ''}`}
              aria-pressed={category === c}
              onClick={() => setCategory((cur) => (cur === c ? null : c))}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {!filtering && (
        <section className="section">
          <div className="split" style={vars({ '--split-gap': '80px' })}>
            <Media src={asset('home/curtains.webp')} alt="Layered curtains in soft daylight" height={520} mobileHeight={320} width={560} />
            <div className="split__copy">
              <SectionIntro
                eyebrow="A useful starting point"
                title="Good Questions Lead to Better Design Conversations"
                text="The answers below are intentionally careful: they describe what can be explored without making assumptions about a property, material, appointment or installation."
                width={620}
              />
              <div className="faq-guide">
                <p className="faq-guide__title">Open rows show the recommended answer treatment.</p>
                <p className="caption" style={{ lineHeight: 1.7 }}>
                  Select any question to open or close it.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {visibleSections.map(
        (s) =>
          s.items.length > 0 && (
            <section key={s.id} id={s.id} className={`section ${s.bg}`}>
              <div className={`faq-category-section ${s.imageSide === 'right' ? 'faq-category-section--reverse' : ''}`}>
                {s.image && <Media src={s.image} alt="" height={680} width={500} className="faq-category-section__image" />}
                <div className="faq-category-section__content">
                  <SectionIntro eyebrow={s.eyebrow} title={s.title} text={s.text} className="faq-intro" />
                  <FaqList items={s.items} filtering={filtering} />
                </div>
              </div>
            </section>
          ),
      )}

      {visiblePlanning.some((c) => c.length) && (
        <section className="section bg-white section-stack" style={vars({ '--stack-gap': '54px' })}>
          <SectionIntro
            eyebrow="04 · Planning and care"
            title="From First Conversation to Everyday Living"
            text="Consultation, measurement, installation and maintenance questions in one considered place."
            className="faq-intro"
          />
          <div className="faq-columns">
            {visiblePlanning.map((col, i) => col.length > 0 && <FaqList key={i} items={col} filtering={filtering} />)}
          </div>
        </section>
      )}

      {filtering && total === 0 && (
        <section className="section">
          <p className="lead">No questions match that search yet. Try another topic, or ask the studio directly below.</p>
        </section>
      )}

      <section className="faq-ask bg-beige">
        <div className="faq-ask__copy">
          <p className="service-tag">A more personal answer</p>
          <h2 className="faq-ask__title">Your room may need a question of its own.</h2>
          <p className="body">Send the context you already have, or call or message the studio to begin the conversation.</p>
        </div>
        <div className="btn-group">
          <Button to={routes.contact} blockOnMobile>
            Ask a Question
          </Button>
          <Button variant="whatsapp" href={contact.whatsappHref} icon={whatsappIcon} blockOnMobile>
            WhatsApp
          </Button>
        </div>
      </section>

      <ConsultationCallout
        title="Your Space Deserves a Thoughtful Beginning."
        text="Share the room, material direction and support you are looking for. We’ll begin with a considered conversation."
        secondaryLabel="WhatsApp"
      />
    </>
  );
}
