import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, ButtonGroup } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { Hero, ScrollIndicator } from '../components/Hero';
import { Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { asset } from '../data/assets';
import { routes } from '../data/site';
import './OurProjects.css';

type Project = { title: string; sector: 'Residential' | 'Commercial'; room: string; solutions: string[]; image: string; height: number };

const p = (n: number) => asset(`our-projects/project-${n}.webp`);

// Order follows the design's three columns (3 · 2 · 2).
export const projects: Project[] = [
  { title: 'Bespoke Botanical Bedroom', sector: 'Residential', room: 'Bedroom', solutions: ['Customized Wallpaper', 'Curtains'], image: p(1), height: 570 },
  { title: 'The Collected Dining Room', sector: 'Residential', room: 'Dining', solutions: ['Standard Wallpapers', 'Wooden Flooring'], image: p(2), height: 430 },
  { title: 'A Restrained Reception', sector: 'Commercial', room: 'Reception', solutions: ['Vinyl Flooring', 'Customized Wallpaper'], image: p(3), height: 590 },
  { title: 'A Quiet Oak Residence', sector: 'Residential', room: 'Living', solutions: ['Wooden Flooring', 'Window Blinds'], image: p(4), height: 450 },
  { title: 'Mineral Calm Studio', sector: 'Commercial', room: 'Studio', solutions: ['Vinyl Flooring', 'Window Blinds'], image: p(5), height: 520 },
  { title: 'Softly Framed Light', sector: 'Residential', room: 'Bedroom', solutions: ['Curtains', 'Window Blinds'], image: p(6), height: 610 },
  { title: 'Garden Room Rhythm', sector: 'Residential', room: 'Lounge', solutions: ['Standard Wallpapers', 'Curtains'], image: p(7), height: 460 },
];

const filters: { label: string; match: (p: Project) => boolean }[] = [
  { label: 'All Projects', match: () => true },
  ...['Customized Wallpaper', 'Standard Wallpapers', 'Curtains', 'Window Blinds', 'Wooden Flooring', 'Vinyl Flooring'].map((s) => ({
    label: s === 'Customized Wallpaper' ? 'Customized Wallpapers' : s,
    match: (p: Project) => p.solutions.includes(s),
  })),
  { label: 'Residential', match: (p) => p.sector === 'Residential' },
  { label: 'Commercial', match: (p) => p.sector === 'Commercial' },
];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <Media src={project.image} alt={`${project.title} — illustrative ${project.room.toLowerCase()} concept`} height={project.height} mobileHeight={380} padding={16}>
        <span className="concept-label">Illustrative concept</span>
      </Media>
      <div className="project__caption">
        <div className="project__info">
          <h3 className="project__title">{project.title}</h3>
          <p className="project__sector">
            {project.sector} · {project.room}
          </p>
          <p className="project__solutions">{project.solutions.join(' · ')}</p>
        </div>
        <Link to={routes.projectDetail} className="text-link" aria-label={`View project: ${project.title}`}>
          View Project ↗
        </Link>
      </div>
    </article>
  );
}

export default function OurProjects() {
  const [active, setActive] = useState(0);
  const visible = projects.filter(filters[active].match);

  return (
    <>
      <Hero
        video="our-projects"
        eyebrow="Wallvish Décor · Project concepts"
        marker={<span className="projects-hero__marker">Illustrative concept</span>}
        title="Every Space Has a Story."
        text="An editorial collection of illustrative interior directions showing how surface, light and material can shape a room. Genuine completed work will replace these concepts when provided."
        height={700}
        copyWidth={820}
        paddingTop={64}
        overlay={[0.85, 0.4, 0.09, 58]}
        actions={
          <ButtonGroup>
            <Button variant="ivory" to={routes.consultation} blockOnMobile>
              Begin a Conversation
            </Button>
            <Button variant="outline" href="#portfolio" blockOnMobile>
              Explore the Details
            </Button>
          </ButtonGroup>
        }
      />
      <ScrollIndicator label="Explore illustrative concepts" />

      <section id="portfolio" className="section projects-intro">
        <SectionIntro
          eyebrow="Selected directions"
          title={['Spaces, Materials,', 'Distinctive Stories.']}
          text="Use the filters to explore the kind of room or décor solution you are considering. Every entry below is visibly presented as an illustrative concept—not verified customer work."
        />
        <div className="projects-filters" role="group" aria-label="Filter projects">
          {filters.map((f, i) => (
            <button
              key={f.label}
              type="button"
              className={`projects-filter ${active === i ? 'is-active' : ''}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="projects-grid" aria-live="polite">
        {visible.length ? (
          visible.map((p) => <ProjectCard key={p.title} project={p} />)
        ) : (
          <p className="lead">No concepts in this category yet.</p>
        )}
      </section>

      <section className="projects-note bg-beige">
        <p className="eyebrow">About this portfolio</p>
        <p className="projects-note__text">
          These images are illustrative concepts to communicate design possibility. They do not represent verified
          WALLVISH DÉCOR customer projects.
        </p>
      </section>

      <ConsultationCallout
        title="Let’s Begin With Your Space."
        text="Share your room, practical needs and point of view. We’ll help shape the materials, mood and next steps around your space."
        secondary="enquiry"
      />
    </>
  );
}
