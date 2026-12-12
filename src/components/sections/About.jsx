import { about, profile } from '../../data/profile.js';
import { Icon } from '../../lib/icons.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={<>From computer science fundamentals to <span className="em text-gradient">end-to-end</span> engineering.</>}
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:col-start-4">
          <Reveal>
            <p className="text-xl leading-[1.55] tracking-[-0.01em] text-fg sm:text-[1.4rem]">{profile.intro}</p>
          </Reveal>
          <div className="mt-10 space-y-6 border-t border-white/[0.06] pt-10">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * (i + 1)}>
                <p className="leading-[1.75] text-fg-muted">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="lg:col-span-3 lg:col-start-10">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5">Cross-functional</p>
            <ul className="space-y-1">
              {about.strengths.map((s) => (
                <li key={s.title} className="group flex gap-3.5 border-b border-white/[0.06] py-4 last:border-0">
                  <Icon name={s.icon} className="mt-0.5 size-4 shrink-0 text-fg-dim transition-colors group-hover:text-accent" strokeWidth={1.75} aria-hidden />
                  <div>
                    <p className="text-[0.92rem] font-medium tracking-tight text-fg">{s.title}</p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-fg-dim">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
