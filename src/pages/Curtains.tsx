import { useState } from 'react';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { Hero } from '../components/Hero';
import { InfoList } from '../components/InfoList';
import { ImageCard, Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { asset } from '../data/assets';
import { routes } from '../data/site';
import './Curtains.css';

const a = (f: string) => asset(`curtains/${f}`);

const types = [
  { title: 'Sheer Curtains', text: 'Diffuse daylight into a soft, luminous atmosphere while preserving an airy sense of openness.', image: a('editorial-image.webp') },
  { title: 'Blackout Curtains', text: 'Create deeper privacy and a restful visual calm with beautifully weighted fabric.', image: a('editorial-image-1.webp') },
  { title: 'Layered Curtains', text: 'Combine sheers and heavier drapery for a responsive composition from day to night.', image: a('editorial-image-2.webp') },
];

const headings = [
  { title: 'Eyelet Curtains', text: 'Clean, even waves with a relaxed contemporary expression.', image: a('editorial-image-3.webp') },
  { title: 'Pleated Curtains', text: 'Tailored rhythm and graceful fullness for a refined architectural finish.', image: a('editorial-image-4.webp') },
];

const fabrics = [
  { name: 'Airy linen', mood: 'Light · relaxed · luminous', image: a('fabric-swatch.webp') },
  { name: 'Soft texture', mood: 'Warm · tactile · quiet', image: a('fabric-swatch-1.webp') },
  { name: 'Weighted neutral', mood: 'Grounded · private · calm', image: a('fabric-swatch-2.webp') },
  { name: 'Deep accent', mood: 'Dramatic · tailored · enveloping', image: a('fabric-swatch-3.webp') },
  { name: 'Muted colour', mood: 'Fresh · composed · individual', image: a('fabric-swatch-4.webp') },
];

const treatments = [
  { title: 'Ceiling-Mounted Tracks', text: 'A continuous vertical line that visually heightens the room.' },
  { title: 'Wall-to-Wall Drapery', text: 'A calm, integrated treatment for generous openings.' },
  { title: 'Layered Light Control', text: 'Flexible privacy and atmosphere across changing hours.' },
];

const measurement = [
  { title: 'Read the Opening', text: 'Width, height, recess and surrounding architecture are reviewed.' },
  { title: 'Plan the Fullness', text: 'Fabric volume is shaped around heading style and desired movement.' },
  { title: 'Set the Finished Drop', text: 'The relation between track, curtain and floor is clearly resolved.' },
];

const installation = [
  { title: 'Site Review', text: 'The opening, mounting surface and practical clearances are checked.' },
  { title: 'Track & Hardware', text: 'Placement supports the intended height, movement and stack-back.' },
  { title: 'Curtain Fitting', text: 'Panels are installed, aligned and tested across the full opening.' },
  { title: 'Final Dressing', text: 'Folds, fall and floor relationship are carefully arranged.' },
];

const faq = [
  { question: 'Should I choose sheer, blackout or layered curtains?', answer: 'The right composition depends on privacy, daylight, room use and the atmosphere you want across morning, evening and night.' },
  { question: 'How do I choose between eyelet and pleated curtains?', answer: 'Eyelets give a relaxed, even wave; pleats feel more tailored and formal. The choice follows the character of the room and how often the curtains move.' },
  { question: 'Can curtains make a room appear taller?', answer: 'Full-height curtains and carefully planned track placement can strengthen the vertical proportion and create a calmer architectural line.' },
  { question: 'How is curtain fullness determined?', answer: 'Fullness is set by the heading style, fabric weight and how generous you want the folds to appear when drawn.' },
  { question: 'Do you provide professional measurement guidance?', answer: 'Yes. Openings are measured on site so drop, width and stack-back are resolved before fabric is made up.' },
  { question: 'What is considered during installation?', answer: 'Mounting surface, track alignment, smooth operation and the final dressing of folds are all checked before handover.' },
];

export default function Curtains() {
  const [fabric, setFabric] = useState(0);

  return (
    <>
      <Hero
        video="curtains"
        eyebrow="Curtain atelier"
        title="Where Fabric Meets Feeling."
        text="Discover thoughtfully selected curtains that bring softness, privacy, proportion, and character to every room."
        actions={
          <Button variant="ivory" href="#curtain-types" blockOnMobile className="curtains-hero__cta">
            Explore Curtain Options
          </Button>
        }
      />

      {/* Introduction */}
      <section className="section curtains-intro">
        <div className="split" style={vars({ '--split-gap': '90px' })}>
          <div className="split__copy split__copy--fixed" style={vars({ '--copy-w': '500px' })}>
            <SectionIntro
              eyebrow="An artful expression"
              title="Light, Privacy and Proportion—Beautifully Balanced."
              text="Curtains do more than dress a window. Their height changes a room’s scale, their texture softens its architecture, and their layers shape how the day moves through it."
              width={500}
            />
            <p className="body">
              We explore fabric, fall, fullness and function together, creating a window composition that feels integral
              to the interior.
            </p>
            <Button href="#curtain-types">Explore Curtain Options</Button>
          </div>
          <div
            className="editorial-pair curtains-intro__pair"
            style={vars({ '--main-w': '69.6%', '--detail-w': '30.4%', '--main-h': '100%', '--detail-h': '52%' })}
          >
            <div className="editorial-pair__main">
              <img src={asset('home/curtains.webp')} alt="Full-height linen curtains framing a bright window" loading="lazy" />
            </div>
            <div className="editorial-pair__detail curtains-intro__detail">
              <img src={a('fabric-fold-detail.webp')} alt="Close-up of soft curtain fabric folds" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Curtain types */}
      <section id="curtain-types" className="section bg-white section-stack" style={vars({ '--stack-gap': '60px' })}>
        <SectionIntro
          eyebrow="Curtain collection"
          title="Choose the Feeling Before the Fabric"
          text="Each curtain type answers a different balance of daylight, privacy and visual weight."
        />
        <div className="grid" style={vars({ '--cols': 3, '--gap': '20px' })}>
          {types.map((t) => (
            <ImageCard
              key={t.title}
              image={t.image}
              imageAlt={`${t.title} in a styled room`}
              imageHeight={540}
              mobileImageHeight={380}
              rounded
              gap={15}
              title={t.title}
              text={t.text}
              linkLabel={'Explore curtain style  ↗'}
              to={routes.consultation}
            />
          ))}
        </div>
        <div className="grid" style={vars({ '--cols': 2, '--gap': '24px' })}>
          {headings.map((h) => (
            <article key={h.title} className="curtains-heading">
              <Media src={h.image} alt={`${h.title} heading detail`} height={260} mobileHeight={240} width={290} rounded />
              <div className="curtains-heading__copy">
                <h3 className="card__title" style={{ fontSize: 34 }}>
                  {h.title}
                </h3>
                <p className="card__text" style={{ lineHeight: 1.7 }}>
                  {h.text}
                </p>
                <span className="text-link">{'View styling notes  ↗'}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Room styling */}
      <section className="section section-stack" style={vars({ '--stack-gap': '62px' })}>
        <SectionIntro
          eyebrow="Curtains by room"
          title="Style the Window Around the Life of the Room"
          text="The best composition responds to what the room needs to feel like, hour by hour."
        />
        <div className="curtains-room">
          <Media src={a('editorial-image-5.webp')} alt="Living room with layered sheers and drapery" rounded className="curtains-room__image" />
          <div className="curtains-room__copy">
            <p className="service-tag">Living room styling</p>
            <h3 className="curtains-room__title">Let Daylight Become Part of the Interior.</h3>
            <p className="body">
              Layered sheers and drapery can soften large openings, frame views and give generous rooms a more intimate
              rhythm.
            </p>
            <Button to={routes.consultation}>Explore Curtain Options</Button>
          </div>
        </div>
        <div className="curtains-room curtains-room--reverse">
          <div className="curtains-room__copy">
            <p className="service-tag">Bedroom styling</p>
            <h3 className="curtains-room__title">Quiet the Light. Soften the Room.</h3>
            <p className="body">
              A considered blackout layer supports privacy and rest, while sheers keep the room calm and softly lit
              through the day.
            </p>
            <Button to={routes.consultation}>Discuss Bedroom Curtains</Button>
          </div>
          <Media src={a('editorial-image-6.webp')} alt="Bedroom with blackout curtains and soft sheers" rounded className="curtains-room__image" />
        </div>
      </section>

      {/* Contemporary window treatments */}
      <section className="band" style={vars({ '--band-h': '740px' })}>
        <div className="band__panel bg-navy tone-dark" style={vars({ '--panel-w': '560px', '--panel-pad': '100px 68px 90px 72px' })}>
          <SectionIntro
            eyebrow="Contemporary window treatments"
            title="A Cleaner Line. A Softer Edge."
            text="Track placement, full-height drops and restrained palettes help curtains feel architectural and current."
            width={420}
          />
          <InfoList items={treatments} />
        </div>
        <Media src={a('contemporary-treatment.webp')} alt="Ceiling-mounted wall-to-wall drapery in a contemporary room" rounded className="band__media" />
      </section>

      {/* Fabric exploration */}
      <section className="section bg-beige section-stack" style={vars({ '--stack-gap': '58px' })}>
        <div className="intro-row">
          <SectionIntro
            eyebrow="Fabric & texture exploration"
            title="Begin with How You Want the Room to Feel"
            text="A visual showcase of weave, weight and light response—not a commerce selector."
          />
          <p className="intro-row__aside curtains-fabric__note">
            Fabric-inspired visual selector · For design exploration only · Final material guidance happens through
            consultation.
          </p>
        </div>
        <div className="curtains-fabrics" role="radiogroup" aria-label="Fabric mood">
          {fabrics.map((f, i) => (
            <button
              key={f.name}
              type="button"
              role="radio"
              aria-checked={fabric === i}
              className={`curtains-fabric ${fabric === i ? 'is-active' : ''}`}
              onClick={() => setFabric(i)}
            >
              <span className="curtains-fabric__swatch">
                <img src={f.image} alt="" loading="lazy" />
              </span>
              <span className="curtains-fabric__heading">
                <span className="curtains-fabric__name">{f.name}</span>
                {fabric === i && <span className="curtains-fabric__focus">IN FOCUS</span>}
              </span>
              <span className="curtains-fabric__mood">{f.mood}</span>
            </button>
          ))}
        </div>
        <div className="grid" style={vars({ '--cols': 3, '--gap': '18px' })}>
          <Media src={a('sheer-weave.webp')} alt="Sheer weave catching daylight" height={260} mobileHeight={240} />
          <Media src={a('drape-fold.webp')} alt="Weighted drape fold" height={260} mobileHeight={240} />
          <Media src={a('layered-textiles.webp')} alt="Layered curtain textiles" height={260} mobileHeight={240} />
        </div>
      </section>

      {/* Measurement guidance */}
      <section className="section">
        <div className="split" style={vars({ '--split-gap': '88px' })}>
          <figure className="curtains-diagram" aria-label="Illustrative curtain measurement diagram">
            <p className="service-tag">Curtain measurement guidance</p>
            <div className="curtains-diagram__window">
              <span className="curtains-diagram__drop">↕ Finished drop</span>
              <div className="curtains-diagram__opening">
                <span>← Track / rod width →</span>
                <span className="curtains-diagram__label">Window opening</span>
                <span className="curtains-diagram__floor">Floor relationship</span>
              </div>
            </div>
            <figcaption className="form-note">
              Illustrative guidance only. Professional measurement considers mounting position, stack-back, fullness,
              floor level and hardware.
            </figcaption>
          </figure>
          <div className="split__copy" style={{ gap: 30 }}>
            <SectionIntro
              eyebrow="Curtain measurement guidance"
              title="The Fall Begins with Precision"
              text="Accurate measurement protects the intended proportion, fullness and finished relationship to the floor."
            />
            <InfoList items={measurement} />
          </div>
        </div>
      </section>

      {/* Installation process */}
      <section className="section bg-navy tone-dark section-stack" style={vars({ '--stack-gap': '58px' })}>
        <SectionIntro
          eyebrow="Professional installation process"
          title="A Considered Finish, from Track to Fold"
          text="The design is completed through careful fitting, alignment and final dressing."
        />
        <InfoList items={installation} layout="row" />
        <Media src={a('curtain-installation.webp')} alt="Curtains being dressed after installation" height={470} mobileHeight={300} rounded />
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="aside-layout" style={vars({ '--aside-col': '390px', '--aside-gap': '100px' })}>
          <SectionIntro
            eyebrow="Questions, considered"
            title="Curtain FAQ"
            text="Helpful starting points before a design consultation."
            width={390}
          />
          <Accordion items={faq} defaultOpen={[0, 2]} />
        </div>
      </section>

      <ConsultationCallout
        title="Let the Right Fabric Transform the Way the Room Feels."
        text="Explore sheers, blackout layers, headings and textures with guidance shaped around your windows."
      />
    </>
  );
}
