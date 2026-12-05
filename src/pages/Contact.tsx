import whatsappIcon from '../assets/shared/message-circle.svg';
import phoneIcon from '../assets/contact/phone.svg';
import mailIcon from '../assets/contact/mail.svg';
import chatIcon from '../assets/contact/message-circle-1.svg';
import pinIcon from '../assets/contact/map-pin.svg';
import clockIcon from '../assets/contact/clock.svg';
import pinNavy from '../assets/contact/map-pin-1.svg';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { ConsultationCallout } from '../components/ConsultationCallout';
import { HeroVideo } from '../components/Hero';
import { Consent, Field, FormSuccess, Select, useEnquirySubmit } from '../components/Form';
import { InfoList } from '../components/InfoList';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { contact, routes, solutionLinks } from '../data/site';
import { SocialLinks } from '../components/SocialLinks';
import './Contact.css';

const details = [
  { icon: phoneIcon, label: 'Phone', value: contact.phone, href: contact.phoneHref },
  { icon: mailIcon, label: 'Email', value: contact.email, href: contact.emailHref },
  { icon: chatIcon, label: 'WhatsApp', value: contact.whatsapp, href: contact.whatsappHref },
  { icon: pinIcon, label: 'Studio address', value: contact.address, href: contact.mapsHref },
  { icon: clockIcon, label: 'Business hours', value: contact.hours },
];

const guidance = [
  { title: 'The space', text: 'Share the city, property type, room and approximate stage of the project.' },
  { title: 'The direction', text: 'Mention materials, colours, references or an atmosphere you are considering.' },
  { title: 'The conversation', text: 'Choose email, phone or WhatsApp and tell us what you would like to discuss first.' },
];

const faq = [
  { question: 'What should I include in my first message?', answer: 'A room or property type, city, décor category and any reference images can provide a useful starting point.' },
  { question: 'Can I begin on WhatsApp?', answer: 'Yes. WhatsApp is a comfortable way to share photographs and start a written conversation.' },
  { question: 'Can I ask about more than one service?', answer: 'Of course. Many rooms combine wallpaper, curtains, blinds and flooring—mention everything you are considering.' },
  { question: 'Does this form confirm a visit?', answer: 'No. The form begins a conversation; any visit or consultation is arranged with you afterwards.' },
];

type Detail = (typeof details)[number];

function ContactDetail({ icon, label, value, href }: Detail) {
  const body = (
    <>
      <span className="contact-detail__icon">
        <img src={icon} width={18} height={18} alt="" />
      </span>
      <span className="contact-detail__text">
        <span className="service-tag">{label}</span>
        <span className="contact-detail__value">{value}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a className="contact-detail" href={href}>
          {body}
        </a>
      ) : (
        <div className="contact-detail">{body}</div>
      )}
    </li>
  );
}

