import livingRoomImg from '../assets/home/living-room.webp';
import materialDetailImg from '../assets/home/material-detail.webp';
import customWallpaperImg from '../assets/home/custom-wallpaper.webp';
import curtainsImg from '../assets/home/curtains.webp';
import windowBlindsImg from '../assets/home/window-blinds.webp';
import woodenFlooringImg from '../assets/home/wooden-flooring.webp';
import vinylFlooringImg from '../assets/home/vinyl-flooring.webp';
import beforeImg from '../assets/home/before.webp';
import fabricFoldsImg from '../assets/home/fabric-folds.webp';
import concept1 from '../assets/home/concept-1.webp';
import concept2 from '../assets/home/concept-2.webp';
import concept3 from '../assets/home/concept-3.webp';
import concept4 from '../assets/home/concept-4.webp';
import concept5 from '../assets/home/concept-5.webp';
import { Button, ButtonGroup } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { Hero, ScrollIndicator } from '../components/Hero';
import { InfoList } from '../components/InfoList';
import { ImageCard, Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { booking, routes } from '../data/site';
import './Home.css';

const dominantSolutions = [
  {
    title: 'Customized Wallpapers',
    text: 'Made-to-measure wall art shaped from your ideas, imagery and the architecture of the room.',
    image: customWallpaperImg,
    alt: 'Living room with a panoramic custom landscape mural behind a soft sofa',
    to: routes.customWallpaper,
  },
  {
    title: 'Curtains',
    text: 'Full-height fabric compositions that balance softness, privacy, light and proportion.',
    image: curtainsImg,
    alt: 'Full-height linen curtains framing a bright window',
    to: routes.curtains,
  },
];

const supportingSolutions = [
  {
    title: 'Standard Wallpapers',
    text: 'A considered edit of patterns, textures and colours for expressive surfaces.',
    image: materialDetailImg,
    alt: 'Close-up of textured wallpaper and woven fabric',
    to: routes.standardWallpapers,
  },
  {
    title: 'Window Blinds',
    text: 'Precise, contemporary light control tailored to each opening.',
    image: windowBlindsImg,
    alt: 'Neutral roman blinds filtering daylight in a calm room',
    to: routes.blinds,
  },
  {
    title: 'Wooden Flooring',
    text: 'Natural warmth, texture and visual continuity for grounded interiors.',
    image: woodenFlooringImg,
    alt: 'Warm oak plank flooring in a living space',
    to: routes.woodenFlooring,
  },
  {
    title: 'Vinyl Flooring',
    text: 'Versatile, practical surfaces with a refined material expression.',
    image: vinylFlooringImg,
    alt: 'Stone-look vinyl flooring in a contemporary interior',
    to: routes.vinylFlooring,
  },
];

const capabilities = [
  { title: 'Bespoke Wall Murals', text: 'Architectural scenes created for the exact scale and sightlines of a room.' },
  { title: 'Personalized Designs', text: 'Original visual directions developed from references, preferences and mood.' },
  { title: 'Statement Feature Walls', text: 'One purposeful surface that anchors the entire interior.' },
];

const curtainStyles = ['Sheer', 'Blackout', 'Layered', 'Contemporary Drapery'];

const experience = [
  { title: 'Discover', text: 'We listen to your space, preferences and practical needs.' },
  { title: 'Curate', text: 'Materials, tones and directions are edited with intention.' },
  { title: 'Measure & Plan', text: 'Every surface and opening is considered precisely.' },
  { title: 'Transform', text: 'Specialist installation brings the design together.' },
  { title: 'Experience', text: 'Your room settles into a character that feels truly yours.' },
];

const conceptRows = [
  [
    { title: 'Botanical calm', image: concept1, height: 470, alt: 'Bedroom with a soft botanical wall mural' },
    { title: 'Softly layered light', image: concept2, height: 560, alt: 'Layered sheer and lined curtains in a sunlit room' },
    { title: 'Quiet geometry', image: concept3, height: 430, alt: 'Dining room with a subtle geometric wallpaper' },
  ],
  [
    { title: 'Grounded in oak', image: concept4, height: 390, alt: 'Living room with wide oak flooring' },
    { title: 'A room of wonder', image: concept5, height: 390, alt: "Child's bedroom with an imaginative mural" },
  ],
];

const reasons = [
  { title: 'Personalized Design Guidance', text: 'Recommendations shaped around your room and your way of living.' },
  { title: 'Curated Material Selections', text: 'A focused edit that makes choice feel clear rather than overwhelming.' },
  { title: 'Customization Possibilities', text: 'Scale, artwork, fabric and finish can respond to your specific vision.' },
  { title: 'Professional Measurement', text: 'Dimensions and proportions are verified before execution.' },
  { title: 'Experienced Installation', text: 'Specialist attention supports a clean, considered finish.' },
  { title: 'Attention to Every Detail', text: 'Alignment, fall, edges and transitions are treated as design decisions.' },
];

export default function Home() {
  return (
    <>
      <Hero
        video="home"
        eyebrow="Wallvish Décor · Interior styling"
        title={['Spaces That Speak.', 'Stories That Stay.']}
        text="Thoughtfully curated wallpapers, curtains, blinds, and flooring that transform everyday interiors into extraordinary spaces."
        actions={
          <ButtonGroup>
            <Button variant="ivory" to={routes.story} blockOnMobile>
              Explore Our World
            </Button>
            <Button variant="outline" to={booking.href} blockOnMobile>
              {booking.label}
            </Button>
          </ButtonGroup>
        }
      />
      <ScrollIndicator label="Scroll to discover" />

      {/* Beyond decoration */}
      <section className="section home-intro">
        <div className="split">
          <div className="editorial-pair">
            <div className="editorial-pair__main">
              <img src={livingRoomImg} alt="Sunlit living room with a curved sofa and textured walls" loading="lazy" />
            </div>
            <div className="editorial-pair__detail">
              <img src={materialDetailImg} alt="Detail of woven fabric and textured wallpaper" loading="lazy" />
            </div>
          </div>
          <div className="split__copy">
            <SectionIntro
              eyebrow="Our point of view"
              title={['Beyond Decoration.', 'A More Personal Way to Design.']}
              text="Every space has a character waiting to emerge. At Wallvish Décor, we bring together thoughtful design, beautiful materials, and precise execution to create interiors that feel unmistakably yours."
              width={500}
            />
            <Button to={routes.story}>Discover Wallvish</Button>
          </div>
        </div>
      </section>

      {/* Signature collections */}
      <section id="signature-collections" className="section bg-white section-stack" style={vars({ '--stack-gap': '64px' })}>
        <SectionIntro
          eyebrow="Signature collections"
          title="Designed Around the Way You Live"
          text="Six complementary ways to bring character, comfort and continuity to every room."
        />
        <div className="grid" style={vars({ '--cols': 2, '--gap': '24px' })}>
          {dominantSolutions.map((s) => (
            <ImageCard
              key={s.title}
              image={s.image}
              imageAlt={s.alt}
              imageHeight={510}
              mobileImageHeight={340}
              title={s.title}
              text={s.text}
              linkLabel={'Explore Solution  ↗'}
              to={s.to}
            />
          ))}
        </div>
        <div className="grid" style={vars({ '--cols': 4, '--gap': '20px' })}>
          {supportingSolutions.map((s) => (
            <ImageCard
              key={s.title}
              image={s.image}
              imageAlt={s.alt}
              imageHeight={310}
              mobileImageHeight={260}
              title={s.title}
              text={s.text}
              linkLabel={'Explore Solution  ↗'}
              to={s.to}
            />
          ))}
        </div>
      </section>

      {/* Custom wallpaper feature */}
      <section className="band home-feature" style={vars({ '--band-h': '820px' })}>
        <div className="band__panel bg-navy tone-dark" style={vars({ '--panel-gap': '42px' })}>
          <SectionIntro
            eyebrow="Customized wallpaper"
            title={['Your Imagination.', 'Our Canvas.']}
            text="A wall can hold a landscape, a memory or a composition imagined only for you. We translate inspiration into an immersive, correctly scaled surface."
            width={440}
          />
          <InfoList items={capabilities} />
          <Button variant="ivory" to={routes.customWallpaper}>
            Discover Custom Wallpaper
          </Button>
        </div>
        <div className="band__media bg-beige home-feature__compare">
          <p className="home-feature__label">Before / after concept</p>
          <div className="comparison" style={vars({ '--cmp-h': '650px' })}>
            <Media src={beforeImg} alt="Before: a plain living room wall" padding={18}>
              <span className="comparison__label" style={{ color: 'var(--midnight)' }}>
                Before
              </span>
            </Media>
            <Media src={customWallpaperImg} alt="After: the same wall with a panoramic landscape mural" padding={18}>
              <span className="comparison__label" style={{ color: 'var(--white)' }}>
                After
              </span>
            </Media>
          </div>
        </div>
      </section>

      {/* Curtain atelier */}
      <section className="section section-stack" style={vars({ '--stack-gap': '52px' })}>
        <div className="intro-row">
          <SectionIntro
            eyebrow="Curtain atelier"
            title="An Artful Expression of Light and Fabric"
            text="Considered layers, precise drops and tactile fabrics bring calm rhythm to windows and rooms."
          />
          <Button to={routes.curtains}>Explore Curtain Styling</Button>
        </div>
        <div className="home-atelier">
          <Media
            src={curtainsImg}
            alt="Full-height drapery falling to the floor beside a tall window"
            rounded
            className="home-atelier__main"
          />
          <div className="home-atelier__side">
            <Media src={fabricFoldsImg} alt="Close-up of soft curtain fabric folds" rounded className="home-atelier__folds" />
            <ol className="style-strip">
              {curtainStyles.map((name, i) => (
                <li key={name} className="style-strip__item">
                  <span className="style-strip__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="style-strip__name">{name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* The Wallvish experience */}
      <section className="section bg-navy tone-dark section-stack">
        <SectionIntro
          eyebrow="The Wallvish experience"
          title={['Thoughtfully Designed.', 'Precisely Delivered.']}
          text="A calm, guided journey from the first conversation to the final reveal."
        />
        <InfoList items={experience} layout="row" />
      </section>

      {/* Project concepts */}
      <section className="section section-stack">
        <SectionIntro
          eyebrow="Project showcase"
          title={['Real Spaces.', 'Distinctive Stories.']}
          text="Visual directions that show how materials, light and proportion can work together. Each image is an illustrative concept—not completed customer work."
        />
        {conceptRows.map((row, r) => (
          <div key={r} className="grid" style={vars({ '--cols': row.length, '--gap': '18px' })}>
            {row.map((c) => (
              <article key={c.title} className="concept">
                <Media src={c.image} alt={c.alt} height={c.height} mobileHeight={340}>
                  <span className="media__label">Illustrative concept</span>
                </Media>
                <div className="concept__caption">
                  <h3 className="concept__title">{c.title}</h3>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>

      {/* Why Wallvish */}
      <section className="section bg-beige">
        <div className="aside-layout">
          <SectionIntro
            eyebrow="Why Wallvish"
            title={['More Than Materials.', 'A Complete Design Experience.']}
            text="The difference lies in how every decision is connected—from first edit to final alignment."
            width={480}
          />
          <InfoList items={reasons} />
        </div>
      </section>

      <ConsultationCallout
        title="Your Space Deserves a Thoughtful Beginning."
        text="Share your vision with us. We’ll help shape the materials, mood and next steps around your space."
        overlay={0.78}
      />
    </>
  );
}
