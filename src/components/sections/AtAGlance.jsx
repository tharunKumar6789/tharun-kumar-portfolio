import { disciplines } from '../../data/profile.js';
import { Icon } from '../../lib/icons.jsx';
import useSwipe from '../../hooks/useSwipe.js';
import Reveal from '../ui/Reveal.jsx';
import SwipeDots from '../ui/SwipeDots.jsx';

/**
 * The 30-second recruiter summary: four disciplines and where each was applied.
 * Phone: swipeable cards. Tablet/desktop: one hairline-divided bar.
 */
export default function AtAGlance() {
  const { ref, active, scrollTo, containerProps } = useSwipe('Disciplines');

  return (
    <section id="overview" aria-labelledby="overview-title" className="relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="overview-title" className="sr-only">Disciplines at a glance</h2>
        <Reveal>
          <p className="eyebrow mb-4 sm:hidden">What I do · swipe</p>
          <ul
            ref={ref}
            {...containerProps}
            className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-[1.25rem] sm:border sm:border-white/[0.07] sm:bg-white/[0.06] sm:p-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
          >
            {disciplines.map((d, i) => (
              <li
                key={d.key}
                className="group relative w-[82%] shrink-0 snap-start rounded-2xl border border-white/[0.07] bg-ink-950 p-6 transition-colors duration-500 hover:bg-ink-900 sm:w-auto sm:rounded-none sm:border-0 sm:p-7"
              >
                <span aria-hidden className="absolute inset-x-7 top-0 h-px scale-x-0 bg-gradient-to-r from-accent to-accent-2 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <Icon name={d.icon} className="size-5 text-accent" strokeWidth={1.5} aria-hidden />
                  <span className="font-mono text-[0.65rem] text-fg-dim">0{i + 1} / 04</span>
                </div>
                <h3 className="mt-6 text-xl font-medium tracking-tight text-fg sm:mt-8">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{d.text}</p>
                <p className="mt-5 font-mono text-[0.68rem] leading-relaxed text-fg-dim sm:mt-6">
                  <span className="text-fg-muted">Applied on</span> {d.projects.join(', ')}
                </p>
              </li>
            ))}
          </ul>
          <SwipeDots count={disciplines.length} active={active} onSelect={scrollTo} label="Discipline" />
        </Reveal>
      </div>
    </section>
  );
}
