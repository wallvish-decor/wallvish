// Run: node --experimental-strip-types src/data/chatbot.test.ts
import assert from 'node:assert/strict';
import { buildKnowledgeBase, matchIntent, type Intent } from './chatbot.ts';

const kb = buildKnowledgeBase(
  { booking: '/b', mapsHref: 'm', contactPage: '/c', customWallpaper: '/cw', curtains: '/cu', blinds: '/bl', wooden: '/w', vinyl: '/v', collections: '/' },
  { address: 'A', hours: 'H', phone: 'P', email: 'E' },
);
const id = (i: Intent) => (i.type === 'answer' ? i.entry.id : i.type);

const cases: [string, string][] = [
  ['Where is your showroom located?', 'location'],
  ['what are your timings on sunday', 'hours'],
  ['Can I print my own photo as wallpaper?', 'custom-wallpaper'],
  ['Do you do installation?', 'installation'],
  ['how much does vinyl flooring cost', 'price'],
  ['I want to book a site visit', 'book'],
  ['blackout curtains for bedroom', 'window'],
  ['I want to talk to a human', 'agent'],
  ['hello', 'greeting'],
  ['thanks!', 'thanks'],
  ['do you sell sofas', 'unknown'],
  ['   ', 'unknown'],
];
for (const [msg, expected] of cases) assert.equal(id(matchIntent(msg, kb)), expected, msg);
console.log(`chatbot intents: ${cases.length} ok`);
