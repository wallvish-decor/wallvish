import { ServicePage, type ServiceData } from '../components/ServicePage';
import { asset } from '../data/assets';

const a = (f: string) => asset(`standard-wallpapers/${f}`);

const data: ServiceData = {
  name: 'Standard Wallpapers',
  hero: {
    title: ['Timeless Patterns.', 'Beautifully Considered Spaces.'],
    text: 'A curated language of pattern, texture and tone—selected to sit naturally with the architecture, light and life of each room.',
  },
  overview: {
    interior: asset('home/living-room.webp'),
    detail: asset('home/material-detail.webp'),
    eyebrow: 'A considered edit',
    title: ['Pattern With Purpose.', 'Character Without Noise.'],
    text: 'Standard wallpaper becomes deeply personal when scale, colour and placement are understood in relation to the room. Our edit moves from quiet linens to expressive botanicals, always guided by balance.',
  },
  collections: [
    {
      eyebrow: 'Quiet foundations',
      title: 'Calm, Tactile, Enduring.',
      text: 'Restrained patterns create depth through close tonal relationships, subtle repeat and touchable surface.',
      stories: [
        { title: 'Minimal & Contemporary', text: 'Soft geometry, open repeats and nuanced colour allow art, joinery and furniture to remain the focal point.', tag: 'Quiet rhythm · considered scale', image: a('image.webp'), height: 560 },
        { title: 'Textured & Linen', text: 'Woven-look and mineral surfaces give walls a gentle, tactile dimension that changes beautifully through the day.', tag: 'Tactile depth · diffused light', image: a('image-1.webp'), height: 420 },
      ],
    },
    {
      eyebrow: 'Natural expression',
      title: 'Rooms With a Sense of Life.',
      text: 'Botanical and geometric directions bring energy when their scale and placement respond to the architecture.',
      stories: [
        { title: 'Botanical & Nature', text: 'Layered foliage, drawn florals and painterly landscapes can soften clean-lined rooms or create an immersive focal wall.', tag: 'Organic movement · immersive detail', image: asset('home/custom-wallpaper.webp'), height: 420 },
        { title: 'Geometric', text: 'Ordered repeats and softened angles introduce structure without turning the room into a graphic statement.', tag: 'Measured repeat · architectural balance', image: a('image-3.webp'), height: 560 },
        { title: 'Modern Abstract', text: 'Gesture, tonal wash and oversized composition bring the spontaneity of art to the wall.', tag: 'Painterly form · expressive calm', image: a('image-4.webp'), height: 420 },
      ],
    },
    {
      eyebrow: 'Refined atmosphere',
      title: 'A More Formal Point of View.',
      text: 'Metallic details and classic motifs bring a polished cadence to dining, reception and intimate rooms.',
      stories: [
        { title: 'Luxury Metallic Accents', text: 'A controlled glint catches directional light, adding depth at particular moments rather than constant shine.', tag: 'Soft lustre · directional light', image: a('image-5.webp'), height: 560 },
        { title: 'Classic & Elegant', text: 'Damask-inspired and heritage motifs are rebalanced through contemporary palettes and generous negative space.', tag: 'Heritage motif · modern restraint', image: a('image-6.webp'), height: 420 },
      ],
    },
  ],
  feature: {
    eyebrow: 'Material and finish',
    title: ['The Surface Changes', 'With the Light.'],
    text: 'The right finish depends on more than appearance. Room use, natural light, wall condition and desired tactility all shape the edit.',
    image: a('feature-image.webp'),
    details: [
      { title: 'Matte Printed Surfaces', text: 'A quiet, low-reflection finish that lets line, colour and artwork read clearly.' },
      { title: 'Embossed Texture', text: 'Subtle relief brings depth and can help a broad wall feel more architectural.' },
      { title: 'Soft Metallic Detail', text: 'A restrained reflective note considered in relation to daylight and evening illumination.' },
      { title: 'Woven-Look Finish', text: 'Fine directional texture introduces warmth without a dominant repeat.' },
    ],
  },
  applications: {
    eyebrow: 'Wallpaper by room',
    title: ['A Different Role', 'In Every Space.'],
    text: 'The same pattern behaves differently across a bedroom, living room or hallway. We consider viewing distance, furniture placement and the pace of the room.',
    rows: [
      [
        { tag: 'Shared spaces', title: 'Living Rooms', text: 'Anchor the principal seating composition or wrap the room in a low-contrast texture for continuity.', image: a('image-7.webp'), height: 410 },
        { tag: 'Restful spaces', title: 'Bedrooms', text: 'A calm surface behind the bed can soften acoustics visually and create a composed, restful atmosphere.', image: a('image-8.webp'), height: 520 },
        { tag: 'Gathering spaces', title: 'Dining Rooms', text: 'Scale and subtle lustre can make evening light feel more layered and occasions more intimate.', image: a('image-9.webp'), height: 410 },
      ],
      [
        { tag: 'Transitional spaces', title: 'Entrances & Hallways', text: 'A considered repeat can create rhythm along circulation and set the character of the interior from the first view.', image: a('image-1-0.webp'), height: 360 },
      ],
    ],
  },
  gallery: ['gallery-image.webp', 'gallery-image-1.webp', 'gallery-image-2.webp', 'gallery-image-3.webp', 'gallery-image-4.webp'].map(a),
  processTitle: ['From First Edit', 'to Final Alignment.'],
  steps: [
    { title: 'Room Conversation', text: 'We understand the room, its light, furniture and intended feeling.' },
    { title: 'Curated Direction', text: 'A focused group of patterns, scales and colourways is brought together.' },
    { title: 'Sample in Place', text: 'Finishes are considered in the room across daylight and evening light.' },
    { title: 'Measure & Plan', text: 'Wall dimensions, joins and focal alignments are carefully mapped.' },
    { title: 'Install', text: 'The chosen design is positioned and finished with close attention to repeat.' },
  ],
  faq: [
    { question: 'How do we choose the right pattern scale?', answer: 'We consider wall width, viewing distance, furniture proportions and how much visual movement the room can comfortably hold.' },
    { question: 'Can wallpaper work across all four walls?', answer: 'Yes—quieter textures and tonal patterns often suit a full wrap, while more expressive designs usually work best as a focal wall.' },
    { question: 'How are wall conditions assessed before installation?', answer: 'Surfaces are reviewed for evenness, moisture and previous finishes so any preparation can be planned before the paper is hung.' },
    { question: 'Can you coordinate wallpaper with curtains and flooring?', answer: 'Yes. Pattern, fabric and floor tone are edited together so the room reads as one considered palette.' },
    { question: 'What should I prepare for a design consultation?', answer: 'Photographs of the room, approximate wall dimensions and any references you are drawn to are a helpful starting point.' },
  ],
};

export default function StandardWallpapers() {
  return <ServicePage data={data} />;
}
