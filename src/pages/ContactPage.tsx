import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Loader2, Mail, Phone, Send } from 'lucide-react';
import { CV_DATA } from '../data/cvData';
import { BrandLogo } from '../components/BrandLogos';
import {
  formatInquiryBrief,
  validateContactInquiry,
  type ContactInquiryInput,
} from '../utils/portfolioFilters';

interface ContactPageProps {
  initialSubject?: string;
}

export function ContactPage({ initialSubject = '' }: ContactPageProps) {
  const [formState, setFormState] = useState<ContactInquiryInput>({
    clientName: '',
    clientEmail: '',
    subject: initialSubject,
    projectDetails: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInquiryInput, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setFormState((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const configuredSocials = CV_DATA.identity.configurableSocials.filter((s) => Boolean(s.url));
  const placeholderSocials = CV_DATA.identity.configurableSocials.filter((s) => !s.url);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CV_DATA.identity.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactInquiry(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedBrief(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Integration-ready brief preparation state (no backend endpoint configured yet)
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedBrief(formatInquiryBrief(formState));
    }, 350);
  };

  const mailtoUrl = submittedBrief
    ? `mailto:${CV_DATA.identity.email}?subject=${encodeURIComponent(
        `${formState.subject} — ${formState.clientName}`,
      )}&body=${encodeURIComponent(submittedBrief)}`
    : `mailto:${CV_DATA.identity.email}`;

  return (
    <section className="mx-auto max-w-6xl px-6 pt-10 md:pt-14">
      <div>
        <p className="text-xs font-medium tracking-wider text-[#D6B779]">
          INTERNATIONAL CLIENT INQUIRIES · {CV_DATA.identity.location.toUpperCase()}
        </p>
        <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-4xl font-semibold text-[#F5F5F7] md:text-5xl">
          Let&apos;s Create Something Extraordinary.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
          I welcome inquiries from international clients, agencies, business owners, and content
          creators. Share your project goals below or reach out through any configured channel.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels & Configurable Links */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#D6B779]/20 bg-[#17171F] p-6">
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
              Direct Contact &amp; Profiles
            </h2>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B0B0F] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#D6B779]" />
                  <a
                    href={`mailto:${CV_DATA.identity.email}`}
                    className="truncate text-sm text-[#F5F5F7] hover:text-[#D6B779]"
                  >
                    {CV_DATA.identity.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-xs text-[#D6B779] hover:border-[#D6B779]"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={`tel:${CV_DATA.identity.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B0B0F] px-4 py-3 text-sm text-[#F5F5F7] transition-colors hover:border-[#D6B779]/50"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#7C3AED]" />
                  <span className="tabular-nums">{CV_DATA.identity.phone}</span>
                </span>
                <span className="text-xs text-[#A1A1AA]">Phone / WhatsApp</span>
              </a>
            </div>

            <h3 className="mt-6 text-xs font-semibold tracking-wide text-[#A1A1AA]">
              Configured Profiles
            </h3>
            <div className="mt-3 grid gap-2.5">
              {configuredSocials.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B0B0F] px-4 py-3 text-sm text-[#F5F5F7] transition-colors hover:border-[#D6B779]/50"
                >
                  <span className="flex items-center gap-3">
                    <BrandLogo logoKey={social.key} className="h-5 w-5" />
                    <span>
                      {social.label} ({social.handle})
                    </span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]" />
                </a>
              ))}
            </div>

            {placeholderSocials.length > 0 && (
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                Additional placeholders ready to enable in configuration:{' '}
                {placeholderSocials.map((s) => s.label).join(', ')}.
              </p>
            )}
          </div>
        </div>

        {/* Integration-Ready Contact Form */}
        <div className="rounded-2xl border border-[#D6B779]/20 bg-[#17171F] p-6 md:p-8 lg:col-span-7">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F5F5F7]">
            Send a Project Inquiry
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
            Integration-ready form: connect a service such as Formspree or Firebase for automated
            server delivery, or prepare your inquiry below to send directly via your email client.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="client-name" className="block text-xs font-medium text-[#A1A1AA]">
                  Name *
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={formState.clientName}
                  onChange={(e) => setFormState({ ...formState, clientName: e.target.value })}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.clientName)}
                  className="mt-1.5 w-full rounded-xl border border-[#D6B779]/20 bg-[#0B0B0F] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:border-[#7C3AED] focus:outline-none"
                />
                {errors.clientName && (
                  <p className="mt-1 text-xs text-rose-400">{errors.clientName}</p>
                )}
              </div>

              <div>
                <label htmlFor="client-email" className="block text-xs font-medium text-[#A1A1AA]">
                  Email *
                </label>
                <input
                  id="client-email"
                  type="email"
                  value={formState.clientEmail}
                  onChange={(e) => setFormState({ ...formState, clientEmail: e.target.value })}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.clientEmail)}
                  className="mt-1.5 w-full rounded-xl border border-[#D6B779]/20 bg-[#0B0B0F] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:border-[#7C3AED] focus:outline-none"
                />
                {errors.clientEmail && (
                  <p className="mt-1 text-xs text-rose-400">{errors.clientEmail}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="project-subject" className="block text-xs font-medium text-[#A1A1AA]">
                Subject *
              </label>
              <input
                id="project-subject"
                type="text"
                value={formState.subject}
                onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                placeholder="e.g., Social Media Content Design & Canva Kit"
                aria-invalid={Boolean(errors.subject)}
                className="mt-1.5 w-full rounded-xl border border-[#D6B779]/20 bg-[#0B0B0F] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:border-[#7C3AED] focus:outline-none"
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="project-details" className="block text-xs font-medium text-[#A1A1AA]">
                Project Details *
              </label>
              <textarea
                id="project-details"
                rows={4}
                value={formState.projectDetails}
                onChange={(e) => setFormState({ ...formState, projectDetails: e.target.value })}
                placeholder="Share your platforms, deliverables, and timeline..."
                aria-invalid={Boolean(errors.projectDetails)}
                className="mt-1.5 w-full rounded-xl border border-[#D6B779]/20 bg-[#0B0B0F] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:border-[#7C3AED] focus:outline-none"
              />
              {errors.projectDetails && (
                <p className="mt-1 text-xs text-rose-400">{errors.projectDetails}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D6B779] to-[#B99A61] px-6 py-3 text-sm font-semibold text-[#0B0B0F] transition-all hover:brightness-110 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Preparing Inquiry...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Project Inquiry
                </>
              )}
            </button>
          </form>

          {submittedBrief && (
            <div className="mt-6 rounded-xl border border-[#D6B779]/35 bg-[#0B0B0F] p-5">
              <p className="text-xs font-semibold text-[#D6B779]">
                Inquiry Prepared — Backend Integration Notice
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                Your inquiry passed validation and is formatted below. Because no external form
                backend (such as Formspree or Firebase) is connected yet, click &ldquo;Open in Email
                App&rdquo; or copy your brief to send it directly to {CV_DATA.identity.email}.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 px-3 py-1.5 text-xs text-[#F5F5F7] hover:border-[#D6B779]"
                >
                  {copiedBrief ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedBrief ? 'Copied Brief' : 'Copy Brief'}
                </button>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1 rounded-md bg-[#7C3AED] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#6D28D9]"
                >
                  Open in Email App
                </a>
              </div>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-['JetBrains_Mono',monospace] text-xs text-[#A1A1AA]">
                {submittedBrief}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
