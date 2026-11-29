import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/shared/logo.webp';
import menuIcon from '../assets/shared/menu.svg';
import closeIcon from '../assets/shared/x.svg';
import phoneIcon from '../assets/shared/phone.svg';
import { booking, contact, navLinks, routes, solutionLinks, solutions } from '../data/site';
import { Button } from './Button';
import './Header.css';

export function Header() {
  const { pathname } = useLocation();
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSolutionsOpen, setDrawerSolutionsOpen] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const solutionsActive = pathname.startsWith('/solutions');

  // Close menus on navigation
  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  // Escape closes menus; click outside closes the mega-menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setDrawerOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  // Lock page scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      {/* Desktop navigation */}
      <nav className="nav" aria-label="Primary">
        <Link to={routes.home} className="nav__logo" aria-label="Wallvish Décor — home">
          <img src={logo} alt="WALLVISH DÉCOR — Bare to Brilliant" />
        </Link>
        <ul className="nav__links">
          {navLinks.map((link) =>
            link.isSolutions ? (
              <li key={link.label} onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                <button
                  type="button"
                  className={`nav__link ${solutionsActive ? 'is-active' : ''}`}
                  aria-expanded={megaOpen}
                  aria-controls="mega-menu"
                  onClick={() => setMegaOpen((o) => !o)}
                >
                  {link.label}
                </button>
                <MegaMenu open={megaOpen} />
              </li>
            ) : (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.to === routes.home}
                  className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>
        <Button to={booking.href} className="nav__cta">
          {booking.label}
        </Button>
      </nav>

      {/* Mobile header */}
      <div className="mobile-header">
        <Link to={routes.home} className="mobile-header__logo" aria-label="Wallvish Décor — home">
          <img src={logo} alt="WALLVISH DÉCOR — Bare to Brilliant" />
        </Link>
        <button
          type="button"
          className="mobile-header__menu"
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          onClick={() => setDrawerOpen(true)}
        >
          <img src={menuIcon} width={20} height={20} alt="" />
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-drawer"
        className={`drawer ${drawerOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!drawerOpen}
      >
        <div className="drawer__header">
          <Link to={routes.home} className="drawer__logo" aria-label="Wallvish Décor — home">
            <img src={logo} alt="WALLVISH DÉCOR — Bare to Brilliant" />
          </Link>
          <button type="button" className="drawer__close" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            <img src={closeIcon} width={20} height={20} alt="" />
          </button>
        </div>

        <ul className="drawer__menu">
          {navLinks.map((link) =>
            link.isSolutions ? (
              <li key={link.label} className="drawer__solutions">
                <button
                  type="button"
                  className="drawer__solutions-heading"
                  aria-expanded={drawerSolutionsOpen}
                  onClick={() => setDrawerSolutionsOpen((o) => !o)}
                >
                  <span>{link.label}</span>
                  <span className="drawer__sign" aria-hidden="true">
                    {drawerSolutionsOpen ? '−' : '+'}
                  </span>
                </button>
                {drawerSolutionsOpen && (
                  <ul className="drawer__solution-links">
                    {solutionLinks.map((s) => (
                      <li key={s.to}>
                        <NavLink to={s.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                          {s.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.to === routes.home}
                  className={({ isActive }) => `drawer__link ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        <div className="drawer__actions">
          <Button to={booking.href} blockOnMobile>
            {booking.label}
          </Button>
          <Button variant="whatsapp" href={contact.whatsappHref} blockOnMobile>
            {contact.whatsappLabel}
          </Button>
          <a className="drawer__phone" href={contact.phoneHref}>
            <img src={phoneIcon} width={16} height={16} alt="" />
            {contact.phone}
          </a>
        </div>
      </div>
    </header>
  );
}

function MegaMenu({ open }: { open: boolean }) {
  return (
    <div id="mega-menu" className={`mega ${open ? 'is-open' : ''}`}>
      <div className="mega__heading">
        <p className="mega__title">Décor Solutions</p>
        <Link to={`${routes.home}#signature-collections`} className="mega__all">
          {'Explore all solutions  ↗'}
        </Link>
      </div>
      <ul className="mega__previews">
        {solutions.map((s) => (
          <li key={s.to}>
            <Link to={s.to} className="mega__preview" tabIndex={open ? 0 : -1}>
              <span className="mega__image">
                <img src={s.image} alt="" loading="lazy" />
              </span>
              <span className="mega__name">{s.name}</span>
              <span className="mega__text">{s.menuText}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
