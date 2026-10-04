/**
 * Website assistant knowledge base. Each entry is shown as a suggested question and matched against typed messages
 * by keyword. Edit answers here; keep them factual (no prices or promises the studio hasn't confirmed).
 */

export type ChatAction = { label: string; to?: string; href?: string; kind?: 'whatsapp' | 'call' | 'link' };

export type ChatEntry = {
  id: string;
  question: string;
  /** Single words match word prefixes ("install" matches "installation"); phrases match anywhere in the message. */
  keywords: string[];
  answer: string;
  actions?: ChatAction[];
};

type Links = { booking: string; mapsHref: string; contactPage: string; customWallpaper: string; curtains: string; blinds: string; wooden: string; vinyl: string; collections: string };
type Details = { address: string; hours: string; phone: string; email: string };

export function buildKnowledgeBase(links: Links, d: Details): ChatEntry[] {
  return [
    {
      id: 'services',
      question: 'What services do you offer?',
      keywords: ['service', 'offer', 'provide', 'solution', 'product', 'what do you do', 'what do you sell'],
      answer:
        'We offer six décor solutions: customized wallpapers, standard wallpapers, curtains, window blinds, wooden flooring and vinyl flooring—with design guidance, measurement and installation.',
      actions: [{ label: 'Explore our solutions', to: links.collections }],
    },
    {
      id: 'book',
      question: 'How do I book an appointment?',
      keywords: ['book', 'appointment', 'consultation', 'consult', 'schedule', 'site visit', 'meet', 'slot'],
      answer:
        'You can book a design consultation using our appointment form—choose a site visit, phone or WhatsApp consultation. Our team will confirm a time with you.',
      actions: [{ label: 'Book an Appointment', to: links.booking }],
    },
    {
      id: 'location',
      question: 'Where is your studio?',
      keywords: ['where', 'location', 'locate', 'address', 'studio', 'office', 'direction', 'map', 'showroom', 'visit'],
      answer: `Our studio is at ${d.address}. We’re open ${d.hours}.`,
      actions: [{ label: 'Get Directions', href: links.mapsHref }],
    },
    {
      id: 'hours',
      question: 'What are your working hours?',
      keywords: ['hour', 'timing', 'open', 'close', 'closed', 'sunday', 'working', 'what time'],
      answer: `We’re open ${d.hours}. You can message us on WhatsApp any time and we’ll reply during working hours.`,
    },
    {
      id: 'custom-wallpaper',
      question: 'Can I get wallpaper made from my own photo?',
      keywords: ['own photo', 'my photo', 'my image', 'photograph', 'custom', 'customize', 'customise', 'personal', 'mural', 'artwork', 'print'],
      answer:
        'Yes. Customized wallpaper can be created from your own photograph, artwork or idea, then scaled to your exact wall. Share your reference and wall size and we’ll guide you on suitability.',
      actions: [{ label: 'Customized Wallpaper', to: links.customWallpaper }],
    },
    {
      id: 'installation',
      question: 'Do you handle measurement and installation?',
      keywords: ['install', 'fitting', 'fix', 'measure', 'measurement', 'site', 'labour', 'labor'],
      answer:
        'Yes—measurement and installation are part of our process. We measure on site, plan the details, and our specialists install and finish the work. Scope is confirmed for your site and materials.',
      actions: [{ label: 'Book an Appointment', to: links.booking }],
    },
    {
      id: 'price',
      question: 'How much does it cost?',
      keywords: ['price', 'cost', 'rate', 'charge', 'quote', 'quotation', 'budget', 'expensive', 'cheap', 'how much', 'per sq', 'estimate'],
      answer:
        'Pricing depends on the material, size, design and installation scope. Share your room details and preferences and our team will prepare a quotation for you.',
      actions: [{ label: 'Get a quote on WhatsApp', kind: 'whatsapp' }],
    },
    {
      id: 'commercial',
      question: 'Do you work on offices and commercial spaces?',
      keywords: ['office', 'commercial', 'shop', 'store', 'hotel', 'restaurant', 'cafe', 'clinic', 'business', 'workspace'],
      answer:
        'Yes. Along with homes, we work on offices, studios, reception areas and other commercial interiors.',
      actions: [{ label: 'Book an Appointment', to: links.booking }],
    },
    {
      id: 'timeline',
      question: 'How long does a project take?',
      keywords: ['how long', 'timeline', 'duration', 'days', 'weeks', 'delivery', 'deliver', 'when can', 'time take'],
      answer:
        'Timelines depend on the product, quantities and whether items are made to order. Our team will share a clear timeline once your selection and measurements are confirmed.',
    },
    {
      id: 'window',
      question: 'Should I choose curtains or blinds?',
      keywords: ['curtain', 'blind', 'blackout', 'sheer', 'drape', 'window', 'roller', 'roman', 'zebra'],
      answer:
        'Curtains add softness and layered light control; blinds give a cleaner, more architectural look. Many rooms use both. We’ll recommend the right mix for your windows, privacy and light.',
      actions: [
        { label: 'Curtains', to: links.curtains },
        { label: 'Window Blinds', to: links.blinds },
      ],
    },
    {
      id: 'flooring',
      question: 'Wooden or vinyl flooring—which suits me?',
      keywords: ['floor', 'wood', 'wooden', 'vinyl', 'laminate', 'oak', 'tile'],
      answer:
        'Wooden flooring brings natural warmth and grain; vinyl offers wood- or stone-look finishes with practical, easy care. Room use and existing floors help decide—we’ll guide you.',
      actions: [
        { label: 'Wooden Flooring', to: links.wooden },
        { label: 'Vinyl Flooring', to: links.vinyl },
      ],
    },
    {
      id: 'contact',
      question: 'How can I contact you?',
      keywords: ['contact', 'phone', 'call', 'number', 'email', 'mail', 'reach', 'whatsapp'],
      answer: `Call us on ${d.phone}, email ${d.email}, or chat with us on WhatsApp.`,
      actions: [
        { label: 'Call now', kind: 'call' },
        { label: 'Contact page', to: links.contactPage },
      ],
    },
  ];
}

