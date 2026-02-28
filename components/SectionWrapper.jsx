export default function SectionWrapper({ id, title, subtitle, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      {(title || subtitle) && (
        <div className="mb-10 space-y-3">
          {title && <h2 className="text-3xl font-bold tracking-wide md:text-4xl">{title}</h2>}
          {subtitle && <p className="max-w-3xl text-white/70">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
