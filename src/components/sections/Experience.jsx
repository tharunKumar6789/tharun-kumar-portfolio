import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { experience } from '../../data/profile.js';
import { Icon } from '../../lib/icons.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SpotlightCard from '../ui/SpotlightCard.jsx';
import Tag from '../ui/Tag.jsx';
import Text from '../ui/Text.jsx';
import SwipeDots from '../ui/SwipeDots.jsx';
import useSwipe from '../../hooks/useSwipe.js';

/** Scrollytelling: sticky organisation rail with a role index that tracks the card in view. */
export default function Experience() {
  const e = experience;
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const swipe = useSwipe('Roles');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(Number(en.target.dataset.index))),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title={<>One internship, <span className="em text-gradient">six</span> engineering roles.</>}
      intro="My work at Zentitude Technologies has covered several disciplines. Each card below is one of the roles I've taken on."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Sticky rail */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div className="card p-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-accent/25 to-accent-2/10 font-serif text-xl italic text-fg">
                    Z
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-fg">{e.organization}</h3>
                    <p className="text-sm text-fg-muted">{e.position}</p>
                  </div>
                </div>
                <dl className="mt-5 space-y-2 border-t border-white/[0.06] pt-5 text-sm text-fg-muted">
                  <div className="flex items-center gap-2.5">
                    <dt className="sr-only">Period</dt>
                    <CalendarDays className="size-4 text-fg-dim" aria-hidden />
                    <dd><Text>{e.period}</Text></dd>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <dt className="sr-only">Location</dt>
                    <MapPin className="size-4 text-fg-dim" aria-hidden />
                    <dd><Text>{e.location}</Text></dd>
                  </div>
                </dl>
                <p className="mt-5 text-sm leading-relaxed text-fg-dim">{e.summary}</p>
              </div>
            </Reveal>

            <nav aria-label="Roles" className="mt-6 hidden lg:block">
              <ol className="relative space-y-0.5 border-l border-white/[0.08]">
                {e.roles.map((r, i) => (
                  <li key={r.title}>
                    <a
                      href={`#role-${i}`}
                      aria-current={active === i ? 'true' : undefined}
                      className={`relative flex items-baseline gap-3 py-2 pl-5 text-sm transition-colors ${active === i ? 'text-fg' : 'text-fg-dim hover:text-fg-muted'}`}
                    >
                      {active === i && (
                        <motion.span layoutId="role-marker" className="absolute top-0 bottom-0 -left-px w-px bg-gradient-to-b from-accent to-accent-2" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />
                      )}
                      <span className="font-mono text-[0.65rem]">0{i + 1}</span>
                      {r.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        {/* Role cards — phone: swipe carousel; tablet/desktop: vertical list */}
        <div className="min-w-0 lg:col-span-8">
        <p className="eyebrow mb-4 sm:hidden">Six roles · swipe</p>
        <ol
          ref={swipe.ref}
          {...swipe.containerProps}
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 items-start gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:block sm:space-y-4 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {e.roles.map((r, i) => (
            <li key={r.title} id={`role-${i}`} data-index={i} ref={(el) => (refs.current[i] = el)} className="w-[86%] shrink-0 snap-start scroll-mt-28 sm:w-auto">
              <Reveal className="h-full">
                <SpotlightCard className={`h-full p-6 sm:p-8 ${active === i ? 'border-white/[0.13]' : ''}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className={`grid size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-500 ${active === i ? 'border-accent/40 bg-accent/10 text-accent' : 'border-white/10 bg-ink-800 text-fg-muted'}`}>
                        <Icon name={r.icon} className="size-5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h4 className="text-xl leading-snug font-medium tracking-tight text-fg sm:text-2xl">{r.title}</h4>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {r.projects.map((p) => <Tag key={p} tone="accent">{p}</Tag>)}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-fg-dim">0{i + 1}</span>
                  </div>
                  <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6 sm:pl-[3.75rem]">
                    {r.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg-muted">
                        <span aria-hidden className="mt-[0.65rem] h-px w-3 shrink-0 bg-fg-dim" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
        <SwipeDots count={e.roles.length} active={swipe.active} onSelect={swipe.scrollTo} label="Role" />
        </div>
      </div>
    </Section>
  );
}
