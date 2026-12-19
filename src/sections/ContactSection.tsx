import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { Badge, Button, GlassCard, MagneticButton } from '@/components/ui';
import { personalProfile } from '@/data/personal';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  /** Honeypot spam trap — hidden from real users. */
  website: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
};

const MAX_MESSAGE = 2000;

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const linkedIn = personalProfile.socialLinks.find(
    (s) => s.platform === 'linkedin'
  );
  const gitHub = personalProfile.socialLinks.find(
    (s) => s.platform === 'github'
  );

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (
      form.phone.trim() &&
      !/^[0-9+\-()\s]{7,25}$/.test(form.phone.trim())
    ) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Subject must be at least 3 characters.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitState({ type: 'idle', message: '' });

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitState({
          type: 'error',
          message:
            data?.error ||
            'Unable to send your message right now. Please try again later.',
        });
        return;
      }

      setForm(INITIAL_FORM);
      setFieldErrors({});
      setSubmitState({
        type: 'success',
        message:
          data?.message ||
          `Thank you for contacting ${personalProfile.fullName}. Your message has been received.`,
      });
    } catch {
      setSubmitState({
        type: 'error',
        message:
          'Could not reach the backend API server. Start it with `npm run server` to test submissions locally.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] transition-colors focus:border-[var(--color-primary-bright)] focus:outline-none';

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="section-rule mb-16 sm:mb-20" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Info */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="space-y-3">
              <Badge tone="secondary">Get In Touch</Badge>
              <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl">
                Start a{' '}
                <span className="text-gradient-accent">Conversation.</span>
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                Send a message directly regarding Data Analyst opportunities,
                collaborations, or project discussions. All submissions are
                validated and stored securely on the backend.
              </p>
            </div>

            <GlassCard className="space-y-4 p-5">
              <div>
                <p className="font-display text-lg font-semibold text-[var(--color-text)]">
                  {personalProfile.fullName}
                </p>
                <p className="font-mono text-xs text-[var(--color-secondary)] uppercase">
                  {personalProfile.role}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-[var(--color-border)] pt-4 text-sm">
                <div className="flex items-center gap-2.5 text-[var(--color-text-secondary)]">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-primary-bright)]" />
                  {personalProfile.email ? (
                    <a
                      href={`mailto:${personalProfile.email}`}
                      className="hover:text-[var(--color-text)]"
                    >
                      {personalProfile.email}
                    </a>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      Email pending resume configuration
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 text-[var(--color-text-secondary)]">
                  <Github className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                  {gitHub ? (
                    <a
                      href={gitHub.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[var(--color-text)]"
                    >
                      GitHub
                    </a>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      GitHub (URL not provided yet)
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 text-[var(--color-text-secondary)]">
                  <Linkedin className="h-4 w-4 shrink-0 text-[var(--color-gold)]" />
                  {linkedIn ? (
                    <a
                      href={linkedIn.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[var(--color-text)]"
                    >
                      LinkedIn
                    </a>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      LinkedIn (URL not provided yet)
                    </span>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Validated Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7"
          >
            <GlassCard sheen className="p-6 sm:p-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot anti-spam trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={inputClass}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-[#FF8066]">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className={inputClass}
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-[#FF8066]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      maxLength={30}
                      placeholder="+91 ..."
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className={inputClass}
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-[#FF8066]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
                    >
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      maxLength={140}
                      placeholder="Data Analyst Role / Collaboration"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      className={inputClass}
                    />
                    {fieldErrors.subject && (
                      <p className="text-xs text-[#FF8066]">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
                    >
                      Message *
                    </label>
                    <span className="font-mono text-[10px] text-[var(--color-muted)]">
                      {form.message.length} / {MAX_MESSAGE}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={MAX_MESSAGE}
                    placeholder="Tell me about the opportunity or project..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className={inputClass}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-[#FF8066]">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {submitState.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--color-primary-bright)]/40 bg-[var(--color-primary-soft)] px-4 py-3 text-xs text-[var(--color-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                {submitState.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[#FF8066]/40 bg-[#FF8066]/10 px-4 py-3 text-xs text-[#FF8066]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                <div className="pt-1">
                  <MagneticButton className="w-full sm:w-auto">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={submitting}
                      className="w-full sm:w-auto"
                      rightIcon={<Send className="h-4 w-4" />}
                    >
                      Send Message
                    </Button>
                  </MagneticButton>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
