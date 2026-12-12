export default function Tag({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-white/[0.08] bg-white/[0.03] text-fg-muted',
    accent: 'border-accent/25 bg-accent/[0.08] text-[#c3ceff]',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.7rem] tracking-wide ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
