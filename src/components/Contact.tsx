import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/portfolio';
import { validateContactPayload } from '../utils/contactValidation';

interface FormStatus {
  type: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>({ type: 'idle' });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});

    const validation = validateContactPayload({
      name,
      email,
      subject,
      message,
      website,
    });

    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setStatus({ type: 'error', message: validation.error });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus({
          type: 'error',
          message:
            data.error ||
            `Unable to deliver message right now. Please email ${siteConfig.email} directly.`,
        });
        return;
      }

      setStatus({
        type: 'success',
        message: data.message || 'Thank you. Your message has been sent.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus({
        type: 'error',
        message: `Network error while sending. Please email ${siteConfig.email} directly.`,
      });
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-accent">Contact</p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
              Let&apos;s Connect and Build Something Meaningful.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Whether you would like to discuss Artificial Intelligence, academic
              collaboration, or technology-driven projects, reach out via phone,
              email, or the inquiry form.
            </p>

            <div className="mt-8 divide-y divide-line border-t border-line">
              <div className="flex items-center justify-between gap-3 py-3.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex min-h-[40px] items-center gap-3 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', siteConfig.email)}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {siteConfig.phones.map((phone) => (
                <div
                  key={phone.display}
                  className="flex items-center justify-between gap-3 py-3.5"
                >
                  <a
                    href={phone.href}
                    className="flex min-h-[40px] items-center gap-3 font-mono text-sm font-medium tabular-nums text-ink transition-colors hover:text-accent"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(phone.display, phone.display)}
                    aria-label={`Copy phone number ${phone.display}`}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:text-ink"
                  >
                    {copiedKey === phone.display ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}

              <div className="flex items-start gap-3 py-3.5 text-sm text-ink">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </div>

              <div className="py-3.5">
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-3 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <Github className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>github.com/MahirAshab149</span>
                </a>
              </div>

              {siteConfig.linkedinUrl && (
                <div className="py-3.5">
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[40px] items-center gap-3 text-sm font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Linkedin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-line bg-surface p-7 sm:p-9"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry or collaboration"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="mt-2 min-h-[44px] w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-2 w-full resize-y rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink px-6 py-2.5 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-xs font-medium text-muted underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Or email directly via mail client
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
