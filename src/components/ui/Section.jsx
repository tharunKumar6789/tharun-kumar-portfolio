import Reveal from './Reveal.jsx';

/** Editorial section shell: index + eyebrow on the left rail, headline on the right. */
export default function Section({ id, index, eyebrow, title, intro, children, className = '', headerClassName = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-32 lg:py-40 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className={`mb-10 grid gap-5 sm:mb-20 lg:grid-cols-12 lg:gap-8 ${headerClassName}`}>
          <p className="eyebrow flex items-center gap-3 self-start lg:col-span-3 lg:pt-5">
            <span className="text-accent">{index}</span>
            <span className="h-px w-8 bg-white/15" aria-hidden />
            {eyebrow}
          </p>
          <div className="lg:col-span-9">
            <h2 id={`${id}-title`} className="max-w-4xl text-[2.25rem] leading-[1.02] font-semibold text-fg sm:text-5xl lg:text-[4rem]">
              {title}
            </h2>
            {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
