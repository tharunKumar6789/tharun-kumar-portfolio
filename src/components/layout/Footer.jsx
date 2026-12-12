import { ArrowUp, Mail } from 'lucide-react';
import { Github, Linkedin } from '../../lib/brand.js';
import { navLinks, profile } from '../../data/profile.js';
import Rich from '../ui/Rich.jsx';

export default function Footer() {
  const { email, github, linkedin } = profile.contact;
  const socials = [
    { href: `mailto:${email}`, label: 'Email', icon: Mail },
    github && { href: github, label: 'GitHub', icon: Github },
    linkedin && { href: linkedin, label: 'LinkedIn', icon: Linkedin },
  ].filter(Boolean);

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="max-w-md text-2xl leading-[1.25] tracking-[-0.025em] text-fg sm:text-[1.75rem]">
              <Rich emClassName="text-accent-gradient">{profile.headline}</Rich>
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-8">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-fg-muted transition-colors hover:text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow mb-4">Connect</p>
            <ul className="flex gap-2">
              {socials.map(({ href, label, icon: I }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 text-fg-muted transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-fg"
                  >
                    <I className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/[0.06] py-8 sm:flex-row sm:items-center">
          <p className="text-xs text-fg-dim">
            © {new Date().getFullYear()} {profile.name}. Designed &amp; engineered in React, Tailwind CSS &amp; Framer Motion.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 text-xs text-fg-muted transition-colors hover:text-fg">
            Back to top
            <span className="grid size-7 place-items-center rounded-full border border-white/10 transition-transform group-hover:-translate-y-0.5">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.22em] text-center text-[clamp(3rem,12.5vw,13.5rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-transparent uppercase select-none [background-clip:text] [-webkit-background-clip:text] bg-gradient-to-b from-white/[0.09] to-white/0"
      >
        Tharun Kumar
      </p>
    </footer>
  );
}
