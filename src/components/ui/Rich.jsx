/** Renders *word* segments in the editorial serif italic. */
export default function Rich({ children, emClassName = '' }) {
  if (typeof children !== 'string') return children;
  return children.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <span key={i} className={`em ${emClassName}`}>
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}
