import { useState } from 'react';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import { motion } from 'framer-motion';
import { skills } from '../../data/profile.js';
import { Icon } from '../../lib/icons.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import TechIcon from '../ui/TechIcon.jsx';

export default function Skills() {
  const [focus, setFocus] = useState(null);
  // Dim-to-focus only with a real pointer; taps on phones would leave cards stuck dimmed
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');

  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Technical Skills"
      title={<>A toolkit that spans the <span className="em text-gradient">whole lifecycle.</span></>}
      intro={<>From writing code to testing it, automating it, deploying it and evaluating intelligent systems.<span className="hidden md:inline"> Hover or focus a category to highlight it.</span></>}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, gi) => {
          const dimmed = focus !== null && focus !== gi;
          return (
            <Reveal key={group.category} delay={(gi % 3) * 0.06}>
              <div
                onMouseEnter={() => canHover && setFocus(gi)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => canHover && setFocus(gi)}
                onBlur={() => setFocus(null)}
                tabIndex={0}
                className={`card h-full p-5 transition-all duration-300 sm:p-6 hover:border-white/[0.14] ${
                  dimmed ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-ink-800 text-accent">
                    <Icon name={group.icon} className="size-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-base font-medium text-fg">{group.category}</h3>
                  <span className="ml-auto font-mono text-[0.7rem] text-fg-dim">{group.items.length}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((s, i) => (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.04 }}
                      className="group/skill flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[0.82rem] text-fg-muted transition-colors hover:border-accent/30 hover:text-fg"
                    >
                      <TechIcon name={s.icon} className="size-4 shrink-0 text-fg-dim transition-colors group-hover/skill:text-accent" />
                      <span>{s.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}

        {/* Closing card fills the grid's last slot */}
        <Reveal delay={0.12} className="sm:col-span-2 lg:col-span-2">
          <div className="card flex h-full flex-col justify-center overflow-hidden p-6 sm:p-8">
            <div aria-hidden className="absolute -right-20 -bottom-24 size-64 rounded-full bg-accent-2/10 blur-3xl" />
            <p className="eyebrow mb-3">How it fits together</p>
            <p className="relative max-w-xl text-2xl leading-[1.25] tracking-[-0.025em] text-fg sm:text-[1.9rem]">
              I write the code, <span className="text-fg-muted">test what's built,</span> automate the checks,{' '}
              <span className="text-fg-muted">ship it,</span> and{' '}
              <span className="em text-accent-gradient">evaluate the models behind it.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