export type Intent = { type: 'answer'; entry: ChatEntry } | { type: 'agent' } | { type: 'greeting' } | { type: 'thanks' } | { type: 'unknown' };

const AGENT = ['agent', 'human', 'person', 'executive', 'representative', 'someone', 'staff', 'team', 'talk to', 'speak to', 'connect me', 'call me', 'call back', 'callback'];
const GREETING = ['hi', 'hii', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening'];
const THANKS = ['thanks', 'thank', 'thx', 'ok thanks', 'great', 'cool'];

const words = (text: string) => text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);

function score(keywords: string[], text: string, tokens: string[]): number {
  let s = 0;
  for (const k of keywords) {
    if (k.includes(' ')) s += text.includes(k) ? 2 : 0;
    else if (tokens.some((t) => t.startsWith(k))) s += 1;
  }
  return s;
}

/** Decide how to respond to a typed message. */
export function matchIntent(message: string, kb: ChatEntry[]): Intent {
  const text = ` ${words(message).join(' ')} `;
  const tokens = words(message);
  if (!tokens.length) return { type: 'unknown' };
  if (score(AGENT, text, tokens) > 0) return { type: 'agent' };

  let best: ChatEntry | null = null;
  let bestScore = 0;
  for (const entry of kb) {
    const s = score(entry.keywords, text, tokens);
    if (s > bestScore) [best, bestScore] = [entry, s];
  }
  if (best) return { type: 'answer', entry: best };
  if (tokens.length <= 3 && tokens.some((t) => GREETING.includes(t))) return { type: 'greeting' };
  if (tokens.some((t) => THANKS.includes(t))) return { type: 'thanks' };
  return { type: 'unknown' };
}
