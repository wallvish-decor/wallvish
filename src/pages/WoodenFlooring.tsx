import { ServicePage, type ServiceData } from '../components/ServicePage';
import { asset } from '../data/assets';

const a = (f: string) => asset(`wooden-flooring/${f}`);

const data: ServiceData = {
  name: 'Wooden Flooring',
  hero: {
    title: 'Grounded in Natural Elegance.',
    text: 'Warm timber underfoot, selected for the way grain, light and furniture come together across the whole interior.',
  },
  overview: {
    interior: a('interior.webp'),
    detail: a('material-detail.webp'),
    eyebrow: 'Natural foundation',
    title: ['The Surface That Holds', 'the Whole Room.'],
    text: 'Wooden flooring brings continuity, tactility and warmth. We look beyond a sample to understand how plank tone, grain and direction will sit with daylight, joinery, upholstery and movement.',
  },
  collections: [
    {
      eyebrow: 'Tone and character',
      title: 'From Pale and Airy to Richly Grounded.',
      text: 'Tone is read alongside wall colour, furniture and the temperature of natural light—not as an isolated swatch.',
      stories: [
        { title: 'Light Oak Aesthetic', text: 'Pale, softly grained boards amplify daylight and bring a calm, open quality to contemporary interiors.', tag: 'Open grain · luminous tone', image: a('image.webp'), height: 560 },
        { title: 'Natural Wood Tones', text: 'Honeyed and mid-tone woods offer a more grounded warmth, balancing stone, fabric and painted joinery.', tag: 'Balanced warmth · tactile depth', image: a('image-1.webp'), height: 420 },
      ],
    },
    {
      eyebrow: 'Interior applications',
      title: ['Floor, Light and Furniture', 'in One Composition.'],
      text: 'Board direction, room proportions and furniture placement shape how the surface leads the eye.',
      stories: [
        { title: 'Contemporary Interior Applications', text: 'Long visual runs can connect open-plan areas while subtle grain prevents expansive floors from feeling flat.', tag: 'Continuity · architectural flow', image: a('image-2.webp'), height: 420 },
        { title: 'Bedroom Flooring', text: 'Wood introduces warmth and tactile calm beneath layered textiles, helping the bedroom feel settled and quiet.', tag: 'Warmth · restful texture', image: a('image-3.webp'), height: 560 },
        { title: 'Living Room Flooring', text: 'The floor becomes a calm field beneath seating, rugs and art, setting the tonal foundation for the whole room.', tag: 'Foundation · lived-in balance', image: a('image-4.webp'), height: 420 },
      ],
    },
  ],
  feature: {
    eyebrow: 'Material and finish selection',
    title: ['Grain You Can See.', 'Warmth You Can Feel.'],
    text: 'Samples are considered in real light and at useful scale, with attention to grain variation, surface sheen, plank proportion and the transitions to adjoining materials.',
    image: a('feature-image.webp'),
    details: [
      { title: 'Grain Character', text: 'From quiet, even movement to more expressive knots and natural variation.' },
      { title: 'Tone and Undertone', text: 'Read against walls, joinery and textiles to support one coherent palette.' },
      { title: 'Surface Finish', text: 'Lower-sheen finishes preserve tactile character and respond softly to daylight.' },
      { title: 'Plank Proportion', text: 'Width and length are considered in relation to room scale and sightlines.' },
    ],
  },
  applications: {
    eyebrow: 'Rooms in relationship',
    title: ['One Floor.', 'Many Moments of Light.'],
    text: 'A wooden floor can connect very different rooms while taking on a distinct expression in each—from bright shared spaces to quiet bedrooms.',
    rows: [
      [
        { tag: 'Shared spaces', title: 'Open Living', text: 'Continuous boards create visual calm across lounging, dining and circulation zones.', image: a('image-5.webp'), height: 410 },
        { tag: 'Private spaces', title: 'Quiet Bedrooms', text: 'Timber works with rugs and textiles to create warmth without visual heaviness.', image: a('image-6.webp'), height: 520 },
        { tag: 'Composition detail', title: 'Furniture & Grain', text: 'The movement of the timber is balanced with furniture silhouettes and rug placement.', image: a('image-7.webp'), height: 410 },
      ],
    ],
  },
  gallery: ['gallery-image.webp', 'gallery-image-1.webp', 'gallery-image-2.webp', 'gallery-image-3.webp', 'gallery-image-4.webp'].map(a),
  processTitle: ['A Grounded Path', 'to Installation.'],
  steps: [
    { title: 'Understand', text: 'We review room use, existing finishes, natural light and the desired mood.' },
    { title: 'Select', text: 'Tone, grain, plank proportion and finish are considered together.' },
    { title: 'Measure', text: 'Areas, thresholds, transitions and floor conditions are assessed.' },
    { title: 'Plan', text: 'Board direction, starting points and junctions are mapped before work begins.' },
    { title: 'Install', text: 'The surface is laid and detailed to support a calm, coherent final room.' },
  ],
  care: [
    { title: 'Everyday Cleaning', text: 'Use a gentle routine suited to the selected finish, avoiding excess moisture and abrasive tools.' },
    { title: 'Light and Movement', text: 'Rugs and furniture placement can be adjusted over time so the floor ages as evenly as the room allows.' },
    { title: 'Furniture Contact', text: 'Appropriate protective pads help chairs and movable pieces sit softly on the finished surface.' },
    { title: 'Seasonal Attention', text: 'Observe how the interior environment changes and follow material-specific guidance supplied with the selected finish.' },
  ],
  faq: [
    { question: 'How do I choose between light and natural oak tones?', answer: 'We read each tone with the room’s daylight, wall colour, furniture and adjoining surfaces before forming a recommendation.' },
    { question: 'How does plank direction affect the room?', answer: 'Boards laid along the main sightline tend to lengthen a room; direction is also set by light, entrances and how adjoining rooms connect.' },
    { question: 'Can wooden flooring connect open-plan spaces?', answer: 'Yes. A continuous floor is one of the most effective ways to make separate zones read as a single, calm interior.' },
    { question: 'What is reviewed before installation?', answer: 'Subfloor level and condition, thresholds, door clearances and transitions to other materials are all checked in advance.' },
    { question: 'How should the finished floor be cared for?', answer: 'Care depends on the finish selected; guidance specific to your floor is shared at handover.' },
  ],
};

export default function WoodenFlooring() {
  return <ServicePage data={data} />;
}
