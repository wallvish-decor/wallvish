import { ServicePage, type ServiceData } from '../components/ServicePage';
import { asset } from '../data/assets';

const a = (f: string) => asset(`vinyl-flooring/${f}`);

const data: ServiceData = {
  name: 'Vinyl Flooring',
  hero: {
    title: ['Versatile Surfaces.', 'Beautifully Reimagined.'],
    text: 'A refined flooring direction that brings convincing material expression and practical ease to contemporary residential and commercial interiors.',
  },
  overview: {
    interior: a('interior.webp'),
    detail: a('material-detail.webp'),
    eyebrow: 'Refined versatility',
    title: ['Practical by Nature.', 'Considered by Design.'],
    text: 'Vinyl flooring can support demanding rooms without slipping into a generic finish. The right tone, scale, texture and laying direction create a coherent architectural surface.',
  },
  collections: [
    {
      eyebrow: 'Material expression',
      title: ['Familiar Character,', 'Reinterpreted.'],
      text: 'Wood and stone references are selected for credible scale, quiet variation and a surface quality that works with the architecture.',
      stories: [
        { title: 'Wood-Look Finishes', text: 'Balanced grain, muted knots and natural tonal movement bring warmth without an overly repeated appearance.', tag: 'Warm grain · quiet variation', image: a('image.webp'), height: 560 },
        { title: 'Stone-Look Finishes', text: 'Mineral tones and restrained veining create a calm base for kitchens, entries and contemporary shared spaces.', tag: 'Mineral calm · broad format', image: a('image-1.webp'), height: 420 },
      ],
    },
    {
      eyebrow: 'Across different settings',
      title: 'A Surface That Adapts.',
      text: 'The material direction changes with the pace, scale and visual identity of each interior.',
      stories: [
        { title: 'Modern Residential Applications', text: 'A cohesive finish can flow through kitchens, living spaces and circulation while remaining easy to live with.', tag: 'Residential continuity', image: a('image-2.webp'), height: 420 },
        { title: 'Commercial Applications', text: 'Considered texture and pattern scale bring composure to offices, studios and guest-facing spaces.', tag: 'Commercial composure', image: a('image-3.webp'), height: 560 },
      ],
    },
  ],
  feature: {
    eyebrow: 'Material characteristics',
    title: ['Designed Around', 'How the Room Lives.'],
    text: 'Selection considers the way the space is used, cleaned and experienced—alongside colour, pattern scale, surface texture and transitions.',
    image: a('feature-image.webp'),
    details: [
      { title: 'Surface Expression', text: 'Matte texture and controlled variation help the material feel visually settled.' },
      { title: 'Room Suitability', text: 'The selection responds to expected use and the practical needs of the space.' },
      { title: 'Format and Direction', text: 'Plank or tile proportion is aligned with sightlines, room scale and furniture.' },
      { title: 'Transitions', text: 'Edges and junctions are planned so adjoining rooms read as one considered interior.' },
    ],
  },
  applications: {
    eyebrow: 'Residential and commercial',
    title: ['A Cohesive Ground', 'for Everyday Life.'],
    text: 'Different settings ask for different visual weight. We edit the material so it supports the room without becoming a retail-style feature.',
    rows: [
      [
        { tag: 'Residential applications', title: 'Open-Plan Homes', text: 'A continuous wood-look direction can give shared spaces warmth and visual order.', image: a('image-4.webp'), height: 410 },
        { tag: 'Residential applications', title: 'Kitchens & Entries', text: 'Stone-look surfaces bring mineral calm to active areas and connect easily with cabinetry.', image: a('image-5.webp'), height: 520 },
        { tag: 'Commercial applications', title: 'Workplace Interiors', text: 'Muted, broad surfaces support concentration and a coherent professional atmosphere.', image: a('image-6.webp'), height: 410 },
      ],
      [
        { tag: 'Commercial applications', title: 'Guest-Facing Spaces', text: 'Material character can help define reception, meeting and hospitality-adjacent zones.', image: a('image-7.webp'), height: 360 },
      ],
    ],
  },
  gallery: ['gallery-image.webp', 'gallery-image-1.webp', 'gallery-image-2.webp', 'gallery-image-3.webp', 'gallery-image-4.webp'].map(a),
  processTitle: ['Planned for the Room.', 'Resolved at Every Edge.'],
  steps: [
    { title: 'Discover', text: 'We understand the setting, expected use, preferred mood and adjoining materials.' },
    { title: 'Curate', text: 'Wood-look or stone-look directions are edited for tone, scale and texture.' },
    { title: 'Assess', text: 'The floor area, transitions and existing conditions are reviewed.' },
    { title: 'Plan', text: 'Laying direction, junctions and material distribution are mapped.' },
    { title: 'Install', text: 'The surface is fitted and finished with attention to alignment and edges.' },
  ],
  care: [
    { title: 'Routine Care', text: 'Use a gentle cleaning approach appropriate to the chosen material and room.' },
    { title: 'Entrance Protection', text: 'Thoughtful mat placement helps manage tracked-in grit in busy thresholds.' },
    { title: 'Furniture Movement', text: 'Protective contact points support the surface beneath frequently moved pieces.' },
    { title: 'Material-Specific Guidance', text: 'Follow the care information supplied for the selected finish and installation context.' },
  ],
  faq: [
    { question: 'How do wood-look and stone-look directions change a room?', answer: 'Wood references usually introduce visual warmth and continuity; stone references bring a quieter mineral field. We compare each with the architecture and furnishings.' },
    { question: 'Can one finish flow through several rooms?', answer: 'Yes. A single finish across connected rooms reduces visual breaks and makes the interior feel larger and calmer.' },
    { question: 'How do you avoid an overly repeated appearance?', answer: 'We select finishes with enough natural variation and plan the layout so similar planks or tiles are not grouped together.' },
    { question: 'What is assessed before installation?', answer: 'The subfloor’s level and condition, moisture, thresholds and transitions to adjoining materials are reviewed first.' },
    { question: 'How is maintenance guidance provided?', answer: 'Care information specific to the selected product is shared once the floor is installed.' },
  ],
};

export default function VinylFlooring() {
  return <ServicePage data={data} />;
}
