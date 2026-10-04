import type { FaqItem } from './Accordion';
import { Accordion } from './Accordion';
import { Button, ButtonGroup } from './Button';
import { ConsultationCallout } from './ConsultationCallout';
import { Hero, ScrollIndicator } from './Hero';
import { InfoList, pad, type InfoItemData } from './InfoList';
import { Media } from './Media';
import { SectionIntro } from './SectionIntro';
import { vars } from './vars';
import { routes } from '../data/site';

type Title = string | string[];
type Intro = { eyebrow: string; title: Title; text: string };
export type Story = { title: string; text: string; tag: string; image: string; height: number };

/** Content for the shared solution-page template (standard wallpapers, blinds, wooden & vinyl flooring). */
export type ServiceData = {
  name: string;
  /** Hero video is src/assets/videos/<name-in-kebab-case>.mp4 */
  hero: { title: Title; text: string };
  overview: Intro & { interior: string; detail: string };
  collections: (Intro & { stories: Story[] })[];
  feature: Intro & { details: InfoItemData[]; image: string };
  applications: Intro & { rows: Story[][] };
  gallery: string[];
  processTitle: Title;
  steps: InfoItemData[];
  care?: InfoItemData[];
  faq: FaqItem[];
};

const galleryHeights = [
  [480, 610, 420],
  [390, 390],
];

export function ServicePage({ data }: { data: ServiceData }) {
  const { name, hero, overview, collections, feature, applications, gallery, care, faq } = data;
  const alt = (title: string) => `${title} — ${name.toLowerCase()} in an illustrative interior`;

  return (
    <>
      <Hero
        video={name.toLowerCase().replace(/ /g, '-')}
        eyebrow={`Wallvish Décor · ${name}`}
        title={hero.title}
        text={hero.text}
        height={700}
        copyWidth={820}
        paddingTop={64}
        overlay={[0.85, 0.4, 0.09, 58]}
        actions={
          <ButtonGroup>
            <Button variant="ivory" to={routes.consultation} blockOnMobile>
              Begin a Conversation
            </Button>
            <Button variant="outline" href="#details" blockOnMobile>
              Explore the Details
            </Button>
          </ButtonGroup>
        }
      />
      <ScrollIndicator label="Scroll to discover" />

      {/* Service overview */}
      <section id="details" className="section service-overview">
        <div className="split">
          <div className="editorial-pair">
            <div className="editorial-pair__main">
              <img src={overview.interior} alt={`${name} styled within a living space`} loading="lazy" />
            </div>
            <div className="editorial-pair__detail">
              <img src={overview.detail} alt={`${name} material close-up`} loading="lazy" />
            </div>
          </div>
          <div className="split__copy">
            <SectionIntro {...overview} width={500} />
          </div>
        </div>
      </section>

      {/* Editorial collections */}
      {collections.map((c) => (
        <section key={c.eyebrow + c.title} className="section section-stack">
          <SectionIntro eyebrow={c.eyebrow} title={c.title} text={c.text} />
          <div className="grid" style={vars({ '--cols': c.stories.length, '--gap': '24px', '--align': 'end' })}>
            {c.stories.map((s) => (
              <article key={s.title} className="card">
                <Media src={s.image} alt={alt(s.title)} height={s.height} mobileHeight={360} rounded />
                <h3 className="card__title" style={{ fontSize: 34 }}>
                  {s.title}
                </h3>
                <p className="card__text" style={{ lineHeight: 1.65 }}>
                  {s.text}
                </p>
                <p className="service-tag">{s.tag}</p>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* Material feature */}
      <section className="band" style={vars({ '--band-h': '700px' })}>
        <div className="band__panel bg-navy tone-dark" style={vars({ '--panel-pad': '90px 58px 80px 72px' })}>
          <SectionIntro eyebrow={feature.eyebrow} title={feature.title} text={feature.text} width={440} />
          <InfoList items={feature.details} numbered={false} className="service-details" />
        </div>
        <Media src={feature.image} alt={`${name} finish shown in natural light`} className="band__media" />
      </section>

      {/* Interior applications */}
      <section className="section bg-white section-stack">
        <SectionIntro eyebrow={applications.eyebrow} title={applications.title} text={applications.text} />
        {applications.rows.map((row, r) => (
          <div key={r} className="grid" style={vars({ '--cols': row.length, '--gap': '20px', '--align': 'end' })}>
            {row.map((s) => (
              <article key={s.title} className="card" style={{ gap: 14 }}>
                <Media src={s.image} alt={alt(s.title)} height={s.height} mobileHeight={340} />
                <p className="service-tag">{s.tag}</p>
                <h3 className="card__title" style={{ fontSize: 31 }}>
                  {s.title}
                </h3>
                <p className="card__text" style={{ lineHeight: 1.65 }}>
                  {s.text}
                </p>
              </article>
            ))}
          </div>
        ))}
      </section>

      {/* Inspiration gallery */}
      <section className="section section-stack" style={vars({ '--stack-gap': '50px' })}>
        <SectionIntro
          eyebrow="Inspiration gallery"
          title={['Materials in', 'Conversation.']}
          text="A quiet edit of surface, light and spatial compositions—intended to inspire a direction rather than prescribe a room."
        />
        {galleryHeights.map((row, r) => (
          <div key={r} className="grid" style={vars({ '--cols': row.length, '--gap': '18px', '--align': 'end' })}>
            {row.map((h, i) => {
              const idx = r * 3 + i;
              return <Media key={idx} src={gallery[idx]} alt={`${name} inspiration ${idx + 1}`} height={h} mobileHeight={320} />;
            })}
          </div>
        ))}
      </section>

      {/* Guided process */}
      <section className="section bg-navy tone-dark section-stack">
        <SectionIntro
          eyebrow="A guided service"
          title={data.processTitle}
          text="A measured, collaborative path keeps the design expressive, appropriate and beautifully resolved."
        />
        <InfoList items={data.steps} layout="row" />
      </section>

      {/* Care guidance (flooring only) */}
      {care && (
        <section className="section bg-beige">
          <div className="aside-layout" style={vars({ '--aside-col': '470px' })}>
            <SectionIntro
              eyebrow="Living with the material"
              title={['Care, Calmly', 'Considered.']}
              text="Simple guidance helps preserve the intended expression of the surface without making daily life feel precious."
              width={470}
            />
            <ol className="topic-list">
              {care.map((c, i) => (
                <li key={i} className="topic" style={vars({ '--num-w': '40px' })}>
                  <span className="topic__num">{pad(i + 1)}</span>
                  <div className="service-care__copy">
                    <h3 className="info-item__title">{c.title}</h3>
                    <p className="info-item__text">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section">
        <div className="aside-layout" style={vars({ '--aside-col': '440px', '--aside-gap': '90px' })}>
          <SectionIntro
            eyebrow="Questions, considered"
            title={['A Clearer Path', 'Forward.']}
            text="Thoughtful answers to the questions that often shape an early design conversation."
            width={440}
          />
          <Accordion items={faq} />
        </div>
      </section>

      <ConsultationCallout
        title="Let’s Shape a More Considered Interior."
        text="Share your room, practical needs and point of view. We’ll help shape the materials, mood and next steps around your space."
        secondary="enquiry"
      />
    </>
  );
}
