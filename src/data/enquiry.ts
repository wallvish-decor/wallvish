/** Format an enquiry as a WhatsApp message: a heading, then one "*Label:* value" line per filled field. */
export function buildEnquiryMessage(title: string, fields: [label: string, value: string][]): string {
  const lines = fields
    .map(([label, value]) => [label.replace(/\s*\*$/, '').trim(), value.trim()] as const)
    .filter(([label, value]) => label && value)
    .map(([label, value]) => `*${label}:* ${value}`);
  return [`Hi Wallvish Décor, I’d like to send a ${title}.`, '', ...lines].join('\n');
}

/** Read labelled values from a form: text inputs, selects, textareas and the checked radio of each group. */
export function readFormFields(form: HTMLFormElement): [string, string][] {
  const fields: [string, string][] = [];
  for (const el of Array.from(form.elements)) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) continue;
    if (el instanceof HTMLInputElement && (el.type === 'checkbox' || (el.type === 'radio' && !el.checked))) continue;
    const label =
      el.closest('.bfield, .field')?.querySelector('.bfield__label, .field__label')?.textContent ?? el.name;
    fields.push([label, el.value]);
  }
  return fields;
}
