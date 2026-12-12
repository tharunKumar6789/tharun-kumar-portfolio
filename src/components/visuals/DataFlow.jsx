import { motion } from 'framer-motion';
import { Box, CheckCircle2, Factory, Webhook } from 'lucide-react';

const nodes = [
  { icon: Factory, title: 'Plant', text: 'Real-time process data' },
  { icon: Webhook, title: 'APIs', text: 'Data integration layer' },
  { icon: Box, title: '3D BOF View', text: 'Dynamic visualization' },
];

const checks = ['API contracts validated: Swagger, Postman', 'Visual state verified against incoming data'];

function Connector({ delay }) {
  return (
    <span aria-hidden className="relative mx-1 h-px flex-1 overflow-hidden bg-white/10 sm:mx-3">
      <motion.span
        className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-accent to-transparent"
        initial={{ left: '-2.5rem' }}
        animate={{ left: '100%' }}
        transition={{ duration: 1.6, repeat: Infinity, delay, ease: 'linear', repeatDelay: 0.6 }}
      />
    </span>
  );
}

/** DC industrial project: plant data → APIs → 3D visualization, with QA checkpoints. */
export default function DataFlow() {
  return (
    <figure className="rounded-2xl border border-white/[0.07] bg-ink-900/70 p-5 sm:p-7" aria-labelledby="dc-flow-caption">
      <figcaption id="dc-flow-caption" className="eyebrow mb-6">
        Data flow &amp; validation points
      </figcaption>
      <div className="flex items-start">
        {nodes.map((n, i) => (
          <div key={n.title} className="contents">
            <div className="flex w-20 shrink-0 flex-col items-center text-center sm:w-28">
              <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-ink-800 text-fg-muted">
                <n.icon className="size-5" strokeWidth={1.6} aria-hidden />
              </span>
              <p className="mt-3 text-sm font-medium text-fg">{n.title}</p>
              <p className="mt-0.5 text-xs leading-snug text-fg-dim">{n.text}</p>
            </div>
            {i < nodes.length - 1 && (
              <div className="mt-6 flex flex-1 items-center">
                <Connector delay={i * 0.8} />
              </div>
            )}
          </div>
        ))}
      </div>
      <ul className="mt-6 space-y-2 border-t border-white/[0.06] pt-5">
        {checks.map((c) => (
          <li key={c} className="flex items-center gap-2.5 text-xs text-fg-muted">
            <CheckCircle2 className="size-4 shrink-0 text-success/80" aria-hidden />
            {c}
          </li>
        ))}
      </ul>
    </figure>
  );
}
