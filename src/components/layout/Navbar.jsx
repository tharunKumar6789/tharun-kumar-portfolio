import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../../data/profile.js';
import useActiveSection from '../../hooks/useActiveSection.js';
import useScrolled from '../../hooks/useScrolled.js';
import ResumeButton from '../ui/ResumeButton.jsx';

const CommandPalette = lazy(() => import('./CommandPalette.jsx'));
const ids = navLinks.map((l) => l.id);
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export default function Navbar() {
  const active = useActiveSection(ids);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const toggleRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  const closePalette = useCallback(() => setPalette(false), []);

  // Global shortcut: Ctrl/⌘ + K
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Mobile menu: Escape closes, background scroll locked
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`relative mx-3 mt-3 flex max-w-7xl items-center justify-between overflow-hidden rounded-full py-2 pr-2 pl-3 transition-all duration-500 sm:mx-6 xl:mx-auto ${
            scrolled || open ? 'glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)]' : 'border border-transparent'
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 rounded-full" title="Back to top">
            <span aria-hidden className="grid size-8 place-items-center rounded-full border border-white/10 bg-ink-800 font-serif text-[0.95rem] italic text-fg">
              {profile.initials}
            </span>
            <span className="sr-only text-sm font-medium tracking-tight text-fg sm:not-sr-only">{profile.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-0.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.82rem] transition-colors ${active === l.id ? 'text-fg' : 'text-fg-muted hover:text-fg'}`}
                  >
                    {active === l.id && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPalette(true)}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-white/10 px-3 font-mono text-[0.7rem] text-fg-dim transition-colors hover:border-white/20 hover:text-fg lg:inline-flex"
              aria-label={`${isMac ? 'Command' : 'Ctrl'} K, open command palette`}
              aria-keyshortcuts="Control+K Meta+K"
              title="Command palette"
            >
              {isMac ? <Command className="size-3" aria-hidden /> : <span>Ctrl</span>} K
            </button>
            <ResumeButton size="sm" label="Resume" className="hidden sm:inline-flex" />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-9 place-items-center rounded-full border border-white/10 text-fg md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>

          {/* Reading progress */}
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className={`absolute inset-x-6 bottom-0 h-px origin-left bg-gradient-to-r from-accent via-accent-2 to-accent transition-opacity ${scrolled ? 'opacity-70' : 'opacity-0'}`}
          />
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass mx-3 mt-2 rounded-3xl p-3 sm:mx-6 md:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline gap-3 rounded-2xl px-4 py-3 text-lg tracking-tight ${active === l.id ? 'bg-white/[0.06] text-fg' : 'text-fg-muted'}`}
                    >
                      <span className="font-mono text-[0.65rem] text-fg-dim">0{i + 1}</span>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-white/[0.06] px-1 pt-3">
                <ResumeButton size="md" className="w-full" />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {palette && (
          <Suspense fallback={null}>
            <CommandPalette onClose={closePalette} />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  );
}
