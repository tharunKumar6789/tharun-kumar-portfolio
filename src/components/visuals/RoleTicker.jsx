import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/** "Currently working as <role>" with a vertical text swap. */
export default function RoleTicker({ roles, interval = 2600 }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), interval);
    return () => clearInterval(t);
  }, [roles.length, interval, reduce]);

  return (
    <p className="font-mono text-[0.8rem] leading-[1.6em] tracking-wide text-fg-dim">
      <span aria-hidden>
        <span className="text-fg-dim">~/currently </span>
        <span className="text-fg-muted">→ </span>
      </span>
      <span aria-hidden className="relative inline-block h-[1.6em] w-[28ch] overflow-hidden align-bottom">
        <AnimatePresence initial={false}>
          <motion.span
            key={roles[i]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 whitespace-nowrap text-fg"
          >
            {roles[i]}
            <span className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-pulse bg-accent/70" />
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only">Roles: {roles.join(', ')}</span>
    </p>
  );
}
