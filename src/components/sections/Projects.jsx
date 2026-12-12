import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { projectFilters, projects } from '../../data/profile.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import Section from '../ui/Section.jsx';
import ProjectDetail from './ProjectDetail.jsx';

const ease = [0.22, 1, 0.36, 1];

/**
 * Editorial project index.
 * Desktop: list on the left, sticky detail pane on the right (hover / focus / click to preview).
 * Mobile: the same list becomes an accordion.
 */
export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(projects[0].id);
  const [openId, setOpenId] = useState(projects[0].id); // mobile accordion
  const desktop = useMediaQuery('(min-width: 1024px)');

  const visible = projects.filter((p) => filter === 'all' || p.categories.includes(filter));
  const current = visible.find((p) => p.id === activeId) || visible[0];

  const choose = (f) => {
    setFilter(f);
    const first = projects.find((p) => f === 'all' || p.categories.includes(f));
    if (first) { setActiveId(first.id); setOpenId(first.id); }
  };

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Selected Work"
      title={<>Real products, real systems, <span className="em text-gradient">real data.</span></>}
      intro="Five projects across product software, industrial visualization and machine learning. Filter by discipline to see where each kind of work happened."
    >
      <LayoutGroup>
        <div role="toolbar" aria-label="Filter projects by discipline" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {projectFilters.map((f) => {
            const count = f.key === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f.key)).length;
            const on = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => choose(f.key)}
                aria-pressed={on}
                className={`relative min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors active:scale-[0.97] ${on ? 'border-transparent text-ink-950' : 'border-white/10 text-fg-muted hover:border-white/20 hover:text-fg'}`}
              >
                {on && <motion.span layoutId="project-filter" className="absolute inset-0 -z-10 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                {f.label}
                <span className={`ml-2 font-mono text-[0.68rem] ${on ? 'text-ink-950/55' : 'text-fg-dim'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Index list */}
          <ol className="min-w-0 border-t border-white/[0.08] lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((p) => {
                const idx = projects.indexOf(p);
                const isActive = desktop ? current?.id === p.id : openId === p.id;
                return (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.4, ease }}
                    className="border-b border-white/[0.08]"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => desktop && setActiveId(p.id)}
                      onFocus={() => desktop && setActiveId(p.id)}
                      onClick={() => (desktop ? setActiveId(p.id) : setOpenId((o) => (o === p.id ? null : p.id)))}
                      aria-expanded={isActive}
                      aria-controls={desktop ? 'project-pane' : `project-panel-${p.id}`}
                      className="group relative flex w-full items-center gap-5 py-6 text-left"
                    >
                      <span aria-hidden className={`absolute top-0 left-0 h-px bg-gradient-to-r from-accent to-accent-2 transition-all duration-500 ${isActive ? 'w-full' : 'w-0'}`} />
                      <span className={`font-mono text-xs transition-colors ${isActive ? 'text-accent' : 'text-fg-dim'}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-2xl font-medium tracking-[-0.03em] transition-colors duration-300 sm:text-[1.75rem] ${isActive ? 'text-fg' : 'text-fg-muted group-hover:text-fg'}`}>
                          {p.name}
                          {p.featured && <span className="em ml-2 align-middle text-base text-accent-2">featured</span>}
                        </span>
                        <span className="mt-1.5 block truncate font-mono text-[0.7rem] tracking-wide text-fg-dim">{p.roles.join(' · ')}</span>
                      </span>
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isActive ? 'border-accent/40 bg-accent/10 text-accent' : 'border-white/10 text-fg-dim group-hover:text-fg'}`}>
                        {desktop ? (
                          <ArrowUpRight className={`size-4 transition-transform duration-300 ${isActive ? 'rotate-45' : ''}`} aria-hidden />
                        ) : (
                          <Plus className={`size-4 transition-transform duration-300 ${isActive ? 'rotate-45' : ''}`} aria-hidden />
                        )}
                      </span>
                    </button>

                    {/* Mobile accordion panel */}
                    {!desktop && (
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            id={`project-panel-${p.id}`}
                            role="region"
                            aria-label={`${p.name} details`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease }}
                            className="overflow-hidden"
                          >
                            <div className="pb-8">
                              <ProjectDetail project={p} compact />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          {/* Desktop sticky detail pane */}
          {desktop && current && (
            <div className="min-w-0 lg:col-span-7">
              <div id="project-pane" role="region" aria-live="polite" aria-label={`${current.name} details`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <ProjectDetail project={current} index={projects.indexOf(current)} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </LayoutGroup>
    </Section>
  );
}
