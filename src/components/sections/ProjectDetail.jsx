import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { Github } from '../../lib/brand.js';
import Tag from '../ui/Tag.jsx';
import DataFlow from '../visuals/DataFlow.jsx';

/** Project detail — used in the desktop sticky pane and the mobile accordion. */
export default function ProjectDetail({ project: p, index, compact = false }) {
  const body = (
    <>
      <p className="text-[1.05rem] leading-relaxed text-fg">{p.description}</p>
      <p className="mt-4 border-l border-accent-2/60 pl-4 text-sm leading-relaxed text-fg-muted">
        <span className="em mr-1 text-base text-accent-2">Highlight —</span>
        {p.highlight}
      </p>

      <div className="mt-7">
        <p className="eyebrow mb-4">My contributions</p>
        <ul className={`grid gap-x-8 gap-y-3 ${p.contributions.length > 4 && !compact ? 'sm:grid-cols-2' : ''}`}>
          {p.contributions.map((c) => (
            <li key={c} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
              <Check className="mt-0.5 size-4 shrink-0 text-accent/80" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
      </div>

      {p.visual === 'dataflow' && <div className="mt-7"><DataFlow /></div>}

      {p.visual === 'pipeline' && (
        <a href="#ml-workflow" className="group mt-7 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-gradient-to-r from-accent/[0.08] to-accent-2/[0.06] px-5 py-4 text-sm text-fg transition-colors hover:border-white/15">
          <span>
            <span className="block font-medium">See the full ML workflow</span>
            <span className="text-xs text-fg-muted">Data → features → training → evaluation → prediction</span>
          </span>
          <ArrowDown className="size-4 text-accent transition-transform group-hover:translate-y-0.5" aria-hidden />
        </a>
      )}

      <div className="mt-7 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-6">
        {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>

      {(p.links.live || p.links.repo) && (
        <div className="mt-6 flex gap-5 text-sm">
          {p.links.live && (
            <a href={p.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fg hover:text-accent">
              Live <ArrowUpRight className="size-4" />
            </a>
          )}
          {p.links.repo && (
            <a href={p.links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-fg hover:text-accent">
              <Github className="size-4" /> Code
            </a>
          )}
        </div>
      )}
    </>
  );

  if (compact) return <div className="pl-[2.6rem]">{body}</div>;

  return (
    <article className="card overflow-hidden" aria-labelledby={`pane-${p.id}`}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <header className="relative flex items-end justify-between gap-6 overflow-hidden border-b border-white/[0.06] px-8 pt-8 pb-7">
        <span aria-hidden className="pointer-events-none absolute -top-6 -right-2 font-serif text-[9rem] leading-none italic text-white/[0.035] select-none">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="relative">
          <p className="font-mono text-[0.7rem] tracking-wide text-accent">{p.roles.join('  ·  ')}</p>
          <h3 id={`pane-${p.id}`} className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-fg">{p.name}</h3>
        </div>
      </header>
      <div className="p-8">{body}</div>
    </article>
  );
}
