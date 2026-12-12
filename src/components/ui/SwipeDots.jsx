/** Position indicator for mobile swipe carousels. Tapping a dot scrolls to that card. */
export default function SwipeDots({ count, active, onSelect, label = 'Slide', className = '' }) {
  return (
    <div className={`mt-5 flex items-center justify-center gap-1.5 sm:hidden ${className}`} role="tablist" aria-label={`${label} navigation`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === active}
          aria-label={`${label} ${i + 1} of ${count}`}
          onClick={() => onSelect(i)}
          className="grid h-6 place-items-center px-0.5"
        >
          <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-5 bg-fg' : 'w-1.5 bg-white/25'}`} />
        </button>
      ))}
      <span className="ml-2 font-mono text-[0.68rem] text-fg-dim" aria-hidden>
        {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
      </span>
    </div>
  );
}
