import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import ResumeButton from '../ui/ResumeButton.jsx';

/**
 * Phone-only floating actions. Appears after the hero, hides while the
 * contact section or footer is on screen (where the same actions already live).
 */
export default function MobileActionBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const targets = [document.getElementById('contact'), document.getElementById('site-footer')].filter(Boolean);
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setAtContact(visible.size > 0);
    }, { rootMargin: '0px 0px -30% 0px' });
    targets.forEach((t) => io.observe(t));

    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  const show = pastHero && !atContact;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="mx-auto flex max-w-md items-center gap-2 rounded-full border border-white/10 bg-ink-900/95 p-1.5 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <a
              href="#contact"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-ink-950 transition-transform active:scale-[0.97]"
            >
              <MessageSquare className="size-4" aria-hidden />
              Let&apos;s talk
            </a>
            <ResumeButton size="md" label="Resume" className="h-11 flex-1 active:scale-[0.97]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
