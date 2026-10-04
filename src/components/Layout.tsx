import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import whatsappIcon from '../assets/shared/message-circle.svg';
import { booking, navLinks, routes, solutionLinks, whatsappLink } from '../data/site';
import { ChatWidget } from './ChatWidget';
import { Footer } from './Footer';
import { Header } from './Header';

/** Scroll to top on route change, or to the #hash target when present. */
function ScrollManager() {
  // key changes on every navigation, so clicking a link to the current URL (e.g. #enquiry) still scrolls.
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

/** WhatsApp greeting that mentions the solution/page the visitor is looking at. */
function useWhatsappHref() {
  const { pathname } = useLocation();
  const page = [...solutionLinks, ...navLinks].find((l) => l.to !== routes.home && pathname.startsWith(l.to));
  return whatsappLink(
    page ? `Hi Wallvish Décor, I’m interested in ${page.label}. Could you help me with more details?` : undefined,
  );
}

export function Layout() {
  const whatsappHref = useWhatsappHref();
  return (
    <>
      <ScrollManager />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
      <a
        className="floating-whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Wallvish Décor on WhatsApp"
        title="Chat on WhatsApp"
      >
        <img src={whatsappIcon} width={22} height={22} alt="" />
      </a>
    </>
  );
}

/** Mobile-only bar shown under the hero; sticks below the mobile header while scrolling. */
export function StickyConsultation() {
  return (
    <div className="sticky-consultation">
      <p className="sticky-consultation__text">Have a space in mind?</p>
      <Link to={booking.href} className="sticky-consultation__link">
        Book appointment ↗
      </Link>
    </div>
  );
}
