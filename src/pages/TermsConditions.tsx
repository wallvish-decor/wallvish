import { Link } from 'react-router-dom';
import { LegalPage, type LegalSection } from '../components/LegalPage';
import { contact, routes } from '../data/site';

const sections: LegalSection[] = [
  {
    heading: 'About these terms',
    body: (
      <p>
        These terms govern your use of the Wallvish Décor website. By using the website you agree to them. If you do not
        agree, please do not use the website.
      </p>
    ),
  },
  {
    heading: 'Website content',
    body: (
      <>
        <p>
          The information on this website is provided for general guidance about our décor solutions. Images marked as
          <strong> illustrative concepts</strong> show design possibilities and do not represent completed customer
          projects.
        </p>
        <p>
          Colours, textures and finishes may appear differently on screen than in real life. Final materials are
          confirmed through samples and consultation.
        </p>
      </>
    ),
  },
  {
    heading: 'Enquiries and appointments',
    body: (
      <p>
        Submitting an enquiry, booking request or chat message starts a conversation with our team. It does not by
        itself confirm an appointment, site visit, price, timeline or the availability of any product or service. These
        are confirmed with you directly by our team.
      </p>
    ),
  },
  {
    heading: 'Quotations and orders',
    body: (
      <ul>
        <li>Quotations are based on the measurements, materials and scope agreed at the time and may change if these change.</li>
        <li>Customized wallpapers and made-to-measure curtains or blinds are produced specifically for you once a design is approved.</li>
        <li>Payment, delivery, installation and cancellation terms for an order are shared with you in writing before work begins.</li>
      </ul>
    ),
  },
  {
    heading: 'Measurements and installation',
    body: (
      <p>
        Dimensions you share online are treated as approximate. Final quantities and specifications are based on
        on-site measurement. Installation depends on site readiness, wall and floor conditions, and access, which our team
        will discuss with you.
      </p>
    ),
  },
  {
    heading: 'Your designs and reference images',
    body: (
      <p>
        If you share photographs, artwork or other material for a custom design, you confirm that you own it or have
        permission to use it. You keep the rights to your material; you allow us to use it only to prepare and produce
        your design.
      </p>
    ),
  },
  {
    heading: 'Intellectual property',
    body: (
      <p>
        The Wallvish Décor name, logo, website design, text and images belong to Wallvish Décor or are used with
        permission. You may not copy, reproduce or reuse them without our written consent.
      </p>
    ),
  },
  {
    heading: 'Third-party links',
    body: (
      <p>
        This website links to services such as WhatsApp, Google Maps, Instagram, Facebook, YouTube and Pinterest. We are
        not responsible for the content or practices of these third-party services.
      </p>
    ),
  },
  {
    heading: 'Limitation of liability',
    body: (
      <p>
        We work to keep this website accurate and available, but we do not guarantee that it will always be error-free
        or uninterrupted. To the extent permitted by law, Wallvish Décor is not liable for any loss arising from use of
        the website.
      </p>
    ),
  },
  {
    heading: 'Privacy',
    body: (
      <p>
        How we handle your personal information is explained in our <Link to={routes.privacy}>Privacy Policy</Link>.
      </p>
    ),
  },
  {
    heading: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of India. Any disputes are subject to the jurisdiction of the courts in
        Bengaluru, Karnataka.
      </p>
    ),
  },
  {
    heading: 'Contact us',
    body: (
      <p>
        Questions about these terms? Email <a href={contact.emailHref}>{contact.email}</a> or call{' '}
        <a href={contact.phoneHref}>{contact.phone}</a>.
      </p>
    ),
  },
];

export default function TermsConditions() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      updated="4 October 2026"
      intro={
        <p>
          Please read these terms carefully. They explain how you may use this website and how enquiries, appointments
          and orders with Wallvish Décor work.
        </p>
      }
      sections={sections}
    />
  );
}
