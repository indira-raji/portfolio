export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-16 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {title && (
          <div className="reveal mb-12 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
            {subtitle && <p className="mt-3 text-base leading-relaxed text-muted">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
