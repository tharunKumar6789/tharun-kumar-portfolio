import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';

/**
 * Contact form.
 * - If VITE_CONTACT_ENDPOINT is set (e.g. a Formspree endpoint), the message is POSTed as JSON.
 * - Otherwise it falls back to opening the visitor's mail client with the message pre-filled.
 * See README.md → "Contact form".
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const empty = { name: '', email: '', subject: '', message: '', company_website: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Please write at least a short message (10+ characters).';
  return e;
}

function Field({ id, label, error, as = 'input', optional, ...props }) {
  const Cmp = as;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm text-fg-muted">
        {label}
        {optional && <span className="text-xs text-fg-dim">Optional</span>}
      </label>
      <Cmp
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-ink-900/80 px-4 py-3 text-[0.95rem] text-fg placeholder:text-fg-dim transition-colors outline-none focus:border-accent/60 focus:ring-4 focus:ring-accent/10 ${
          error ? 'border-red-400/50' : 'border-white/10 hover:border-white/20'
        } ${as === 'textarea' ? 'min-h-36 resize-y' : ''}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.company_website) return; // honeypot: bots fill hidden fields
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    const subject = values.subject.trim() || `Portfolio inquiry from ${values.name.trim()}`;

    if (!ENDPOINT) {
      const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
      window.location.href = `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject,
          message: values.message.trim(),
          _replyto: values.email.trim(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues(empty);
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card h-full p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" autoComplete="name" placeholder="Your name" value={values.name} onChange={update} error={errors.name} required />
        <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={update} error={errors.email} required />
      </div>
      <div className="mt-5">
        <Field id="subject" label="Subject" optional placeholder="Role, project or question" value={values.subject} onChange={update} />
      </div>
      <div className="mt-5">
        <Field id="message" as="textarea" label="Message" placeholder="Tell me a little about the opportunity…" value={values.message} onChange={update} error={errors.message} required />
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px]" >
        <label htmlFor="company_website">Website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" value={values.company_website} onChange={update} />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button as="button" type="submit" size="lg" disabled={status === 'sending'}>
          {status === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </Button>

        <div aria-live="polite" className="min-h-5 text-sm">
          <AnimatePresence mode="wait">
            {status === 'sent' && (
              <motion.p key="sent" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-success">
                <CheckCircle2 className="size-4" /> Thanks! Your message has been sent.
              </motion.p>
            )}
            {status === 'mailto' && (
              <motion.p key="mailto" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-fg-muted">
                <CheckCircle2 className="size-4 text-success" /> Opening your email app…
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p key="error" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-red-300">
                <AlertCircle className="size-4" /> Something went wrong. Please email me directly.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
