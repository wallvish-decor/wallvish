// Run: node --experimental-strip-types src/data/enquiry.test.ts
import assert from 'node:assert/strict';
import { buildEnquiryMessage } from './enquiry.ts';

const msg = buildEnquiryMessage('consultation enquiry', [
  ['Full Name *', ' Asha Rao '],
  ['City', ''],
  ['Preferred Service *', 'Curtains'],
  ['', 'ignored'],
]);

assert.equal(
  msg,
  'Hi Wallvish Décor, I’d like to send a consultation enquiry.\n\n*Full Name:* Asha Rao\n*Preferred Service:* Curtains',
);
console.log('enquiry message: ok');
