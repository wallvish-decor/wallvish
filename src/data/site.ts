import customWallpaperImg from '../assets/home/custom-wallpaper.png';
import curtainsImg from '../assets/home/curtains.png';
import standardWallpapersImg from '../assets/home/material-detail.png';
import windowBlindsImg from '../assets/home/window-blinds.png';
import woodenFlooringImg from '../assets/home/wooden-flooring.png';
import vinylFlooringImg from '../assets/home/vinyl-flooring.png';

export const routes = {
  home: '/',
  story: '/our-story',
  customWallpaper: '/solutions/customized-wallpaper',
  standardWallpapers: '/solutions/standard-wallpapers',
  curtains: '/solutions/curtains',
  blinds: '/solutions/window-blinds',
  woodenFlooring: '/solutions/wooden-flooring',
  vinylFlooring: '/solutions/vinyl-flooring',
  projects: '/our-projects',
  projectDetail: '/our-projects/bespoke-botanical-bedroom',
  process: '/our-process',
  consultation: '/design-consultation',
  contact: '/contact',
  faq: '/faq',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
} as const;

/** Every appointment CTA lands directly on the booking form. */
export const booking = { label: 'Book an Appointment', href: `${routes.consultation}#enquiry` } as const;

const phoneDigits = '917975229303';

export const defaultWhatsappMessage = 'Hi Wallvish Décor, I’d like to know more about your décor solutions.';

/** Click-to-chat link to the studio's WhatsApp, with a prefilled message. */
export const whatsappLink = (message = defaultWhatsappMessage) =>
  `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;

/** Studio contact details (confirmed by the studio). */
export const contact = {
  phone: '+91 79752 29303',
  officePhone: '+91 82963 72402',
  email: 'wallvish@wallvishdecor.in',
  address:
    '1st Floor, WH6F+X4, Kanakapura Main Rd, opp. metro pillar no.46, Umarbagh Layout, Banashankari, Bengaluru, Karnataka 560111',
  hours: 'Mon – Sat · 9:30 AM – 6:00 PM',
  whatsapp: '+91 79752 29303',
  whatsappLabel: 'WhatsApp · +91 79752 29303',
  whatsappHref: whatsappLink(),
  phoneHref: `tel:+${phoneDigits}`,
  emailHref: 'mailto:wallvish@wallvishdecor.in',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Wallvish Decor, Kanakapura Main Rd, opp. metro pillar no.46, Banashankari, Bengaluru 560111'),
};

export const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/wallvish_decor' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100095701950667' },
  { name: 'YouTube', href: 'https://www.youtube.com/@Wallvish_Decor' },
  { name: 'Pinterest', href: 'https://www.pinterest.com/' },
] as const;

export type Solution = {
  name: string;
  to: string;
  image: string;
  /** Short description used in the header mega-menu */
  menuText: string;
};

export const solutions: Solution[] = [
  {
    name: 'Customized Wallpaper',
    to: routes.customWallpaper,
    image: customWallpaperImg,
    menuText: 'Personal stories translated into made-to-measure wall art.',
  },
  {
    name: 'Curtains',
    to: routes.curtains,
    image: curtainsImg,
    menuText: 'Full-height drapery shaped around light, privacy and proportion.',
  },
  {
    name: 'Standard Wallpapers',
    to: routes.standardWallpapers,
    image: standardWallpapersImg,
    menuText: 'Curated patterns, textures and tones for considered rooms.',
  },
  {
    name: 'Window Blinds',
    to: routes.blinds,
    image: windowBlindsImg,
    menuText: 'Precise light control with a quiet architectural presence.',
  },
  {
    name: 'Wooden Flooring',
    to: routes.woodenFlooring,
    image: woodenFlooringImg,
    menuText: 'Natural warmth and visual continuity underfoot.',
  },
  {
    name: 'Vinyl Flooring',
    to: routes.vinylFlooring,
    image: vinylFlooringImg,
    menuText: 'Versatile surfaces for practical, contemporary spaces.',
  },
];

/** Footer / drawer order of solutions */
export const solutionLinks = [
  { label: 'Customized Wallpaper', to: routes.customWallpaper },
  { label: 'Standard Wallpapers', to: routes.standardWallpapers },
  { label: 'Curtains', to: routes.curtains },
  { label: 'Window Blinds', to: routes.blinds },
  { label: 'Wooden Flooring', to: routes.woodenFlooring },
  { label: 'Vinyl Flooring', to: routes.vinylFlooring },
];

export const navLinks = [
  { label: 'Home', to: routes.home },
  { label: 'Our Story', to: routes.story },
  { label: 'Décor Solutions', to: '/solutions', isSolutions: true },
  { label: 'Our Projects', to: routes.projects },
  { label: 'Our Process', to: routes.process },
  { label: 'Design Consultation', to: routes.consultation },
  { label: 'Contact', to: routes.contact },
];
