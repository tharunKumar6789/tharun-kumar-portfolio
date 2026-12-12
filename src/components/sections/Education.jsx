import { CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../../data/profile.js';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import Text from '../ui/Text.jsx';

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title={<>Grounded in <span className="em text-gradient">computer science.</span></>}>
      <ol className="relative ml-2 border-l border-white/10 sm:ml-6">
        {education.map((ed, i) => (
          <Reveal as="li" key={ed.degree} delay={i * 0.08} className="relative pb-2 pl-8 sm:pl-12">
            <span
              aria-hidden
              className="absolute top-7 left-0 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-accent/40 bg-ink-950 text-accent"
            >
              <GraduationCap className="size-4" />
            </span>
            <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-start">
              <div>
                <h3 className="text-2xl font-semibold text-fg">{ed.degree}</h3>
                <p className="mt-2 text-fg-muted">
                  <Text>{ed.institution}</Text>
                </p>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-fg-muted">
                  <Text>{ed.details}</Text>
                </p>
              </div>
              <dl className="flex flex-col gap-2 text-sm text-fg-muted md:items-end">
                <div className="flex items-center gap-2">
                  <dt className="sr-only">Period</dt>
                  <CalendarDays className="size-4 text-fg-dim" aria-hidden />
                  <dd><Text>{ed.period}</Text></dd>
                </div>
                <div className="flex items-center gap-2">
                  <dt className="sr-only">Location</dt>
                  <MapPin className="size-4 text-fg-dim" aria-hidden />
                  <dd><Text>{ed.location}</Text></dd>
                </div>
              </dl>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
