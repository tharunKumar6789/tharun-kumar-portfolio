import { motion } from 'framer-motion';
import { Cpu, Database, Filter, LineChart, RotateCcw, SlidersHorizontal, Target } from 'lucide-react';

const steps = [
  { icon: Database, title: 'Process Data', text: 'Industrial process dataset' },
  { icon: Filter, title: 'Preprocess', text: 'Analysis & cleaning' },
  { icon: SlidersHorizontal, title: 'Features', text: 'Feature engineering' },
  { icon: Cpu, title: 'Train', text: 'Model training' },
  { icon: Target, title: 'Evaluate', text: 'MAE · RMSE · R²' },
  { icon: LineChart, title: 'Predict', text: 'Prediction analysis' },
];

const metrics = [
  { k: 'MAE', d: 'Mean Absolute Error: the average size of prediction errors, in the same units as phosphorus.' },
  { k: 'RMSE', d: 'Root Mean Squared Error: weights large misses more heavily, so it exposes outlier errors.' },
  { k: 'R²', d: 'Coefficient of determination: how much of the variance in phosphorus the model explains.' },
];

/** Phosphorus prediction ML workflow, with an iteration loop back from evaluation to features. */
export default function MLPipeline() {
  return (
    <figure className="rounded-3xl border border-white/[0.07] bg-ink-900/70 p-5 sm:p-8 lg:p-12" aria-labelledby="ml-flow-caption">
      <figcaption id="ml-flow-caption" className="eyebrow mb-6 flex items-center justify-between">
        <span>Machine learning workflow</span>
        <span className="hidden text-fg-dim sm:inline">Phosphorus prediction</span>
      </figcaption>

      {/* Pipeline nodes */}
      <ol className="relative grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex flex-col items-center text-center lg:px-2">
            {/* connector (desktop) */}
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute top-6 left-[calc(50%+1.75rem)] hidden h-px w-[calc(100%-3.5rem)] overflow-hidden bg-white/10 lg:block">
                <motion.span
                  className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-accent to-transparent"
                  initial={{ left: '-2rem' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut', repeatDelay: 1.2 }}
                />
              </span>
            )}
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`relative grid size-12 place-items-center rounded-2xl border ${
                s.title === 'Evaluate'
                  ? 'border-accent/40 bg-accent/10 text-[#c3ceff]'
                  : 'border-white/10 bg-ink-800 text-fg-muted'
              }`}
            >
              <s.icon className="size-5" strokeWidth={1.6} aria-hidden />
              <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full border border-white/10 bg-ink-950 font-mono text-[0.6rem] text-fg-dim">
                {i + 1}
              </span>
            </motion.span>
            <p className="mt-3 text-sm font-medium text-fg">{s.title}</p>
            <p className="mt-0.5 text-xs leading-snug text-fg-dim">{s.text}</p>
          </li>
        ))}
      </ol>

      {/* Iteration loop: Evaluate (col 5) → Features (col 3) */}
      <div aria-hidden className="mt-2 hidden grid-cols-6 lg:grid">
        <div className="col-start-3 col-end-6 px-[calc(100%/6)]">
          <div className="relative h-7 rounded-b-2xl border-x border-b border-dashed border-accent-2/40">
            <span className="absolute -top-1.5 -left-[5px] size-0 border-x-[5px] border-b-[6px] border-x-transparent border-b-accent-2/60" />
          </div>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 font-mono text-[0.7rem] tracking-wide text-accent-2/80">
        <RotateCcw className="size-3.5" aria-hidden />
        Experiment → evaluate → improve, iterated until performance holds
      </p>

      {/* Metric definitions */}
      <dl className="mt-7 grid gap-3 border-t border-white/[0.06] pt-6 sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <dt className="font-mono text-sm text-fg">{m.k}</dt>
            <dd className="mt-1.5 text-xs leading-relaxed text-fg-muted">{m.d}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
