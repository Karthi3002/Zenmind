import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import PageMeta from '../components/PageMeta'
import { InstagramIcon, LinkedInIcon } from '../components/SocialIcons'
import { services } from '../data/services'

const CONTACT_EMAIL = 'zenmindtech@gmail.com'
const DEFAULT_SUBJECT = 'Project Enquiry – Zenmind Technologies'
const CONTACT_SCRIPT_URL = (import.meta.env.VITE_CONTACT_SCRIPT_URL as string | undefined)?.trim() || ''

function buildMailtoHref(fields: {
  name: string
  email: string
  phone: string
  service: string
  details: string
}) {
  const body = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || 'Not provided'}`,
    `Service interested in: ${fields.service}`,
    '',
    'Project details:',
    fields.details,
  ].join('\n')

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(DEFAULT_SUBJECT)}&body=${encodeURIComponent(body)}`
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [fallbackMailto, setFallbackMailto] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const fields = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      service: String(formData.get('service') ?? '').trim(),
      details: String(formData.get('details') ?? '').trim(),
    }

    setSubmitting(true)
    setErrorMessage('')
    setFallbackMailto('')

    try {
      if (CONTACT_SCRIPT_URL) {
        const response = await fetch(CONTACT_SCRIPT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(fields),
        })

        const result = (await response.json().catch(() => null)) as { ok?: boolean } | null
        if (!response.ok || !result?.ok) {
          throw new Error('Failed to send email via Apps Script')
        }
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fields.name,
            email: fields.email,
            phone: fields.phone || 'Not provided',
            service: fields.service,
            details: fields.details,
            _subject: DEFAULT_SUBJECT,
            _replyto: fields.email,
            _template: 'table',
          }),
        })

        const result = (await response.json().catch(() => null)) as { success?: string | boolean } | null
        if (!response.ok || result?.success === 'false' || result?.success === false) {
          throw new Error('Failed to send email')
        }
      }

      setSubmitted(true)
      form.reset()
    } catch {
      const mailtoHref = buildMailtoHref(fields)
      setFallbackMailto(mailtoHref)
      setErrorMessage('Could not send directly right now. You can send the pre-filled email via your email app below.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta
        title="Contact"
        description="Tell Zenmind Technologies about your project. Our team aims to respond within one business day."
      />
      <PageIntro
        kicker="LET’S MAKE A GOOD THING"
        title={
          <>
            Let’s talk about<br />
            <em>your project.</em>
          </>
        }
        copy="Share a few details and our team will respond within one business day."
      />
      <section className="contact-section page-wrap">
        <div className="contact-form-column">
          {submitted ? (
            <div className="form-success" role="status">
              <span className="success-icon">
                <Check size={23} />
              </span>
              <span className="eyebrow">THANK YOU FOR REACHING OUT</span>
              <h2>
                Your note is ready<br />
                <em>for the next step.</em>
              </h2>
              <p>
                Thank you for your message. We have received your note and will get back to you within one business day.
              </p>
              <button className="text-link" type="button" onClick={() => setSubmitted(false)}>
                Send another message <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-intro">
                <span className="eyebrow">TELL US A LITTLE ABOUT IT</span>
                <span className="required-note">* REQUIRED</span>
              </div>
              <div className="form-row">
                <label>
                  <span className="field-label">
                    Name <span>*</span>
                  </span>
                  <input name="name" autoComplete="name" required placeholder="Your name" />
                </label>
                <label>
                  <span className="field-label">
                    Email <span>*</span>
                  </span>
                  <input name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  <span className="field-label">Phone</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" />
                </label>
                <label>
                  <span className="field-label">
                    Service interested in <span>*</span>
                  </span>
                  <select name="service" required defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option value={service.title} key={service.slug}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                <span className="field-label">
                  Project details <span>*</span>
                </span>
                <textarea
                  name="details"
                  required
                  rows={5}
                  placeholder="What are you hoping to make? A little context goes a long way."
                />
              </label>
              {errorMessage && (
                <p className="form-error" role="alert">
                  {errorMessage}{' '}
                  {fallbackMailto && (
                    <a href={fallbackMailto}>
                      Open pre-filled email <ArrowUpRight size={13} />
                    </a>
                  )}
                </p>
              )}
              <div className="form-submit-row">
                <button className="button button-dark" type="submit" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send message'} <ArrowUpRight size={16} />
                </button>
                <span>By sending this, you agree to be contacted about your enquiry.</span>
              </div>
            </form>
          )}
        </div>
        <aside className="contact-aside">
          <div className="contact-details">
            <span className="eyebrow">THE SHORT VERSION</span>
            <div className="contact-detail">
              <span>Email</span>
              <a href="mailto:zenmindtech@gmail.com?subject=Project%20Enquiry%20%E2%80%93%20Zenmind%20Technologies&body=Hi%20Zenmind%20Team%2C%0A%0AI'm%20interested%20in%20your%20services%20and%20would%20like%20to%20discuss%20a%20project%20with%20you.%0A%0APlease%20get%20back%20to%20me%20at%20your%20earliest%20convenience.%0A%0AThank%20you!">
                zenmindtech@gmail.com <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="contact-detail contact-location">
              <span>Location</span>
              <p>
                Coimbatore, Tamil Nadu, India
              </p>
            </div>
            <div className="contact-detail contact-socials">
              <span>Connect</span>
              <div className="social-links" aria-label="Social media channels">
                <a
                  href="https://www.instagram.com/zenmindtech?dlrf=eG16b21zNXQ5ZWxo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-instagram"
                  aria-label="Instagram"
                  title="Follow us on Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.linkedin.com/in/zenmind-technologies-8999b7447/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-linkedin"
                  aria-label="LinkedIn"
                  title="Connect on LinkedIn"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
            <div className="contact-response">
              <span className="status-dot" />
              <p>
                We typically reply within<br />
                <strong>one business day.</strong>
              </p>
            </div>
          </div>
          <div className="map-frame" aria-label="Google Maps satellite view of Zenmind Technologies location">
            <iframe
              title="Satellite map of Zenmind Technologies in Coimbatore, Tamil Nadu, India"
              src="https://maps.google.com/maps?hl=en&q=Coimbatore%2C%20Tamil%20Nadu%2C%20India&t=k&z=12&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Coimbatore%2C+Tamil+Nadu%2C+India" target="_blank" rel="noreferrer">
              Open in Google Maps <ArrowUpRight size={14} />
            </a>
          </div>
        </aside>
      </section>
    </>
  )
}
