import { Link } from 'react-router-dom';
import logo from '../assets/shared/logo-light.webp';
import { contact, routes, solutionLinks } from '../data/site';
import { SocialLinks } from './SocialLinks';
import './Footer.css';

const navigate = [
  { label: 'Home', to: routes.home },
  { label: 'Our Story', to: routes.story },
  { label: 'Our Projects', to: routes.projects },
  { label: 'Our Process', to: routes.process },
  { label: 'Design Consultation', to: routes.consultation },
  { label: 'Contact', to: routes.contact },
  { label: 'FAQ', to: routes.faq },
];

export function Footer() {
  return (
    <footer className="footer tone-dark">
      <div className="footer__contents">
        <div className="footer__brand">
          <div className="footer__logo">
            <img src={logo} alt="WALLVISH DÉCOR — Bare to Brilliant" />
          </div>
          <p className="footer__tagline">From Bare to Brilliant</p>
          <p className="footer__about">
            A thoughtful décor studio bringing together wallpapers, curtains, blinds and flooring for deeply personal
            interiors.
          </p>
          <address className="footer__address">
            <span className="footer__heading">Office</span>
            <a href={contact.mapsHref} target="_blank" rel="noreferrer">
              {contact.address}
            </a>
          </address>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <p className="footer__heading">Navigate</p>
          {navigate.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>

        <nav className="footer__col" aria-label="Décor solutions">
          <p className="footer__heading">Décor Solutions</p>
          {solutionLinks.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="footer__col">
          <p className="footer__heading">Start a Conversation</p>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={contact.emailHref}>{contact.email}</a>
          <span>{contact.hours}</span>
          <SocialLinks tone="dark" />
        </div>
      </div>

      <div className="footer__legal">
        {/* Year is prerendered at build time; don't treat a New Year rollover as a hydration error. */}
        <p suppressHydrationWarning>© {new Date().getFullYear()} WALLVISH DÉCOR. All rights reserved.</p>
        <nav className="footer__legal-links" aria-label="Legal">
          <Link to={routes.privacy}>Privacy Policy</Link>
          <Link to={routes.terms}>Terms &amp; Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
