import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

export type ButtonVariant = 'navy' | 'ivory' | 'outline' | 'whatsapp' | 'line';

type Props = {
  children: ReactNode;
  variant?: ButtonVariant;
  /** Internal route */
  to?: string;
  /** External link */
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  /** Stretch to full width on mobile (hero / callout action groups) */
  blockOnMobile?: boolean;
  className?: string;
  /** Optional leading icon (e.g. WhatsApp chat bubble) */
  icon?: string;
};

export function Button({
  children,
  variant = 'navy',
  to,
  href,
  type = 'button',
  onClick,
  blockOnMobile = false,
  className = '',
  icon,
}: Props) {
  const classes = ['btn', `btn--${variant}`, blockOnMobile ? 'btn--block-mobile' : '', className]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {icon && <img src={icon} width={17} height={17} alt="" aria-hidden="true" />}
      <span className="btn__label">{children}</span>
      <svg className="btn__icon" width={15} height={15} viewBox="0 0 15 15" fill="none" aria-hidden="true">
        <path d="M10.6245 10.6245V4.3755H4.3755M10.6245 4.3755L4.3755 10.6245" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  );
}

export function ButtonGroup({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`btn-group ${className}`}>{children}</div>;
}
