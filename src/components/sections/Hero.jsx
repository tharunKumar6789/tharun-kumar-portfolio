import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import ResumeButton from '../ui/ResumeButton.jsx';
import Rich from '../ui/Rich.jsx';
import HeroBackground from '../visuals/HeroBackground.jsx';
import RoleTicker from '../visuals/RoleTicker.jsx';
import Portrait from '../visuals/Portrait.jsx';

const ease = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease },
});

/** Name split into masked lines that slide up. */
function NameLine({ children, delay, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-center pt-28 pb-16 sm:pt-32 sm:pb-28 lg:pt-36">
      <HeroBackground />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:gap-16 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.p {...rise(0)} className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-4 pl-3 text-xs text-fg-muted backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {profile.position} at <span className="text-fg">{profile.organization}</span>
          </motion.p>

          <h1 className="mt-8 font-display text-[clamp(3rem,9.5vw,7.25rem)] leading-[0.88] font-semibold tracking-[-0.055em] text-fg uppercase">
            <NameLine delay={0.1}>D. Tharun</NameLine>
            <NameLine delay={0.2} className="text-gradient">Kumar</NameLine>
          </h1>

          <motion.div {...rise(0.45)} className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-lg font-medium tracking-tight text-fg sm:text-xl">{profile.title}</p>
            <span aria-hidden className="hidden h-4 w-px bg-white/15 sm:block" />
            <ul aria-label="Disciplines" className="flex flex-wrap items-center gap-1.5">
              {profile.disciplines.map((d) => (
                <li key={d} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[0.7rem] text-fg-muted">
                  {d}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.p {...rise(0.55)} className="mt-8 max-w-xl text-[1.65rem] leading-[1.2] tracking-[-0.025em] text-fg sm:text-[2rem]">
            <Rich emClassName="text-accent-gradient">{profile.headline}</Rich>
          </motion.p>

          <motion.div {...rise(0.65)} className="mt-6">
            <RoleTicker roles={profile.roles} />
          </motion.div>

          <motion.div {...rise(0.75)} className="mt-9 grid grid-cols-1 gap-3 min-[400px]:flex min-[400px]:flex-wrap sm:mt-10">
            <Button href="#projects" size="lg">
              View My Projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Button>
            <ResumeButton size="lg" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease }}
          className="w-full sm:mx-auto sm:max-w-[24rem] lg:col-span-5 lg:max-w-[26rem] lg:justify-self-end"
        >
          <div className="sm:hidden"><Portrait compact /></div>
          <div className="hidden sm:block"><Portrait /></div>
        </motion.div>
      </div>

      <motion.a
        href="#overview"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="group absolute bottom-8 left-5 hidden items-center gap-3 font-mono text-[0.68rem] tracking-[0.2em] text-fg-dim uppercase transition-colors hover:text-fg sm:left-8 md:flex xl:left-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/15">
          <motion.span
            className="mt-2 size-1 rounded-full bg-fg-muted"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        Scroll to explore
        <ArrowDownRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
      </motion.a>
    </section>
  );
}
