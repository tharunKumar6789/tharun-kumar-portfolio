import DotField from './DotField.jsx';

/** Hero backdrop: interactive dot field, two slow light pools, edge fades. */
export default function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_35%,transparent_85%)]">
        <DotField />
      </div>
      <div className="absolute -top-48 left-[5%] size-[38rem] rounded-full bg-accent/[0.10] blur-[130px] animate-drift motion-reduce:animate-none" />
      <div className="absolute top-[5%] right-[-10%] size-[32rem] rounded-full bg-accent-2/[0.09] blur-[130px] animate-drift-slow motion-reduce:animate-none" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink-950" />
    </div>
  );
}
