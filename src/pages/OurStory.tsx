import editorialImg from '../assets/our-story/editorial-image.webp';
import materialImg from '../assets/home/material-detail.webp';
import studioLibraryImg from '../assets/our-story/studio-material-library.webp';
import founderImg from '../assets/our-story/image-placeholder.webp';
import teamImg from '../assets/our-story/image-placeholder-1.webp';
import approachImg from '../assets/our-story/editorial-image-1.webp';
import wallpaperDetailImg from '../assets/home/custom-wallpaper.webp';
import fabricDetailImg from '../assets/home/curtains.webp';
import humanCraftImg from '../assets/home/wooden-flooring.webp';
import curtainCloseUpImg from '../assets/our-story/curtain-close-up.webp';
import { Button } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { Hero } from '../components/Hero';
import { InfoList } from '../components/InfoList';
import { Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { routes } from '../data/site';
import './OurStory.css';

const team = [
  { label: 'Founder image placeholder', name: '[Approved founder name and role]', image: founderImg },
  { label: 'Design team image placeholder', name: '[Approved team introduction]', image: teamImg },
  { label: 'Installation team image placeholder', name: '[Approved specialist introduction]', image: teamImg },
];

const approach = [
  { title: 'Listen Before We Curate', text: 'Preferences and practical needs give every recommendation its direction.' },
  { title: 'Balance the Composition', text: 'Pattern, texture, scale and colour are edited as one visual system.' },
  { title: 'Plan for the Real Space', text: 'Measurement and installation are considered from the start, not after the design.' },
];

const expertise = [
  { title: 'Customized Wallpaper', text: 'Original murals and personalized artwork scaled to your wall.' },
  { title: 'Standard Wallpapers', text: 'Curated patterns and textures for a refined surface language.' },
  { title: 'Curtains', text: 'Sheer, blackout and layered drapery composed around light.' },
  { title: 'Window Blinds', text: 'Architectural privacy and daylight control for varied windows.' },
  { title: 'Wooden Flooring', text: 'Warm, natural tones that ground the room with continuity.' },
  { title: 'Vinyl Flooring', text: 'Practical, versatile surfaces with a contemporary finish.' },
];

const differences = [
  { title: 'A Personal Starting Point', text: 'Your routines, references and existing interior become the brief.' },
  { title: 'A Curated Edit', text: 'We narrow possibilities into combinations that feel coherent and clear.' },
  { title: 'Material in Context', text: 'Samples are read against light, scale and neighbouring surfaces.' },
  { title: 'Precision Behind the Beauty', text: 'Sizing, joins, drops and installation planning support the visual idea.' },
];

export default function OurStory() {
  return (
    <>
      <Hero
        video="our-story"
        eyebrow="Our story"
        title="Creating Spaces That Feel Like You."
        text="A thoughtful point of view on materials, light and the deeply personal character of home."
        actions={
          <Button variant="ivory" to={routes.consultation} blockOnMobile className="story-hero__cta">
            Begin Your Conversation
          </Button>
        }
      />

      {/* Our philosophy */}
      <section className="section story-philosophy">
        <div className="split" style={vars({ '--split-gap': '94px' })}>
          <div className="split__copy split__copy--fixed" style={vars({ '--copy-w': '520px' })}>
            <SectionIntro
              eyebrow="Our philosophy"
              title={['Beautiful Rooms Begin with', 'How They Should Feel.']}
              text="We see décor as a language of atmosphere. Texture softens a room. Pattern gives it memory. Fabric changes the way daylight enters. Our role is to bring those choices into one clear, personal expression."
              width={520}
            />
            <p className="body">
              Instead of starting with products, we begin with the life of the room: how it is used, where the eye
              rests, what needs to feel quieter, warmer or more alive.
            </p>
          </div>
          <div
            className="editorial-pair story-philosophy__pair"
            style={vars({ '--main-w': '76%', '--detail-w': '36.6%', '--main-h': '100%', '--detail-h': '50%' })}
          >
            <div className="editorial-pair__main">
              <img src={editorialImg} alt="Living space with natural plaster walls and linen upholstery" loading="lazy" />
            </div>
            <div className="editorial-pair__detail">
              <img src={materialImg} alt="Close-up of woven fabric on a textured surface" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* The story behind Wallvish */}
      <section className="band bg-beige" style={vars({ '--band-h': '680px' })}>
        <Media
          src={studioLibraryImg}
          alt="Studio material library with wallpaper and fabric samples"
          rounded
          className="story-library"
        />
        <div className="story-narrative">
          <SectionIntro
            eyebrow="The story behind Wallvish"
            title="An Evolving Practice of Thoughtful Décor."
            text="[Editable narrative placeholder: describe what inspired Wallvish Décor, the studio’s point of view and the needs it set out to serve. Add approved names, dates and milestones here.]"
            width={560}
          />
          <p className="body">
            [Editable narrative placeholder: share how the studio’s approach to wallpaper, curtains, blinds and flooring
            developed. Keep this section grounded in verified brand history.]
          </p>
          <Button to={routes.contact}>Talk to Our Studio</Button>
        </div>
      </section>

      {/* People behind the studio */}
      <section className="section section-stack" style={vars({ '--stack-gap': '54px' })}>
        <SectionIntro
          eyebrow="The people behind the studio"
          title="A Human Eye Behind Every Detail"
          text="Introduce the people and perspectives that shape each consultation using approved team information."
        />
        <div className="grid" style={vars({ '--cols': 3, '--gap': '22px' })}>
          {team.map((m) => (
            <article key={m.label} className="card" style={{ gap: 14 }}>
              <Media src={m.image} alt="" height={430} mobileHeight={360} padding={18} className="story-placeholder">
                <span className="media__label">{m.label}</span>
              </Media>
              <h3 className="concept__title">{m.name}</h3>
              <p className="card__text" style={{ fontSize: 12 }}>
                [Editable biography placeholder]
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Approach to interior styling */}
      <section className="section bg-navy tone-dark">
        <div className="split" style={vars({ '--split-gap': '80px' })}>
          <div className="story-approach__imagery">
            <Media
              src={approachImg}
              alt="Interior composed with layered wallpaper, drapery and timber"
              height={410}
              mobileHeight={300}
              rounded
            />
            <div className="story-approach__details">
              <Media src={wallpaperDetailImg} alt="Detail of a landscape wallpaper mural" height={210} mobileHeight={160} rounded />
              <Media src={fabricDetailImg} alt="Detail of full-height curtain fabric" height={210} mobileHeight={160} rounded />
            </div>
          </div>
          <div className="split__copy" style={{ gap: 34 }}>
            <SectionIntro
              eyebrow="Our approach to interior styling"
              title="See the Whole Room. Edit with Intention."
              text="We consider architecture, existing furniture, daylight, movement and mood before recommending a material. The result is layered but never crowded, expressive but always liveable."
              width={560}
            />
            <InfoList items={approach} />
          </div>
        </div>
      </section>

      {/* Our expertise */}
      <section className="section bg-white section-stack" style={vars({ '--stack-gap': '60px' })}>
        <SectionIntro
          eyebrow="Our expertise"
          title="Six Materials. One Considered Interior."
          text="Our décor solutions can work independently or as a connected palette across a room."
        />
        <InfoList items={expertise} layout="row" columns={3} gap={28} />
      </section>

      {/* What makes our experience different */}
      <section className="section bg-beige">
        <div className="aside-layout" style={vars({ '--aside-col': '460px' })}>
          <SectionIntro
            eyebrow="What makes our experience different"
            title="Guidance Without the Overwhelm"
            text="A restrained process gives you room to notice what truly belongs in the space."
            width={460}
          />
          <InfoList items={differences} />
        </div>
      </section>

      {/* Commitment to craftsmanship */}
      <section className="section section-stack" style={vars({ '--stack-gap': '54px' })}>
        <div className="intro-row">
          <SectionIntro
            eyebrow="Our commitment to craftsmanship"
            title="The Finish Is Part of the Design"
            text="Beautiful material deserves attentive preparation, alignment and handling."
          />
          <p className="intro-row__aside">
            From wallpaper edges to the fall of a curtain, the smallest decisions shape how complete a room feels.
          </p>
        </div>
        <div className="story-craft">
          <Media src={humanCraftImg} alt="Warm timber flooring laid with care" height={520} mobileHeight={340} rounded />
          <Media src={materialImg} alt="Close-up of a finished wall surface and fabric edge" height={390} mobileHeight={260} rounded />
          <Media src={curtainCloseUpImg} alt="Close-up of a curtain hem and pleats" height={610} mobileHeight={380} rounded />
        </div>
      </section>

      <ConsultationCallout
        title="Let’s Shape a Space That Feels Like You."
        text="Begin with a conversation about your room, your references and the atmosphere you want to create."
        overlay={0.78}
      />
    </>
  );
}
