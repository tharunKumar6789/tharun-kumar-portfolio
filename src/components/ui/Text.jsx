/**
 * Renders text, styling any [bracketed] placeholder segments from profile.js
 * in a muted dashed style so they're easy to spot and replace.
 */
export default function Text({ children, className = '' }) {
  if (typeof children !== 'string' || !children.includes('[')) {
    return <span className={className}>{children}</span>;
  }
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        /^\[.*\]$/.test(part) ? (
          <span key={i} className="placeholder" title="Placeholder — edit in src/data/profile.js">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
