import { disciplines } from '../../data/profile.js';
import { Icon } from '../../lib/icons.jsx';
import Reveal from '../ui/Reveal.jsx';

/** The 30-second recruiter summary: one hairline bar, four disciplines, where each was applied. */
export default function AtAGlance() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="overview-title" className="sr-only">Disciplines at a glance</h2>
        <Reveal>
          <ul className="grid gap-px overflow-hidden rounded-[1.25rem] border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((d, i) => (
              <li
                key={d.key}
                className="group relative bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900"
              >
                <span aria-hidden className="absolute inset-x-7 top-0 h-px scale-x-0 bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <Icon name={d.icon} className="size-5 text-accent" strokeWidth={1.5} aria-hidden />
                  <span className="font-mono text-[0.65rem] text-fg-dim">0{i + 1} / 04</span>
                </div>
                <h3 className="mt-8 text-xl font-medium tracking-tight text-fg">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{d.text}</p>
                <p className="mt-6 font-mono text-[0.68rem] leading-relaxed text-fg-dim">
                  <span className="text-fg-muted">Applied on</span> {d.projects.join(', ')}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
