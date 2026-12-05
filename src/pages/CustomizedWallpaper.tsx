import { Accordion } from '../components/Accordion';
import { FormSuccess, useEnquirySubmit } from '../components/Form';
import { Button } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { Hero } from '../components/Hero';
import { InfoList } from '../components/InfoList';
import { ImageCard, Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { asset } from '../data/assets';
import { routes } from '../data/site';
import { Link } from 'react-router-dom';
import './CustomizedWallpaper.css';

const a = (f: string) => asset(`customized-wallpaper/${f}`);

const featured = [
  { title: 'Bespoke Murals', text: 'Room-scale landscapes and scenes composed around architecture.', image: a('editorial-image.webp') },
  { title: 'Personalized Artwork', text: 'Photographs, drawings and meaningful imagery transformed for the wall.', image: a('editorial-image-1.webp') },
];

const directions = [
  { title: 'Nature-Inspired Designs', text: 'Botanical, forest and landscape narratives with immersive depth.', image: a('editorial-image-2.webp') },
  { title: 'Abstract & Contemporary Designs', text: 'Painterly gesture, geometry and layered colour for modern rooms.', image: a('editorial-image-3.webp') },
  { title: 'Children’s Room Themes', text: 'Imaginative, age-considered worlds designed with calm and wonder.', image: a('editorial-image-4.webp') },
];

const featureWall = [
  { title: 'Architectural Scale', text: 'Artwork proportion responds to wall width, height and key sightlines.' },
  { title: 'Balanced Presence', text: 'The wall is composed to support the interior, not compete with it.' },
];

const finishes = [
  { name: 'Soft matte', note: 'Quiet, diffuse character', color: '#d8c7b4' },
  { name: 'Textured', note: 'Tactile, dimensional surface', color: '#c9b79f' },
  { name: 'Subtle lustre', note: 'Gently responsive to light', color: '#b8c8c8' },
];

const process = [
  { title: 'Share', text: 'Tell us about the room, wall and references you are drawn to.' },
  { title: 'Interpret', text: 'We translate the inspiration into a suitable visual direction.' },
  { title: 'Compose', text: 'Artwork, crop, palette and scale are refined for the wall.' },
  { title: 'Confirm', text: 'Dimensions, material and the approved design direction are aligned.' },
  { title: 'Produce', text: 'The final wall covering is prepared to the required dimensions.' },
  { title: 'Install', text: 'The wall is prepared and the composition is carefully aligned.' },
];

const gallery = [
  [
    { title: 'A painterly horizon', image: a('image-6.webp'), height: 520 },
    { title: 'Botanical immersion', image: a('image-7.webp'), height: 650 },
    { title: 'Soft geometry', image: a('image-8.webp'), height: 430 },
  ],
  [
    { title: 'A child’s imagined forest', image: a('image-9.webp'), height: 410 },
    { title: 'Monochrome memory', image: a('image-1-0.webp'), height: 410 },
  ],
];

const faq = [
  { question: 'Can I use my own photograph or artwork?', answer: 'Yes. Bring the image or idea to the enquiry and the studio can discuss suitability, composition and the information needed for the intended wall size.' },
  { question: 'How is the artwork sized for my wall?', answer: 'The wall is measured and the artwork is cropped and scaled so focal points sit comfortably around furniture, doors and sightlines.' },
  { question: 'Can the colours be adapted to my room?', answer: 'Yes. Palette adjustments are part of the composition stage so the wall sits naturally with your existing interior.' },
  { question: 'Which material or finish should I choose?', answer: 'Material direction is considered in relation to the selected artwork, room light, wall condition and how the space is used.' },
  { question: 'What information should I share at the start?', answer: 'Room type, approximate wall dimensions, a few photographs of the space and any references or ideas you have in mind.' },
  { question: 'How does professional installation work?', answer: 'The wall is prepared, the panels are aligned to the agreed composition and joins are finished carefully.' },
];

function EnquiryForm() {
  const { sent, whatsappHref, onSubmit } = useEnquirySubmit('customized wallpaper design enquiry', 'wallpaper_enquiry');
  if (sent) return <FormSuccess whatsappHref={whatsappHref} />;

  return (
    <form className="cw-form" onSubmit={onSubmit}>
      <div className="field-row">
        <label className="field">
          <span className="field__label">Full name</span>
          <input className="field__control" name="name" placeholder="Your name" required autoComplete="name" />
        </label>
        <label className="field">
          <span className="field__label">Phone / WhatsApp</span>
          <input className="field__control" name="phone" type="tel" placeholder="Your number" required autoComplete="tel" />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span className="field__label">Email</span>
          <input className="field__control" name="email" type="email" placeholder="Your email" autoComplete="email" />
        </label>
        <label className="field">
          <span className="field__label">City</span>
          <input className="field__control" name="city" placeholder="Your city" autoComplete="address-level2" />
        </label>
      </div>
      <label className="field">
        <span className="field__label">Room and wall</span>
        <input className="field__control" name="room" placeholder="Room type and approximate wall dimensions" />
      </label>
      <label className="field" style={{ minHeight: 120 }}>
        <span className="field__label">Describe your concept</span>
        <textarea
          className="field__control"
          name="concept"
          rows={3}
          placeholder="Tell us about the mood, subject, colours or story you imagine"
        />
      </label>
      <fieldset className="field cw-form__question">
        <legend className="field__label">Do you have a reference image?</legend>
        <div className="choice-group">
          <label className="choice">
            <input type="radio" name="reference" value="Yes, I have a reference image" /> Yes, I have a reference image
          </label>
          <label className="choice">
            <input type="radio" name="reference" value="Not yet" /> Not yet
          </label>
        </div>
        <p className="form-note">
          Submitting opens WhatsApp with your details—you can attach reference images right in the chat. See our{' '}
          <Link to={routes.privacy} className="consent__link">
            Privacy Policy
          </Link>
          .
        </p>
      </fieldset>
      <Button type="submit" className="cw-form__submit">
        Send Design Enquiry
      </Button>
    </form>
  );
}

export default function CustomizedWallpaper() {
  return (
    <>
      <Hero
        video="customized-wallpaper"
        eyebrow="Customized wallpaper"
        title={['Not Just a Wallpaper.', 'A World of Your Own.']}
        text="Bring your ideas, inspirations, photographs, and design preferences to life through personalized wall art."
        actions={
          <Button variant="ivory" href="#share-inspiration" blockOnMobile className="cw-hero__cta">
            Discuss Your Custom Design
          </Button>
        }
      />

      {/* What is customized wallpaper */}
      <section className="section cw-definition">
        <div className="split" style={vars({ '--split-gap': '86px' })}>
          <div className="split__copy split__copy--fixed" style={vars({ '--copy-w': '510px' })}>
            <SectionIntro
              eyebrow="What is customized wallpaper?"
              title="A Surface Designed Only for This Wall."
              text="Customized wallpaper begins with your idea and ends at the exact dimensions of your room. Artwork, scale, crop, tone and material are considered together so the wall feels architectural—not applied."
              width={510}
            />
            <p className="body">
              Bring a photograph, a sketch, a mood, a favourite landscape or simply a feeling. Our design conversation
              shapes it into a composition suited to the room’s proportions and everyday life.
            </p>
            <Button href="#share-inspiration">Share Your Inspiration</Button>
          </div>
          <div
            className="editorial-pair cw-definition__pair"
            style={vars({ '--main-w': '71.25%', '--detail-w': '28.75%', '--main-h': '100%', '--detail-h': '47.7%' })}
          >
            <div className="editorial-pair__main">
              <img src={asset('home/custom-wallpaper.webp')} alt="Immersive landscape mural wrapping a living room wall" loading="lazy" />
            </div>
            <div className="editorial-pair__detail cw-definition__detail">
              <img src={a('surface-detail.webp')} alt="Close-up of the printed wallpaper surface" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Custom design directions */}
      <section className="section bg-white section-stack" style={vars({ '--stack-gap': '62px' })}>
        <SectionIntro
          eyebrow="Made personal"
          title="Five Ways to Begin Your Wall"
          text="Start with a visual direction, then make it unmistakably yours through scale, colour, crop and material."
        />
        {[featured, directions].map((row, r) => (
          <div key={r} className="grid" style={vars({ '--cols': row.length, '--gap': '20px' })}>
            {row.map((d) => (
              <ImageCard
                key={d.title}
                image={d.image}
                imageAlt={`${d.title} wallpaper direction`}
                imageHeight={r === 0 ? 550 : 370}
                mobileImageHeight={340}
                rounded
                gap={14}
                title={d.title}
                text={d.text}
                linkLabel={'Explore this direction  ↗'}
                to="#share-inspiration"
              />
            ))}
          </div>
        ))}
      </section>

      {/* Luxury feature walls */}
      <section className="band cw-feature-wall" style={vars({ '--band-h': '720px' })}>
        <Media src={a('feature-wall-image.webp')} alt="Luxury feature wall anchoring a living room" padding={26} className="band__media">
          <span className="media__label">Illustrative design concept</span>
        </Media>
        <div className="band__panel bg-navy tone-dark" style={vars({ '--panel-w': '520px', '--panel-pad': '105px 70px 90px' })}>
          <SectionIntro
            eyebrow="Luxury feature walls"
            title="One Wall Can Change the Entire Room."
            text="A considered feature wall creates focus without visual noise. We study the room’s arrival, furniture placement and viewing distance before setting scale and intensity."
            width={380}
          />
          <InfoList items={featureWall} />
        </div>
      </section>

      {/* Sizing and selection */}
      <section className="section">
        <div className="cw-sizing">
          <div className="cw-sizing__col">
            <SectionIntro
              eyebrow="Custom sizing & design guidance"
              title="Composed to the Millimetre"
              text="We help define the artwork crop, focal point and scale after reviewing the wall dimensions and room context."
              width={520}
            />
            <figure className="cw-diagram" aria-label="Illustrative wall sizing diagram">
              <span className="cw-diagram__width">{'←  WALL WIDTH  →'}</span>
              <div className="cw-diagram__safe">
                <span className="cw-diagram__focal">Artwork focal area</span>
                <span className="cw-diagram__floor">Floor / skirting / furniture relationship</span>
              </div>
            </figure>
          </div>
          <div className="cw-sizing__col">
            <SectionIntro
              eyebrow="Material and finish selection"
              title="The Right Finish Changes the Feeling"
              text="Texture, sheen and print character are selected for the artwork, light and practical needs of the room."
              width={520}
            />
            <ul className="cw-finishes">
              {finishes.map((f) => (
                <li key={f.name} className="cw-finish">
                  <span className="cw-finish__swatch" style={{ background: f.color }} />
                  <span className="cw-finish__name">{f.name}</span>
                  <span className="cw-finish__note">{f.note}</span>
                </li>
              ))}
            </ul>
            <p className="form-note" style={{ fontSize: 12, lineHeight: 1.7 }}>
              Final suitability is discussed during consultation in relation to the wall condition, room use and selected
              artwork.
            </p>
          </div>
        </div>
      </section>

      {/* Customization process */}
      <section className="section bg-beige section-stack" style={vars({ '--stack-gap': '58px' })}>
        <SectionIntro
          eyebrow="The customization process"
          title="From Inspiration to Immersive Wall"
          text="A guided sequence keeps the creative possibilities broad and the execution precise."
        />
        <InfoList items={process} layout="row" />
      </section>

      {/* Visual concept gallery */}
      <section className="section section-stack" style={vars({ '--stack-gap': '52px' })}>
        <SectionIntro
          eyebrow="Visual concept gallery"
          title="A Wall Can Take You Somewhere"
          text="Illustrative visual directions across rooms, moods and scales."
        />
        {gallery.map((row, r) => (
          <div key={r} className="grid" style={vars({ '--cols': row.length, '--gap': '18px', '--align': 'end' })}>
            {row.map((g) => (
              <article key={g.title} className="concept">
                <Media src={g.image} alt={`${g.title} — illustrative wallpaper concept`} height={g.height} mobileHeight={360}>
                  <span className="media__label">Illustrative concept</span>
                </Media>
                <h3 className="concept__title">{g.title}</h3>
              </article>
            ))}
          </div>
        ))}
      </section>

      {/* Before / after */}
      <section className="section bg-navy tone-dark section-stack" style={vars({ '--stack-gap': '48px' })}>
        <SectionIntro
          eyebrow="Before / after"
          title="From Blank Surface to Designed Atmosphere"
          text="The comparison keeps furniture, camera and daylight consistent to reveal the role of the wall alone."
        />
        <div className="comparison" style={vars({ '--cmp-pad': '20px' })}>
          {[
            { label: 'Before', image: a('comparison-state.webp'), alt: 'Before: the room with a plain wall' },
            { label: 'After', image: a('comparison-state-1.webp'), alt: 'After: the same room with a custom mural' },
          ].map((s) => (
            <Media key={s.label} src={s.image} alt={s.alt} padding={20}>
              <span className="comparison__label">{s.label}</span>
              <span className="comparison__note">Illustrative comparison</span>
            </Media>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="aside-layout" style={vars({ '--aside-col': '390px', '--aside-gap': '100px' })}>
          <SectionIntro eyebrow="Questions, considered" title="Customized Wallpaper FAQ" width={390} />
          <Accordion items={faq} defaultOpen={[0, 3]} />
        </div>
      </section>

      {/* Share your inspiration */}
      <section id="share-inspiration" className="section bg-beige">
        <div className="aside-layout" style={vars({ '--aside-col': '430px', '--aside-gap': '86px' })}>
          <div className="cw-form-intro">
            <SectionIntro
              eyebrow="Begin an enquiry"
              title="Share Your Inspiration"
              text="Tell us what you imagine for the wall. This is a design enquiry—our studio will continue the conversation with you."
              width={430}
            />
            <Media src={a('inspiration-table.webp')} alt="Inspiration images and samples laid out on a table" height={310} mobileHeight={240} rounded />
          </div>
          <EnquiryForm />
        </div>
      </section>

      <ConsultationCallout
        title="Let’s Turn Your Idea into a World of Its Own."
        text="Bring a reference, a photograph or simply a feeling. We’ll help you shape the next step."
      />
    </>
  );
}

