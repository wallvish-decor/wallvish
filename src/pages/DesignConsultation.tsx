import whatsappIcon from '../assets/shared/message-circle.svg';
import whatsappNavy from '../assets/consultation/message-circle-1.svg';
import phoneIcon from '../assets/consultation/phone.svg';
import { Button, ButtonGroup } from '../components/Button';
import { Consent, Field, FormSuccess, Select, useEnquirySubmit } from '../components/Form';
import { Hero } from '../components/Hero';
import { InfoList, pad } from '../components/InfoList';
import { Media } from '../components/Media';
import { SectionIntro } from '../components/SectionIntro';
import { vars } from '../components/vars';
import { asset } from '../data/assets';
import { contact } from '../data/site';
import './DesignConsultation.css';

const reassurance = ['No payment at enquiry', 'Your requirements guide the conversation', 'Phone and WhatsApp paths available'];

const steps = [
  { title: 'Share', text: 'Tell us about the space, property and services you are exploring.' },
  { title: 'Understand', text: 'We review the context, timing and kind of consultation you prefer.' },
  { title: 'Connect', text: 'Continue by phone, WhatsApp or a site-visit conversation, as selected.' },
  { title: 'Shape the Next Step', text: 'Materials, measurement and planning can be discussed after we understand the brief.' },
];

const services = ['Customized Wallpaper', 'Standard Wallpaper', 'Curtains', 'Window Blinds', 'Wooden Flooring', 'Vinyl Flooring', 'Multiple Services'];

function ConsultationForm() {
  const { sent, whatsappHref, onSubmit } = useEnquirySubmit('design consultation appointment request', 'consultation_request');
  if (sent) return <FormSuccess whatsappHref={whatsappHref} />;

  return (
    <form className="bform" onSubmit={onSubmit}>
      <div className="bform__heading">
        <p className="service-tag">Book an appointment</p>
        <h2 className="bform__title">Your project details</h2>
        <p className="caption">Fields marked with * help us prepare for your enquiry.</p>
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
        <Field label="City" required>
          <input className="bfield__input" name="city" placeholder="Enter your city" required autoComplete="address-level2" />
        </Field>
      </div>
      <div className="field-row">
        <Field label="Property Type" required>
          <Select
            name="property"
            required
            placeholder="Select property type"
            options={['Apartment', 'Villa', 'Independent House', 'Office', 'Commercial Space', 'Other']}
          />
        </Field>
        <Field label="Preferred Service" required>
          <Select name="service" required placeholder="Select a décor service" options={services} />
        </Field>
      </div>
      <div className="field-row">
        <Field label="Number of Rooms">
          <input className="bfield__input" name="rooms" type="number" min={1} placeholder="Enter or select number of rooms" />
        </Field>
        <Field label="Approximate Project Timeline">
          <Select
            name="timeline"
            placeholder="Select an approximate timeline"
            options={['As soon as possible', 'Within 1 month', '1–3 months', '3–6 months', 'Just exploring']}
          />
        </Field>
      </div>
      <Field label="Preferred Consultation Type" required>
        <Select name="consultationType" required placeholder="Select consultation type" options={['Site Visit', 'Phone Consultation', 'WhatsApp Consultation']} />
      </Field>
      <Field label="Describe Your Vision">
        <textarea
          className="bfield__input"
          name="vision"
          placeholder="Tell us about the room, desired mood, colours, references and practical considerations you would like us to understand."
        />
      </Field>
      <Consent />
      <div className="bform__submit-row">
        <p className="form-note">Submitting opens WhatsApp with your details ready to send. This is not a booking confirmation.</p>
        <Button type="submit">Request Appointment</Button>
      </div>
    </form>
  );
}

export default function DesignConsultation() {
  return (
    <>
      <Hero
        video="consultation"
        eyebrow="Design consultation · A thoughtful first step"
        title="Let’s Create Something Beautiful Together."
        text="Tell us about your space, the feeling you want to create and the materials you’re considering. This enquiry gives our team a clear starting point for a personal conversation."
        height={690}
        copyWidth={810}
        paddingTop={68}
        paddingBottom={64}
        overlay={[0.91, 0.45, 0.15, 51]}
        titleClassName="display consult-hero__title"
        actions={
          <ButtonGroup>
            <Button variant="ivory" href="#enquiry" blockOnMobile>
              Book an Appointment
            </Button>
            <Button variant="whatsapp" href={contact.whatsappHref} icon={whatsappIcon} blockOnMobile>
              Continue on WhatsApp
            </Button>
          </ButtonGroup>
        }
      />

      <ul className="consult-reassurance bg-beige">
        {reassurance.map((r, i) => (
          <li key={r}>
            <span className="info-item__num" style={{ fontSize: 10 }}>
              {pad(i + 1)}
            </span>
            {r}
          </li>
        ))}
      </ul>

      <section className="section bg-navy tone-dark section-stack consult-process" style={vars({ '--stack-gap': '52px' })}>
        <SectionIntro
          eyebrow="What to expect"
          title="A Calm, Guided Beginning"
          text="A clear enquiry helps us understand your room before the first conversation. Any next step can then be discussed around your preferences."
        />
        <InfoList items={steps} layout="row" />
      </section>

      <section id="enquiry" className="section">
        <div className="aside-layout" style={vars({ '--aside-col': '420px', '--aside-gap': '72px' })}>
          <div className="consult-aside">
            <SectionIntro
              eyebrow="Your space, in your words"
              title="Tell Us What You’re Imagining"
              text="Share as much as is useful today—rough details are fine, and no payment is requested here."
              width={420}
            />
            <Media src={asset('home/material-detail.webp')} alt="Close-up of fabric and wallpaper samples" height={400} mobileHeight={260} />
            <div className="consult-alt bg-beige">
              <p className="consult-alt__title">Prefer to begin another way?</p>
              <p className="caption">Call the studio directly, or open WhatsApp when a written conversation feels easier.</p>
              <Button variant="whatsapp" href={contact.whatsappHref} icon={whatsappIcon} className="consult-alt__btn">
                {contact.whatsappLabel}
              </Button>
              <Button variant="line" href={contact.phoneHref} className="consult-alt__btn">
                Call · {contact.phone}
              </Button>
            </div>
          </div>
          <div className="consult-form-col">
            <ConsultationForm />
          </div>
        </div>
      </section>

      <section className="section bg-beige consult-paths">
        <SectionIntro
          eyebrow="A comfortable first contact"
          title="Choose the Path That Suits You"
          text="Use the full form for a detailed brief, WhatsApp for a written start, or a phone call for a direct conversation."
          width={560}
        />
        <div className="consult-paths__cards">
          <a className="consult-path" href={contact.whatsappHref} target="_blank" rel="noreferrer">
            <img src={whatsappNavy} width={24} height={24} alt="" />
            <span className="consult-path__copy">
              <span className="consult-path__title">WhatsApp</span>
              <span className="caption">{contact.whatsapp}</span>
              <span className="text-link">Start a conversation ↗</span>
            </span>
          </a>
          <a className="consult-path" href={contact.phoneHref}>
            <img src={phoneIcon} width={24} height={24} alt="" />
            <span className="consult-path__copy">
              <span className="consult-path__title">Phone</span>
              <span className="caption">{contact.phone}</span>
              <span className="text-link">Call the studio ↗</span>
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
