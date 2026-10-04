# wallvish

Website for **Wallvish Décor** — customized & standard wallpapers, curtains, window blinds, wooden and vinyl flooring.

Built with React, TypeScript and Vite.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where things live

- `src/data/site.ts` — contact details, WhatsApp number, social links, routes
- `src/data/chatbot.ts` — website assistant questions and answers
- `src/pages/` — one file per page
- `src/assets/videos/` — hero videos (replace a file with the same name to change a page's video)

## Checks

```bash
node --experimental-strip-types src/data/chatbot.test.ts
node --experimental-strip-types src/data/enquiry.test.ts
```
