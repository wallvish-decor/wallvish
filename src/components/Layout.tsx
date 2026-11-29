import { useEffect, useLayoutEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import whatsappIcon from '../assets/shared/message-circle.svg';
import { canonicalUrl, notFoundMeta, pageMeta, type PageMeta } from '../data/seo';
import { booking, contact, navLinks, routes, solutionLinks, whatsappLink } from '../data/site';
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

/** Keep <title>, meta description, canonical and noindex in step with the route on client-side navigation. */
function PageHead() {
  const { pathname } = useLocation();
  // Layout effect so the title is already updated when GA4 records the history-change page_view.
  useLayoutEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const known = (pageMeta as Record<string, PageMeta | undefined>)[path];
    const meta = known ?? notFoundMeta;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    setHeadTag('link[rel="canonical"]', known && { rel: 'canonical', href: canonicalUrl(path) });
    setHeadTag('meta[name="robots"]', !known && { name: 'robots', content: 'noindex' });
  }, [pathname]);
  return null;
}

/** Create/update a <head> tag with these attributes, or remove it when attrs is falsy. */
function setHeadTag(selector: string, attrs: Record<string, string> | false | undefined) {
  let el = document.head.querySelector(selector);
  if (!attrs) return el?.remove();
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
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
      <PageHead />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="contact-strip">
        <span>Wallvish Décor · Bengaluru</span>
        <a className="contact-strip__phone" href={contact.phoneHref}>
          Call {contact.phone}
        </a>
      </div>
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
