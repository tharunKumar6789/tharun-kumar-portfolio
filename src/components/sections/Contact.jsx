import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { Github, Linkedin } from '../../lib/brand.js';
import { profile } from '../../data/profile.js';
import Reveal from '../ui/Reveal.jsx';
import ResumeButton from '../ui/ResumeButton.jsx';
import Section from '../ui/Section.jsx';
import ContactForm from './ContactForm.jsx';

function ChannelRow({ icon: I, label, value, href, placeholder }) {
  const inner = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-800 text-fg-muted transition-colors group-hover:text-accent">
        <I className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-fg-dim">{label}</span>
        <span className={`block truncate text-sm ${placeholder ? 'placeholder' : 'text-fg'}`}>{value}</span>
      </span>
    </>
  );
  if (!href) return <div className="flex items-center gap-4 rounded-2xl px-3 py-3">{inner}</div>;
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-white/[0.03]"
    >
      {inner}
    </a>
  );
}

export default function Contact() {
  const { email, github, linkedin } = profile.contact;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something <span className="em text-gradient">reliable.</span>
        </>
      }
      intro="I'm open to opportunities in QA engineering, software development, AI/ML and forward deployed engineering. Send a message and I'll get back to you."
    >
      <Reveal className="mb-12 lg:mb-16">
        <a
          href={`mailto:${email}`}
          className="group inline-flex max-w-full items-center gap-4 border-b border-white/10 pb-3 text-[clamp(1.35rem,4.2vw,3.25rem)] font-medium tracking-[-0.04em] text-fg transition-colors hover:border-accent/60"
        >
          <span className="truncate">{email}</span>
          <ArrowUpRight className="size-[0.8em] shrink-0 text-fg-dim transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" aria-hidden />
        </a>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <div className="card flex h-full flex-col p-3 sm:p-4">
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <ChannelRow icon={Mail} label="Email" value={email} href={`mailto:${email}`} />
              </div>
              <button
                type="button"
                onClick={copy}
                className="mr-2 grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-fg-muted transition-colors hover:text-fg"
                aria-label={copied ? 'Email copied' : 'Copy email address'}
              >
                {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
              </button>
            </div>
            <div className="mx-3 h-px bg-white/[0.05]" />
            <ChannelRow
              icon={Github}
              label="GitHub"
              value={github ? github.replace(/^https?:\/\/(www\.)?/, '') : 'Add GitHub profile URL'}
              href={github}
              placeholder={!github}
            />
            <div className="mx-3 h-px bg-white/[0.05]" />
            <ChannelRow
              icon={Linkedin}
              label="LinkedIn"
              value={linkedin ? linkedin.replace(/^https?:\/\/(www\.)?/, '') : 'Add LinkedIn profile URL'}
              href={linkedin}
              placeholder={!linkedin}
            />

            <div className="mt-auto rounded-2xl border border-white/[0.06] bg-gradient-to-br from-accent/[0.07] to-accent-2/[0.05] p-5">
              <p className="font-display text-lg text-fg">Prefer the full picture?</p>
              <p className="mt-1 text-sm text-fg-muted">Download my resume for a one-page summary.</p>
              <ResumeButton variant="primary" className="mt-4" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
