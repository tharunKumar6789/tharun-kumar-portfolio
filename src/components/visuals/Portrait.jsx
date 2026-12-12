import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { profile } from '../../data/profile.js';

const spec = [
  ['Name', profile.name],
  ['Role', `${profile.position}, ${profile.organization}`],
  ['Education', 'B.Sc. Computer Science'],
  ['Focus', 'QA · Dev · AI/ML · FDE'],
];

/** Phone variant: slim card with avatar + key facts (keeps the hero short). */
function CompactPortrait() {
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-4">
      <div aria-hidden className="absolute -top-16 -right-10 size-40 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative flex items-center gap-4">
        <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-ink-850">
          {profile.photo ? (
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="size-full object-cover" width="64" height="64" />
          ) : (
            <span className="font-serif text-3xl italic text-gradient">{profile.initials}</span>
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium tracking-tight text-fg">{profile.name}</p>
          <p className="truncate text-sm text-fg-muted">{profile.position}, {profile.organization}</p>
          <p className="truncate text-xs text-fg-dim">B.Sc. Computer Science</p>
        </div>
      </div>
    </div>
  );
}

/** Portrait + "spec sheet" with a restrained 3D tilt. Monogram until `profile.photo` is set. */
export default function Portrait({ compact = false }) {
  if (compact) return <CompactPortrait />;
  return <FullPortrait />;
}

function FullPortrait() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 150, damping: 20 });
  const glareX = useTransform(mx, [0, 1], ['0%', '100%']);
  const glareY = useTransform(my, [0, 1], ['0%', '100%']);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => { mx.set(0.5); my.set(0.5); };

  return (
    <div className="relative [perspective:1200px]">
      <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-2/20 blur-3xl" />
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="glass relative overflow-hidden rounded-[2rem] p-2.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-60 mix-blend-soft-light"
          style={{
            background: useTransform([glareX, glareY], ([x, y]) => `radial-gradient(500px circle at ${x} ${y}, rgba(255,255,255,0.18), transparent 45%)`),
          }}
        />
        <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.6rem] bg-ink-850">
          {profile.photo ? (
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="size-full object-cover" width="640" height="672" fetchPriority="high" />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3">
              <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
              <span className="relative font-serif text-[7rem] leading-none italic text-gradient sm:text-[8.5rem]">TK</span>
              <span className="relative font-mono text-[0.62rem] tracking-[0.25em] text-fg-dim uppercase">Profile photo</span>
            </div>
          )}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/80 to-transparent" />
        </div>

        <dl className="mt-2.5 divide-y divide-white/[0.06] rounded-[1.4rem] border border-white/[0.06] bg-ink-950/60 px-4 font-mono text-[0.7rem]">
          {spec.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 py-2.5">
              <dt className="tracking-[0.14em] text-fg-dim uppercase">{k}</dt>
              <dd className="truncate text-right text-fg-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}
