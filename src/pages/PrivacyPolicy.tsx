import { Link } from 'react-router-dom';
import { LegalPage, type LegalSection } from '../components/LegalPage';
import { contact, routes } from '../data/site';

const sections: LegalSection[] = [
  {
    heading: 'Who we are',
    body: (
      <p>
        This website is operated by <strong>Wallvish Décor</strong>, an interior décor studio offering customized and
        standard wallpapers, curtains, window blinds, wooden flooring and vinyl flooring. Our studio is located at{' '}
        {contact.address}.
      </p>
    ),
  },
  {
    heading: 'Information we collect',
    body: (
      <>
        <p>We only collect information that you choose to share with us, for example when you:</p>
        <ul>
          <li>fill in the design consultation, contact or wallpaper enquiry forms;</li>
          <li>message us on WhatsApp, call us or email us;</li>
          <li>ask our website assistant to connect you with our team.</li>
        </ul>
        <p>
          This may include your name, phone number, email address, city, property type, the services you are
          interested in, room details and any reference images or descriptions you send.
        </p>
      </>
    ),
  },
  {
    heading: 'How enquiry forms work',
    body: (
      <p>
        Our website does not store form submissions on its own servers. When you submit an enquiry form, your details
        are placed into a WhatsApp message addressed to our studio. Nothing is sent until you review the message and
        press send in WhatsApp. Once sent, the conversation is handled by WhatsApp (operated by Meta) under its own
        privacy policy.
      </p>
    ),
  },
  {
    heading: 'How we use your information',
    body: (
      <ul>
        <li>To respond to your enquiry and arrange consultations, site visits or measurements.</li>
        <li>To prepare design recommendations, quotations and installation plans.</li>
        <li>To keep you updated about a project you have asked us to undertake.</li>
      </ul>
    ),
  },
  {
    heading: 'Sharing your information',
    body: (
      <p>
        We do not sell or rent your personal information. We share details only where needed to deliver your project
        (for example, with installation specialists working on your site) or where required by law.
      </p>
    ),
  },
  {
    heading: 'Third-party services',
    body: (
      <>
        <p>Some features of this website are provided by third parties, which may receive technical data such as your IP address when you use them:</p>
        <ul>
          <li><strong>WhatsApp</strong> — for chat and enquiry messages.</li>
          <li><strong>Google Maps</strong> — for the studio location map and directions.</li>
          <li><strong>Google Fonts</strong> — for website typography.</li>
          <li><strong>Google Analytics and Google Ads</strong> — to understand website usage and measure our advertising.</li>
          <li><strong>Instagram, Facebook, YouTube and Pinterest</strong> — when you follow links to our social pages.</li>
        </ul>
        <p>Each of these services is governed by its own privacy policy.</p>
      </>
    ),
  },
  {
    heading: 'Cookies',
    body: (
      <p>
        This website uses Google Analytics, which sets cookies to help us understand how visitors use the site—for
        example, which pages are viewed and when an enquiry form is submitted or a WhatsApp or phone link is clicked. We
        also use this information to measure the effectiveness of our Google advertising. This data is collected by
        Google in aggregated form and does not include the details you enter in our forms. You can block or delete these
        cookies in your browser settings, or opt out using the{' '}
        <a className="text-link" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">
          Google Analytics opt-out browser add-on
        </a>
        . Embedded third-party services (such as Google Maps) may set their own cookies when they load.
      </p>
    ),
  },
  {
    heading: 'Data retention and security',
    body: (
      <p>
        We keep enquiry and project information only for as long as it is needed to respond to you, complete your
        project and meet legal or accounting requirements. We take reasonable steps to protect the information you share
        with us.
      </p>
    ),
  },
  {
    heading: 'Your rights',
    body: (
      <p>
        In line with the Digital Personal Data Protection Act, 2023, you may ask us to access, correct or erase the
        personal information we hold about you, or withdraw your consent to being contacted. To make a request, email{' '}
        <a href={contact.emailHref}>{contact.email}</a> or call <a href={contact.phoneHref}>{contact.phone}</a>.
      </p>
    ),
  },
  {
    heading: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be available on this page. Please
        also read our <Link to={routes.terms}>Terms &amp; Conditions</Link>.
      </p>
    ),
  },
  {
    heading: 'Contact us',
    body: (
      <p>
        For any privacy questions or concerns, contact Wallvish Décor at <a href={contact.emailHref}>{contact.email}</a>,{' '}
        <a href={contact.phoneHref}>{contact.phone}</a>, or visit us at {contact.address} ({contact.hours}).
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="29 November 2026"
      intro={
        <p>
          Your privacy matters to us. This policy explains what information Wallvish Décor collects through this website,
          how we use it and the choices you have.
        </p>
      }
      sections={sections}
    />
  );
}
