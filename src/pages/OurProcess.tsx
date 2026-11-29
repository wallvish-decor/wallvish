import { Button, ButtonGroup } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { Hero, ScrollIndicator } from '../components/Hero';
import { pad } from '../components/InfoList';
import { Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { asset } from '../data/assets';
import { routes } from '../data/site';
import './OurProcess.css';

const a = (f: string) => asset(`our-process/${f}`);

const steps = [
  {
    title: 'Discover',
    text: 'We begin with the room: how it is used, where light arrives, what already belongs and how you want the space to feel.',
    expect: 'A calm conversation about your rooms, priorities, visual references and practical needs.',
    role: 'Listen closely, clarify the brief and identify the decisions that will shape the project.',
    image: a('step-1.webp'),
  },
  {
    title: 'Curate',
    text: 'A broad world of possibility is edited into a coherent group of patterns, fabrics, finishes and tones.',
    expect: 'A focused presentation that makes comparison clear without overwhelming you with options.',
    role: 'Connect colour, scale, tactility and suitability into one purposeful material direction.',
    image: a('step-2.webp'),
  },
  {
    title: 'Measure',
    text: 'Every wall, opening, threshold and transition is considered in relation to the chosen direction.',
    expect: 'A careful on-site review of dimensions, existing conditions and important alignments.',
    role: 'Verify the measurements and spatial details needed to plan the work responsibly.',
    image: a('step-3.webp'),
  },
  {
    title: 'Install',
    text: 'Materials are positioned, aligned and finished with close attention to the architecture around them.',
    expect: 'A clear installation plan, practical preparation guidance and considered activity in your space.',
    role: 'Coordinate the sequence and focus on joins, edges, fall, transitions and final alignment.',
    image: asset('home/wooden-flooring.webp'),
  },
  {
    title: 'Experience',
    text: 'The room settles into a new rhythm—light, pattern and material working together as intended.',
    expect: 'A final review of the completed composition and relevant care guidance for selected materials.',
    role: 'Walk through the result, answer practical questions and ensure the design reads as one whole.',
    image: a('step-5.webp'),
  },
];

const topics = [
  { title: 'Room Requirements', text: 'How the room is used, who uses it, what must remain and which practical needs matter most.' },
  { title: 'Design Preferences', text: 'Colours, references, atmosphere and the balance between quiet foundation and expressive detail.' },
  { title: 'Wallpaper Customization', text: 'Artwork direction, scale, focal walls and how a custom composition might respond to architecture.' },
  { title: 'Curtain Fabrics', text: 'Texture, fall, opacity, layering and the relationship between fabric and window proportions.' },
  { title: 'Measurements', text: 'Walls, openings, thresholds and the dimensions that shape quantities, repeat and alignment.' },
  { title: 'Material Suitability', text: 'How room use, light, existing conditions and care expectations influence the edit.' },
  { title: 'Installation Planning', text: 'Preparation, sequence, access, edge details and how different décor solutions meet.' },
];

export default function OurProcess() {
  return (
    <>
      <Hero
        video="our-process"
        eyebrow="The Wallvish experience"
        title={['From First Conversation', 'to Final Finish.']}
        text="A calm, guided service journey that connects your ideas, the character of the room and the details required to bring everything together."
        height={700}
        copyWidth={820}
        paddingTop={64}
        overlay={[0.85, 0.4, 0.09, 58]}
        actions={
          <ButtonGroup>
            <Button variant="ivory" to={routes.consultation} blockOnMobile>
              Begin a Conversation
            </Button>
            <Button variant="outline" href="#journey" blockOnMobile>
              Explore the Details
            </Button>
          </ButtonGroup>
        }
      />
      <ScrollIndicator label="Follow the journey" />

      <section id="journey" className="section process-intro">
        <div className="intro-row">
          <SectionIntro
            eyebrow="Five considered stages"
            title={['Clarity at Every', 'Point of the Journey.']}
            text="Each stage has a clear purpose. You understand what to expect, while our team keeps material, measurement and installation decisions connected."
            width={670}
          />
          <p className="process-intro__path">Discover → Curate → Measure → Install → Experience</p>
        </div>
      </section>

      <ol className="process-steps">
        {steps.map((s, i) => {
          const dark = i % 2 === 1;
          return (
            <li key={s.title} className={`process-step ${dark ? 'process-step--image-first' : ''}`}>
              <div className={`process-step__copy ${dark ? 'bg-navy tone-dark' : 'bg-ivory'}`}>
                <span className="info-item__num">{pad(i + 1)}</span>
                <h2 className="process-step__title">{s.title}</h2>
                <p className="lead">{s.text}</p>
                <dl className="process-step__details">
                  <div className="process-step__detail">
                    <dt className="service-tag">What you can expect</dt>
                    <dd className="info-item__text">{s.expect}</dd>
                  </div>
                  <div className="process-step__detail">
                    <dt className="service-tag">Wallvish team role</dt>
                    <dd className="info-item__text">{s.role}</dd>
                  </div>
                </dl>
              </div>
              <Media src={s.image} alt={`${s.title} stage of the Wallvish process`} className="process-step__image" />
            </li>
          );
        })}
      </ol>

      <section className="section bg-beige section-stack" style={{ gap: 60 }}>
        <div className="intro-row">
          <SectionIntro
            eyebrow="Prepare for the conversation"
            title="What to Expect During Your Consultation"
            text="Bring ideas, questions and whatever you know about the space. The first conversation is designed to organize possibility—not require finished decisions."
          />
          <p className="intro-row__aside">
            Helpful if available: room photographs, approximate dimensions, plans, material references and images that
            capture the atmosphere you respond to.
          </p>
        </div>
        <ol className="topic-list">
          {topics.map((t, i) => (
            <li key={t.title} className="topic">
              <span className="topic__num">{pad(i + 1)}</span>
              <h3 className="topic__title">{t.title}</h3>
              <p className="topic__text">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section process-closing">
        <div className="split" style={{ gap: 90 }}>
          <Media src={a('closing.webp')} alt="A finished, calm interior where every material feels resolved" height={540} mobileHeight={360} width={620} />
          <div className="split__copy">
            <SectionIntro
              eyebrow="The final perspective"
              title={['A Room That Feels', 'Resolved, Not Styled.']}
              text="The aim is not simply to add beautiful materials. It is to connect them so the room feels coherent, comfortable and distinctly yours."
              width={560}
            />
          </div>
        </div>
      </section>

      <ConsultationCallout
        title="Begin With a Thoughtful Conversation."
        text="Share your room, practical needs and point of view. We’ll help shape the materials, mood and next steps around your space."
        secondary="enquiry"
      />
    </>
  );
}
