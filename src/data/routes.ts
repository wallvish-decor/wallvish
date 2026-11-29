/** Every page path on the site. Kept free of asset imports so the build (vite.config.ts) can read it in Node. */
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
