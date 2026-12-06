import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  buildMapsDirectionsUrl,
  buildWhatsAppEnquiryUrl,
  isValidMapsEmbedUrl,
  validateContactForm,
  type ContactFormInput,
} from '../utils/fragranceUtils';
import { WhatsAppIcon } from './Icons';

interface SubmissionReceipt {
  referenceId: string;
  receivedAt: string;
  customerName: string;
}

export function ContactLocationSection() {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const hasConfiguredEmbed = isValidMapsEmbedUrl(SITE_CONFIG.mapsEmbedUrl);
  const directionsUrl = buildMapsDirectionsUrl(SITE_CONFIG.businessAddress);
  const whatsappEnquiryUrl = buildWhatsAppEnquiryUrl(
    'Hello Raj Sugandhalay, I would like to connect regarding your fragrances and store location.'
  );

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setServerError(null);

    const validation = validateContactForm(formState);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const payload = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            referenceId?: string;
            receivedAt?: string;
            error?: string;
            fieldErrors?: Partial<Record<keyof ContactFormInput, string>>;
          }
        | null;

      if (!response.ok || !payload?.ok || !payload.referenceId) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'We could not deliver your enquiry right now. Please message us directly on WhatsApp.'
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        receivedAt: payload.receivedAt ?? new Date().toISOString(),
        customerName: formState.name.trim(),
      });
      setFormState({ name: '', phone: '', email: '', message: '' });
      setFieldErrors({});
    } catch {
      setServerError(
        'Connection interrupted before your enquiry could be recorded. Please try again or reach us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F2EAE0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6820]">
            Connect & Visit
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-balance text-3xl font-medium leading-tight text-[#1A110B] sm:text-5xl"
          >
            Direct Orders, Enquiries & Store Location
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52463D]">
            Order instantly over WhatsApp, send us a detailed retail or wholesale enquiry, or visit
            the Raj Sugandhalay fragrance counter in person.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Validated Contact Form Connected to /api/contact */}
          <div className="border border-[#1E1916]/12 bg-[#FAF6F0] p-7 sm:p-10 lg:col-span-6">
            <h3 className="font-display text-3xl font-medium text-[#1A110B]">
              Send an Enquiry
            </h3>
            <p className="mt-2 text-sm text-[#52463D]">
              Share your fragrance preferences, bulk requirement, or festive gifting request.
            </p>

            {receipt ? (
              <div
                role="status"
                data-testid="contact-success-receipt"
                className="mt-8 border border-[#8C6820]/35 bg-[#F2EAE0]/70 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6F40]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-2xl font-semibold text-[#1A110B]">
                      Enquiry Recorded
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#52463D]">
                      Thank you, <strong className="text-[#1A110B]">{receipt.customerName}</strong>.
                      Your message has been logged with our team under reference{' '}
                      <span className="font-semibold tabular-nums text-[#1A110B]">
                        {receipt.referenceId}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppEnquiryUrl(
                      `Hello Raj Sugandhalay, I just submitted enquiry ${receipt.referenceId} on your website and would like to follow up.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 bg-[#1A110B] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFC27E] transition-colors hover:bg-[#2E1F14]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-11 items-center border border-[#1E1916]/20 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#1E1916] transition-colors hover:border-[#1A110B]"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-[#9E2A2B]/35 bg-[#9E2A2B]/8 p-3.5 text-xs text-[#7D1E1F]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#52463D]"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 h-12 w-full border border-[#1E1916]/20 bg-[#FAF6F0] px-4 text-sm text-[#1E1916] placeholder:text-[#6B5A4B]/60 focus:border-[#8C6820] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#52463D]"
                    >
                      Phone / WhatsApp <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
                      placeholder="+91 98765 43210"
                      className="mt-2 h-12 w-full border border-[#1E1916]/20 bg-[#FAF6F0] px-4 text-sm text-[#1E1916] placeholder:text-[#6B5A4B]/60 focus:border-[#8C6820] focus:outline-none"
                    />
                    {fieldErrors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#52463D]"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formState.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 h-12 w-full border border-[#1E1916]/20 bg-[#FAF6F0] px-4 text-sm text-[#1E1916] placeholder:text-[#6B5A4B]/60 focus:border-[#8C6820] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#52463D]"
                  >
                    Your Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us which fragrances, pack sizes, or gifting options you are looking for..."
                    className="mt-2 w-full border border-[#1E1916]/20 bg-[#FAF6F0] px-4 py-3 text-sm text-[#1E1916] placeholder:text-[#6B5A4B]/60 focus:border-[#8C6820] focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-[#1A110B] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC27E] transition-colors hover:bg-[#2E1F14] hover:text-[#FAF6F0] disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: WhatsApp Business Concierge + Business Location & Google Maps */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Primary WhatsApp Ordering Card */}
            <div className="bg-[#1A110B] p-7 text-[#FAF6F0] sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC27E]">
                Direct WhatsApp Concierge
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#FAF6F0]">
                Order Directly on WhatsApp
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF6F0]/75">
                Prefer instant assistance? Message our fragrance desk for live stock availability,
                festive gift hampers, and quick doorstep ordering.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 bg-[#C8A252] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A110B] transition-colors hover:bg-[#DFC27E] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <div className="text-xs text-[#FAF6F0]/70">
                  <span className="block font-medium text-[#DFC27E]">Business Line</span>
                  <span className="tabular-nums">{SITE_CONFIG.displayPhone}</span>
                </div>
              </div>
            </div>

            {/* Responsive Google Maps & Business Location Details */}
            <div className="flex flex-1 flex-col border border-[#1E1916]/12 bg-[#FAF6F0]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#231710]">
                {hasConfiguredEmbed ? (
                  <iframe
                    title="Raj Sugandhalay Store Location on Google Maps"
                    src={SITE_CONFIG.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FAF6F0]">
                    {/* Subtle Architectural Grid Lines for Unconfigured Map Preview */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern
                          id="location-grid"
                          width="36"
                          height="36"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 36 0 L 0 0 0 36"
                            fill="none"
                            stroke="#C8A252"
                            strokeWidth="0.6"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#location-grid)" />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center">
                      <span className="flex h-12 w-12 items-center justify-center border border-[#C8A252]/45 bg-[#1A110B]/90 text-[#DFC27E]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-4 font-display text-2xl font-medium text-[#FAF6F0]">
                        {SITE_CONFIG.brandName}
                      </p>
                      <p className="mt-1 text-xs text-[#DFC27E]">{SITE_CONFIG.locationNote}</p>
                      <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#FAF6F0]/75">
                        Visit our fragrance counter in person or select Get Directions below for
                        turn-by-turn navigation on Google Maps.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#8C6820]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Store Address
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#1E1916]">
                      {SITE_CONFIG.businessAddress === 'YOUR_BUSINESS_ADDRESS'
                        ? 'Flagship Fragrance House & Wholesale Counter, India'
                        : SITE_CONFIG.businessAddress}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-[#52463D]">
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[#8C6820]" aria-hidden="true" />
                        <span className="tabular-nums">{SITE_CONFIG.displayPhone}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-[#8C6820]" aria-hidden="true" />
                        <span>{SITE_CONFIG.email}</span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#8C6820]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      Opening Hours
                    </p>
                    <ul className="mt-2 space-y-2 text-sm text-[#1E1916]">
                      {SITE_CONFIG.openingHours.map((slot) => (
                        <li key={slot.days} className="flex flex-col">
                          <span className="text-xs font-medium text-[#6B5A4B]">{slot.days}</span>
                          <span className="tabular-nums">{slot.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1916]/10 pt-5">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-[#1A110B] bg-[#1A110B] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFC27E] transition-colors hover:bg-[#2E1F14] hover:text-[#FAF6F0] whitespace-nowrap"
                  >
                    Get Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <div className="flex items-center gap-4 text-xs font-medium text-[#52463D]">
                    {SITE_CONFIG.socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 transition-colors hover:text-[#8C6820] hover:underline"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
