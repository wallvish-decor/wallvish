import { ServicePage, type ServiceData } from '../components/ServicePage';
import { asset } from '../data/assets';

const a = (f: string) => asset(`window-blinds/${f}`);

const data: ServiceData = {
  name: 'Window Blinds',
  hero: {
    title: ['Control the Light.', 'Define the Mood.'],
    text: 'Precisely tailored blinds that frame architecture, temper daylight and support privacy without interrupting the calm of the room.',
  },
  overview: {
    interior: a('interior.webp'),
    detail: a('material-detail.webp'),
    eyebrow: 'Light, edited',
    title: 'A Quiet Architectural Layer.',
    text: 'Blinds should feel integrated with the opening, not added to it. We consider stack, drop, daylight direction, privacy and the visual relationship between window, wall and furnishing.',
  },
  collections: [
    {
      eyebrow: 'Blind types · visual study',
      title: 'Four Ways to Shape Daylight.',
      text: 'Refined architectural elevations explain how each blind sits at the window—clear, calm and intentionally non-technical.',
      stories: [
        { title: 'Roller Blinds', text: 'A clean plane with minimal visual interruption, suited to contemporary windows and layered curtain schemes.', tag: 'Compact profile · clean plane', image: a('image.webp'), height: 560 },
        { title: 'Zebra Blinds', text: 'Alternating sheer and opaque bands offer nuanced control while keeping the overall expression crisp.', tag: 'Layered bands · variable light', image: a('image-1.webp'), height: 420 },
      ],
    },
    {
      eyebrow: 'Blind types · visual study',
      title: 'Soft Fold or Vertical Rhythm.',
      text: 'A blind can echo softness or reinforce the geometry of an opening, depending on fabric and format.',
      stories: [
        { title: 'Roman Blinds', text: 'Tailored horizontal folds add measured softness and sit beautifully with upholstered, layered interiors.', tag: 'Tailored folds · gentle volume', image: a('image-2.webp'), height: 420 },
        { title: 'Vertical Blinds', text: 'Controlled vertical lines suit broad openings, offering flexible screening and a composed architectural cadence.', tag: 'Broad openings · directional control', image: a('image-3.webp'), height: 560 },
      ],
    },
    {
      eyebrow: 'Light and privacy',
      title: 'From Soft Glow to Seclusion.',
      text: 'Opacity is selected around orientation, neighbouring views, room use and the atmosphere you want at different times of day.',
      stories: [
        { title: 'Light Filtering', text: 'Translucent textiles diffuse glare and soften contrast while preserving a gentle sense of daylight.', tag: 'Diffused light · visual comfort', image: a('image-4.webp'), height: 560 },
        { title: 'Privacy Solutions', text: 'Layered or more opaque options screen direct views while retaining a balanced relationship with the window.', tag: 'Screened views · composed atmosphere', image: a('image-5.webp'), height: 420 },
      ],
    },
  ],
  feature: {
    eyebrow: 'Fabric and mechanism',
    title: ['Performance, Made', 'Visually Quiet.'],
    text: 'The mechanism, edge detail and fabric are considered as one composition so operation feels intuitive and appearance remains calm.',
    image: a('feature-image.webp'),
    details: [
      { title: 'Sheer Weaves', text: 'Diffuse daylight and soften glare while keeping a light, open quality.' },
      { title: 'Dim-Out Textiles', text: 'Reduce brightness where comfort and visual rest are priorities.' },
      { title: 'Architectural Neutrals', text: 'Warm whites, mineral tones and grounded colours integrate with walls and joinery.' },
      { title: 'Discreet Hardware', text: 'Tracks, cassettes and controls are selected to sit quietly within the opening.' },
    ],
  },
  applications: {
    eyebrow: 'Where blinds work',
    title: ['Tailored to the Rhythm', 'of the Room.'],
    text: 'Residential comfort and workplace concentration ask different things of daylight. Each solution responds to use, orientation and the character of the architecture.',
    rows: [
      [
        { tag: 'Residential applications', title: 'Residential Living', text: 'Layered control supports changing daylight, television glare, privacy and relaxed evening atmosphere.', image: a('image-6.webp'), height: 410 },
        { tag: 'Residential applications', title: 'Bedrooms', text: 'A combination of soft filtered daylight and stronger evening screening creates a more restful room.', image: a('image-7.webp'), height: 520 },
        { tag: 'Residential applications', title: 'Home Workspaces', text: 'Controlled brightness helps reduce screen glare without making the room feel closed.', image: a('image-8.webp'), height: 410 },
      ],
      [
        { tag: 'Commercial applications', title: 'Office Applications', text: 'Broad windows are planned for consistent visual comfort, flexible screening and a coherent façade rhythm.', image: a('image-9.webp'), height: 360 },
      ],
    ],
  },
  gallery: ['gallery-image.webp', 'gallery-image-1.webp', 'gallery-image-2.webp', 'gallery-image-3.webp', 'gallery-image-4.webp'].map(a),
  processTitle: ['Measured Precisely.', 'Installed Quietly.'],
  steps: [
    { title: 'Discover', text: 'We discuss the room, privacy needs, daily routines and preferred atmosphere.' },
    { title: 'Curate', text: 'Blind type, fabric density, tone and hardware are edited into a clear direction.' },
    { title: 'Measure', text: 'Each opening, reveal and adjacent surface is assessed with precision.' },
    { title: 'Plan', text: 'Stacking, control position and installation details are agreed before fitting.' },
    { title: 'Install', text: 'Blinds are fitted, aligned and reviewed in relation to the window and room.' },
  ],
  faq: [
    { question: 'Which blind type gives the most flexible light control?', answer: 'The best fit depends on window scale, room use and how privacy changes through the day. We compare suitable options during consultation.' },
    { question: 'Can blinds be layered with curtains?', answer: 'Yes. A blind handles daily light control while curtains add softness and depth; both are planned together so stack and hardware sit cleanly.' },
    { question: 'How do you approach very wide windows?', answer: 'Wide openings may be divided into aligned panels or use vertical formats, keeping operation easy and the façade rhythm consistent.' },
    { question: 'What is considered during measurement?', answer: 'Reveal depth, frame condition, handles, adjacent walls and the preferred inside or outside fit are all recorded.' },
    { question: 'Can one material direction work across home and office spaces?', answer: 'Often, yes—a shared palette can be adapted in opacity and format to suit each room’s use.' },
  ],
};

export default function WindowBlinds() {
  return <ServicePage data={data} />;
}
