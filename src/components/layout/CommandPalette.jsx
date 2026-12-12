import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Copy, CornerDownLeft, FileText, Hash, Mail, Search } from 'lucide-react';
import { navLinks, profile } from '../../data/profile.js';
import { Github, Linkedin } from '../../lib/brand.js';
import { useResume } from '../../hooks/useResume.jsx';

/**
 * Ctrl/⌘ + K command palette (WAI-ARIA combobox + listbox).
 * Lazy-loaded the first time it opens.
 */
export default function CommandPalette({ onClose }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();
  const { available, url } = useResume();
  const { email, github, linkedin } = profile.contact;

  const commands = useMemo(() => {
    const go = (id) => () => {
      onClose();
      // wait for the scroll lock to release before scrolling
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', `#${id}`);
      }, 60);
    };
    const open = (href) => () => { window.open(href, href.startsWith('http') ? '_blank' : '_self', 'noopener'); onClose(); };
    return [
      ...[{ id: 'top', label: 'Home' }, ...navLinks, { id: 'ml-workflow', label: 'ML Workflow' }].map((l) => ({
        group: 'Navigate', label: l.label, icon: Hash, run: go(l.id), keywords: l.id,
      })),
      {
        group: 'Actions', label: 'Copy email address', hint: email, icon: Copy, keywords: 'mail contact',
        run: async () => {
          try { await navigator.clipboard.writeText(email); setToast('Email copied'); setTimeout(onClose, 700); } catch { open(`mailto:${email}`)(); }
        },
      },
      { group: 'Actions', label: 'Send an email', hint: email, icon: Mail, run: open(`mailto:${email}`), keywords: 'contact hire' },
      available
        ? { group: 'Actions', label: 'Download resume', icon: FileText, keywords: 'cv pdf', run: () => { const a = document.createElement('a'); a.href = url; a.download = ''; a.click(); onClose(); } }
        : { group: 'Actions', label: 'Request resume', hint: 'via email', icon: FileText, keywords: 'cv pdf', run: open(`mailto:${email}?subject=${encodeURIComponent('Resume request')}`) },
      github && { group: 'Links', label: 'GitHub', icon: Github, run: open(github) },
      linkedin && { group: 'Links', label: 'LinkedIn', icon: Linkedin, run: open(linkedin) },
    ].filter(Boolean);
  }, [available, url, email, github, linkedin, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.keywords || ''} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => { setIndex(0); }, [query]);

  useEffect(() => {
    const prev = document.activeElement;
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; prev?.focus?.({ preventScroll: true }); };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => (i + 1) % Math.max(results.length, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); results[index]?.run(); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'Tab') { e.preventDefault(); } // keep focus inside the dialog
  };

  let lastGroup = '';

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[14vh]" role="presentation">
      <motion.div
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_30px_120px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
          <Search className="size-4 text-fg-dim" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section or run an action…"
            className="h-14 flex-1 bg-transparent text-[0.95rem] text-fg placeholder:text-fg-dim outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[index] ? `${listId}-${index}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[0.65rem] text-fg-dim">ESC</kbd>
        </div>

        <ul ref={listRef} id={listId} role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-fg-dim">No results for “{query}”</li>}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? (lastGroup = c.group) : null;
            const active = i === index;
            return (
              <li key={`${c.group}-${c.label}`} role="none">
                {header && <p className="px-3 pt-3 pb-1.5 font-mono text-[0.62rem] tracking-[0.18em] text-fg-dim uppercase" aria-hidden>{header}</p>}
                <div
                  id={`${listId}-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={active}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => c.run()}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${active ? 'bg-white/[0.06] text-fg' : 'text-fg-muted'}`}
                >
                  <c.icon className={`size-4 shrink-0 ${active ? 'text-accent' : 'text-fg-dim'}`} aria-hidden />
                  <span className="flex-1">{c.label}</span>
                  {c.hint && <span className="hidden truncate font-mono text-[0.7rem] text-fg-dim sm:block">{c.hint}</span>}
                  {active && (c.group === 'Navigate' ? <ArrowRight className="size-3.5 text-fg-dim" /> : <CornerDownLeft className="size-3.5 text-fg-dim" />)}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[0.65rem] text-fg-dim">
          <span>{toast || `${profile.name} — portfolio`}</span>
          <span className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
