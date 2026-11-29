import { routes } from './routes';

/**
 * Per-page <title>, meta description and canonical URL. Used in two places:
 * - vite.config.ts writes them into each page's prerendered HTML file at build time (what Googlebot/AdsBot see first);
 * - Layout updates them on client-side navigation.
 * Plain data only (no asset imports) so the Node build can read it.
 */
export const siteUrl = 'https://www.wallvishdecor.in';

export type PageMeta = { title: string; description: string };

type RoutePath = (typeof routes)[keyof typeof routes];

// Keyed by path so a new route without an entry is a type error.
export const pageMeta: Record<RoutePath, PageMeta> = {
  [routes.home]: {
    title: 'Wallvish Décor | Wallpapers, Curtains, Blinds & Flooring in Bangalore',
    description:
      'Wallvish Décor is a Bengaluru décor studio for customized and standard wallpapers, curtains, window blinds, wooden and vinyl flooring. Book a design consultation.',
  },
  [routes.story]: {
    title: 'Our Story | Wallvish Décor, Bangalore',
    description:
      'Meet Wallvish Décor, a Bengaluru interior décor studio bringing together wallpapers, curtains, blinds and flooring to create spaces that feel like you.',
  },
  [routes.customWallpaper]: {
    title: 'Customized Wallpaper in Bangalore | Wallvish Décor',
    description:
      'Made-to-measure customized wallpaper in Bengaluru. Turn your ideas, photographs and inspiration into personalized wall art, professionally installed by Wallvish Décor.',
  },
  [routes.standardWallpapers]: {
    title: 'Wallpapers in Bangalore | Wallvish Décor',
    description:
      'Curated wallpaper patterns, textures and tones for every room, with expert selection and professional installation in Bengaluru by Wallvish Décor.',
  },
  [routes.curtains]: {
    title: 'Curtains in Bangalore | Wallvish Décor',
    description:
      'Custom curtains and drapery in Bengaluru, shaped around light, privacy and proportion. Fabric selection, measurement and installation by Wallvish Décor.',
  },
  [routes.blinds]: {
    title: 'Window Blinds in Bangalore | Wallvish Décor',
    description:
      'Window blinds in Bengaluru for precise light control and privacy—roller, Roman, zebra and more, measured and installed by Wallvish Décor.',
  },
  [routes.woodenFlooring]: {
    title: 'Wooden Flooring in Bangalore | Wallvish Décor',
    description:
      'Wooden flooring in Bengaluru that brings natural warmth and continuity to your home. Material guidance, measurement and installation by Wallvish Décor.',
  },
  [routes.vinylFlooring]: {
    title: 'Vinyl Flooring in Bangalore | Wallvish Décor',
    description:
      'Versatile vinyl flooring in Bengaluru for practical, contemporary homes and workspaces, supplied and installed by Wallvish Décor.',
  },
  [routes.projects]: {
    title: 'Our Projects | Interior Décor Ideas | Wallvish Décor',
    description:
      'Explore interior décor directions from Wallvish Décor, Bengaluru—wallpaper, curtains, blinds and flooring ideas showing how surface, light and material shape a room.',
  },
  [routes.projectDetail]: {
    title: 'Bespoke Botanical Bedroom | Wallvish Décor',
    description:
      'A bespoke botanical bedroom concept by Wallvish Décor: customized wallpaper, layered curtains and considered materials creating an immersive, calm space.',
  },
  [routes.process]: {
    title: 'Our Process | Wallvish Décor, Bangalore',
    description:
      'How Wallvish Décor works, from first conversation to final finish: consultation, material selection, measurement and professional installation in Bengaluru.',
  },
  [routes.consultation]: {
    title: 'Book a Design Consultation | Wallvish Décor, Bangalore',
    description:
      'Book a design consultation with Wallvish Décor in Bengaluru—site visit, phone or WhatsApp. Tell us about your space and we’ll guide you on wallpaper, curtains, blinds and flooring.',
  },
  [routes.contact]: {
    title: 'Contact Wallvish Décor | Wallpaper Shop in Bangalore',
    description:
      'Contact Wallvish Décor, Banashankari, Bengaluru. Call +91 79752 29303, message us on WhatsApp or send an enquiry about wallpapers, curtains, blinds and flooring.',
  },
  [routes.faq]: {
    title: 'FAQ | Wallvish Décor, Bangalore',
    description:
      'Answers to common questions about Wallvish Décor’s wallpapers, curtains, blinds and flooring—consultations, measurement, installation and care.',
  },
  [routes.privacy]: {
    title: 'Privacy Policy | Wallvish Décor',
    description:
      'How Wallvish Décor collects and uses the details you share through our enquiry forms, WhatsApp and phone, and how to contact us about your data.',
  },
  [routes.terms]: {
    title: 'Terms & Conditions | Wallvish Décor',
    description: 'The terms and conditions for using the Wallvish Décor website and our décor consultation and installation services.',
  },
};

export const notFoundMeta: PageMeta = {
  title: 'Page Not Found | Wallvish Décor',
  description: 'The page you’re looking for doesn’t exist. Explore Wallvish Décor’s wallpapers, curtains, blinds and flooring in Bengaluru.',
};

export const canonicalUrl = (path: string) => siteUrl + (path === '/' ? '/' : path);
