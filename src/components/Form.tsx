import { useState, type FormEvent, type ReactNode, type SelectHTMLAttributes } from 'react';
import chevron from '../assets/consultation/chevron-down.svg';
import check from '../assets/consultation/check.svg';
import { buildEnquiryMessage, readFormFields } from '../data/enquiry';
import { routes, whatsappLink } from '../data/site';
import { Link } from 'react-router-dom';
import { trackEvent } from '../analytics';

type FieldProps = { label: string; required?: boolean; children: ReactNode };

/** Boxed field: label above a 58px input. The error line shows via native :user-invalid (no JS). */
export function Field({ label, required, children }: FieldProps) {
  return (
    <label className="bfield">
      <span className="bfield__label">
        {label}
        {required && ' *'}
      </span>
      {children}
      <span className="bfield__error">Please complete this field.</span>
    </label>
  );
}

export function Select({ options, placeholder, ...rest }: { options: string[]; placeholder: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="bfield__select">
      <select className="bfield__input" defaultValue="" {...rest}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <img src={chevron} width={18} height={18} alt="" aria-hidden="true" />
    </span>
  );
}

export function Consent() {
  return (
    <label className="consent">
      <input type="checkbox" name="consent" required />
      <span>
        I consent to being contacted about this enquiry. I understand that submitting this form does not confirm a booking
        or require payment. See our{' '}
        <Link to={routes.privacy} className="consent__link">
          Privacy Policy
        </Link>
        .
      </span>
    </label>
  );
}

export function FormSuccess({ whatsappHref }: { whatsappHref: string }) {
  return (
    <div className="form-success-box" role="status">
      <span className="form-success-box__icon">
        <img src={check} width={22} height={22} alt="" />
      </span>
      <div className="form-success-box__copy">
        <p className="form-success-box__title">Almost there—press send in WhatsApp</p>
        <p className="form-success-box__text">
          We’ve opened WhatsApp with your enquiry details filled in. Send the message and our team will connect with you
          to understand your requirements and discuss the next steps.
        </p>
        <a className="text-link" href={whatsappHref} target="_blank" rel="noreferrer">
          WhatsApp didn’t open? Send your enquiry here ↗
        </a>
      </div>
    </div>
  );
}

/**
 * Enquiry forms are delivered over WhatsApp: on submit we open a chat with the studio, prefilled with the form details.
 * ponytail: no backend; swap for an API/CRM post if the studio wants enquiries stored server-side.
 * @param formName sent as the GA4 `form_name` parameter of ads_conversion_Form_1
 */
export function useEnquirySubmit(title: string, formName: string) {
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const href = whatsappLink(buildEnquiryMessage(title, readFormFields(e.currentTarget)));
    // onSubmit only runs once the browser's required-field validation passes, and the form is then replaced
    // by the success box, so this fires once per successful submission.
    trackEvent('ads_conversion_Form_1', { form_name: formName });
    window.open(href, '_blank', 'noopener');
    setWhatsappHref(href);
  };
  return { sent: whatsappHref !== null, whatsappHref: whatsappHref ?? '', onSubmit };
}
