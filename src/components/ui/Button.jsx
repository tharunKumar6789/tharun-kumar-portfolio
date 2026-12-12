const base =
  'group inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-300 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 select-none [-webkit-tap-highlight-color:transparent]';

const variants = {
  primary:
    'bg-fg text-ink-950 hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-8px_rgba(110,139,255,0.5)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_10px_40px_-6px_rgba(110,139,255,0.7)]',
  secondary: 'border border-white/12 bg-white/[0.03] text-fg hover:border-white/25 hover:bg-white/[0.06]',
  ghost: 'text-fg-muted hover:text-fg',
};

const sizes = { sm: 'h-9 px-4', md: 'h-11 px-6', lg: 'h-12 px-7 text-[0.95rem]' };

export default function Button({ as: Cmp = 'a', variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <Cmp className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </Cmp>
  );
}
