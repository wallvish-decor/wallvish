import { Link } from 'react-router-dom';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { HeroVideo } from '../components/Hero';
import { pad } from '../components/InfoList';
import { Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { asset } from '../data/assets';
import { routes } from '../data/site';
import './ProjectDetail.css';

const a = (f: string) => asset(`project-detail/${f}`);
const Label = () => <span className="concept-label">Illustrative concept</span>;

const narrative = [
  {
    tag: 'Design intent',
    title: 'Immersive, Never Overwhelming',
    text: 'Create a restorative focal wall with enough scale to feel atmospheric rather than patterned. Keep the remaining palette quiet so the artwork, filtered daylight and fabric movement can hold the room together.',
  },
  {
    tag: 'Interior challenge',
    title: 'Balance Pattern With Rest',
    text: 'The imagined room has a broad bed wall and strong morning light. The concept needs detail at close range, composure from the doorway and a restful character after dark.',
  },
  {
    tag: 'Selected solutions',
    title: 'One Coherent Material Story',
    text: 'A panoramic botanical wallpaper direction, softly textured curtains, warm pale wood and low-contrast textiles are brought into a single tonal composition.',
  },
];

const materials = [
  { title: 'Botanical Wall Composition', text: 'Painterly foliage at an architectural scale, edited in soft mineral greens and warm chalk.' },
  { title: 'Full-Height Curtain Layer', text: 'A quiet woven texture to filter daylight and soften the wall-to-window transition.' },
  { title: 'Pale Timber Grounding', text: 'Warm natural tone beneath the room, balancing the cooler greens in the artwork.' },
  { title: 'Low-Contrast Textiles', text: 'Ivory, oatmeal and muted blue fabrics keep the sleeping zone calm.' },
];

const related = [
  { title: 'Softly Framed Light', image: a('related-1.webp') },
  { title: 'A Quiet Oak Residence', image: a('related-2.webp') },
  { title: 'The Collected Dining Room', image: a('related-3.webp') },
];

export default function ProjectDetail() {
  return (
    <>
      <section className="hero pd-hero">
        <div className="hero__bg">
          <HeroVideo name="project-detail" />
        </div>
        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__marker">
          <p className="eyebrow">
            <Link to={routes.projects}>Our Projects</Link> · Residential · Bedroom
          </p>
          <Label />
        </div>
        <div className="hero__copy pd-hero__copy">
          <h1 className="pd-hero__title">Bespoke Botanical Bedroom</h1>
          <p className="pd-hero__tag">Illustrative concept</p>
        </div>
      </section>

      <section className="section pd-intro">
        <div className="pd-summary">
          <p className="eyebrow">Illustrative project brief</p>
          <dl className="pd-summary__list">
            <div>Space type · Bedroom</div>
            <div>Décor direction · Botanical calm</div>
            <div>Solutions · Custom wallpaper, curtains</div>
          </dl>
        </div>
        <div className="pd-intro__copy">
          <h2 className="pd-intro__title">A bedroom imagined as a quiet garden at first light.</h2>
          <p className="pd-intro__text">
            This editorial template demonstrates how a project story could be told. The imagined direction pairs a
            large-scale botanical wall composition with soft full-height curtains, pale timber and restrained upholstery.
            It is not presented as completed customer work.
          </p>
        </div>
      </section>

      <section className="pd-story">
        <ol className="topic-list">
          {narrative.map((n, i) => (
            <li key={n.title} className="topic pd-narrative">
              <span className="topic__num" style={{ flexBasis: 60 }}>
                {pad(i + 1)}
              </span>
              <div className="pd-narrative__heading">
                <p className="service-tag">{n.tag}</p>
                <h3 className="pd-narrative__title">{n.title}</h3>
              </div>
              <p className="pd-narrative__text">{n.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Media src={a('full-project.webp')} alt="Full view of the botanical bedroom concept" height={760} mobileHeight={440} padding={24}>
        <Label />
      </Media>

      <section className="section bg-navy tone-dark">
        <div className="aside-layout" style={vars({ '--aside-col': '480px', '--aside-gap': '70px' })}>
          <SectionIntro
            eyebrow="Selected material language"
            title={['Detail Creates', 'the Atmosphere.']}
            text="Each callout describes an illustrative selection only. Final specifications would be shaped around the actual room, light and client brief."
            width={480}
          />
          <ol className="topic-list">
            {materials.map((m, i) => (
              <li key={m.title} className="topic" style={vars({ '--topic-gap': '22px', '--topic-pad': '24px', '--num-w': '40px' })}>
                <span className="topic__num">{pad(i + 1)}</span>
                <div className="service-care__copy" style={{ gap: 8 }}>
                  <h3 className="info-item__title" style={{ fontSize: 28 }}>
                    {m.title}
                  </h3>
                  <p className="info-item__text">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pd-details">
        <div className="grid" style={vars({ '--cols': 2, '--gap': '24px' })}>
          <Media src={a('detail-1.webp')} alt="Botanical wallpaper detail" height={560} mobileHeight={360}>
            <Label />
          </Media>
          <Media src={a('detail-2.webp')} alt="Curtain fabric detail" height={560} mobileHeight={360}>
            <Label />
          </Media>
        </div>
        <div className="grid" style={vars({ '--cols': 2, '--gap': '24px' })}>
          <Media src={a('detail-3.webp')} alt="Pale timber floor detail" height={420} mobileHeight={300}>
            <Label />
          </Media>
          <Media src={a('detail-4.webp')} alt="Bedside textile detail" height={420} mobileHeight={300}>
            <Label />
          </Media>
        </div>
      </section>

      <section className="section bg-beige section-stack" style={vars({ '--stack-gap': '50px' })}>
        <SectionIntro
          eyebrow="Before / final storytelling"
          title={['From Blank Envelope', 'to Immersive Calm.']}
          text="An illustrative transformation sequence showing how the same architecture might change through pattern, textile and light."
        />
        <div className="comparison" style={vars({ '--cmp-h': '620px', '--cmp-gap': '6px' })}>
          <Media src={asset('home/before.webp')} alt="Before: the bedroom with plain walls" padding={18}>
            <span className="concept-label">Before · illustrative concept</span>
          </Media>
          <Media src={a('final-concept.webp')} alt="Final: the bedroom with a botanical mural and curtains" padding={18}>
            <span className="concept-label">Final · illustrative concept</span>
          </Media>
        </div>
      </section>

      <section className="section section-stack" style={vars({ '--stack-gap': '48px' })}>
        <SectionIntro
          eyebrow="Continue exploring"
          title="Related Project Concepts"
          text="More illustrative directions across wallpaper, blinds and flooring."
        />
        <div className="grid" style={vars({ '--cols': 3, '--gap': '22px' })}>
          {related.map((r) => (
            <Link key={r.title} to={routes.projects} className="concept">
              <Media src={r.image} alt={`${r.title} — illustrative concept`} height={380} mobileHeight={320}>
                <Label />
              </Media>
              <div className="concept__caption">
                <h3 className="concept__title">{r.title}</h3>
                <span className="text-link">View Project ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ConsultationCallout
        title="Your Project Story Starts With a Conversation."
        text="Share your room, practical needs and point of view. We’ll help shape the materials, mood and next steps around your space."
        secondary="enquiry"
      />
    </>
  );
}
