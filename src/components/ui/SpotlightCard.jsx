/** Card with a soft mouse-follow spotlight. */
export default function SpotlightCard({ as: Cmp = 'div', className = '', children, ...props }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Cmp onMouseMove={onMove} className={`card spotlight transition-colors duration-300 hover:border-white/[0.14] ${className}`} {...props}>
      {children}
    </Cmp>
  );
}
