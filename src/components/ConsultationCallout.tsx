import type { CSSProperties } from 'react';
import calloutImg from '../assets/home/consultation-callout.webp';
import { booking, contact, routes } from '../data/site';
import { Button, ButtonGroup } from './Button';

type Props = {
  title: string;
  text: string;
  /** Secondary action: WhatsApp (default) or an enquiry link */
  secondary?: 'whatsapp' | 'enquiry';
  secondaryLabel?: string;
  overlay?: number;
};

export function ConsultationCallout({
  title,
  text,
  secondary = 'whatsapp',
  secondaryLabel,
  overlay = 0.82,
}: Props) {
  return (
    <section className="callout" style={{ '--callout-ov': overlay } as CSSProperties}>
      <div className="callout__bg">
        <img src={calloutImg} alt="" loading="lazy" />
      </div>
      <div className="callout__overlay" aria-hidden="true" />
      <h2 className="callout__title">{title}</h2>
      <div className="callout__actions">
        <p className="callout__text">{text}</p>
        <ButtonGroup>
          <Button variant="ivory" to={booking.href} blockOnMobile>
            {booking.label}
          </Button>
          {secondary === 'whatsapp' ? (
            <>
              <Button variant="outline" href={contact.whatsappHref} blockOnMobile className="hide-mobile">
                {secondaryLabel ?? 'Connect on WhatsApp'}
              </Button>
              <Button variant="whatsapp" href={contact.whatsappHref} blockOnMobile className="show-mobile">
                WhatsApp
              </Button>
            </>
          ) : (
            <Button variant="outline" to={routes.contact} blockOnMobile>
              {secondaryLabel ?? 'Send an Enquiry'}
            </Button>
          )}
        </ButtonGroup>
      </div>
    </section>
  );
}