function ContactForm() {
  const { sent, whatsappHref, onSubmit } = useEnquirySubmit('website enquiry', 'contact_enquiry');
  if (sent) return <FormSuccess whatsappHref={whatsappHref} />;
  return (
    <form className="bform" style={{ gap: 28 }} onSubmit={onSubmit}>
      <div className="bform__heading">
        <p className="service-tag">Send an enquiry</p>
        <h2 className="bform__title" style={{ fontSize: 42, lineHeight: 1.05 }}>
          Tell us how we can help.
        </h2>
        <p className="caption">Submitting begins a conversation and does not confirm services, timing or payment.</p>
      </div>
      <div className="field-row">
        <Field label="Full Name" required>
          <input className="bfield__input" name="name" placeholder="Enter your full name" required autoComplete="name" />
        </Field>
        <Field label="Phone Number" required>
          <input className="bfield__input" name="phone" type="tel" placeholder="Enter your phone number" required autoComplete="tel" />
        </Field>
      </div>
      <div className="field-row">
        <Field label="Email Address" required>
          <input className="bfield__input" name="email" type="email" placeholder="Enter your email address" required autoComplete="email" />
        </Field>
        <Field label="City">
          <input className="bfield__input" name="city" placeholder="Enter your city" autoComplete="address-level2" />
        </Field>
      </div>
      <Field label="I’m Interested In">
        <Select
          name="interest"
          placeholder="Select a décor solution or design consultation"
          options={[...solutionLinks.map((s) => s.label), 'Design Consultation']}
        />
      </Field>
      <Field label="Your Message" required>
        <textarea
          className="bfield__input"
          name="message"
          required
          placeholder="Share the room, material, measurements or question you would like to discuss."
        />
      </Field>
      <Consent />
      <div className="bform__submit-row">
        <p className="form-note">Submitting opens WhatsApp with your message ready to send.</p>
        <Button type="submit">Send Enquiry</Button>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero__copy bg-navy tone-dark">
          <p className="eyebrow">Contact Wallvish Décor</p>
          <div className="contact-hero__headline">
            <h1 className="contact-hero__title">Every Beautiful Space Begins with a Conversation.</h1>
            <p className="contact-hero__text">
              Whether you have a complete brief or only a feeling in mind, share where you are. We’ll use your enquiry to
              understand the space and guide the conversation.
            </p>
            <Button variant="whatsapp" href={contact.whatsappHref} icon={whatsappIcon} blockOnMobile className="contact-hero__cta">
              Continue on WhatsApp
            </Button>
          </div>
          <p className="contact-hero__services">Wallpaper · Curtains · Blinds · Flooring</p>
        </div>
        <div className="contact-hero__image">
          <HeroVideo name="contact" />
        </div>
      </section>

      <section className="section">
        <div className="aside-layout" style={vars({ '--aside-col': '460px', '--aside-gap': '72px' })}>
          <div className="contact-info">
            <SectionIntro
              eyebrow="Start where you are"
              title="We’d Love to Hear About Your Space"
              text="Call, email or message us—or send the form and we’ll come back to you with the right next step."
              width={460}
            />
            <ul className="contact-details">
              {details.map((d) => (
                <ContactDetail key={d.label} {...d} />
              ))}
            </ul>
            <Button variant="whatsapp" href={contact.whatsappHref} icon={whatsappIcon} className="contact-info__cta">
              Open WhatsApp
            </Button>
            <div className="contact-social">
              <p className="service-tag">Follow our visual journal</p>
              <SocialLinks />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="contact-visit bg-beige">
        <div className="contact-map">
          <iframe
            className="contact-map__frame"
            title="Wallvish Décor studio location on Google Maps"
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="contact-map__label" href={contact.mapsHref} target="_blank" rel="noreferrer">
            <img src={pinNavy} width={16} height={16} alt="" />
            Open in Google Maps ↗
          </a>
        </div>
        <div className="contact-visit__details">
          <SectionIntro
            eyebrow="Visit Wallvish Décor"
            title="See Materials in a More Tactile Way"
            text="Use the verified address and hours before planning a visit. An enquiry can help establish what you would like to explore."
          />
          <ul className="contact-details">
            {details.slice(3).map((d) => (
              <ContactDetail key={d.label} {...d} />
            ))}
          </ul>
          <Button href={contact.mapsHref} className="contact-visit__cta">
            Get Directions
          </Button>
        </div>
      </section>

      <section className="section bg-navy tone-dark section-stack contact-guidance" style={vars({ '--stack-gap': '52px' })}>
        <SectionIntro
          eyebrow="Before you write"
          title="A Few Details Make the Conversation Clearer"
          text="You do not need a finished brief. These prompts simply help organise what you already know."
        />
        <InfoList items={guidance} layout="row" />
      </section>

      <section className="section">
        <div className="aside-layout" style={vars({ '--aside-col': '440px', '--aside-gap': '90px' })}>
          <div className="contact-faq-intro">
            <SectionIntro eyebrow="Before you contact us" title="A Few Helpful Answers" text="Quick guidance for common questions, with a path to the full FAQ." width={440} />
            <Button to={routes.faq}>View All FAQs</Button>
          </div>
          <Accordion items={faq} />
        </div>
      </section>

      <ConsultationCallout
        title="Your Space Deserves a Thoughtful Beginning."
        text="Share the room, material direction and support you are looking for. We’ll begin with a considered conversation."
        secondaryLabel="WhatsApp"
      />
    </>
  );
}
