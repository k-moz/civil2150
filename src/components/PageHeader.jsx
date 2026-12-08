import Container from "./Container.jsx";

/**
 * Top band for inner pages: mono eyebrow, title, description and optional meta items.
 * metaLayout: "row" (items side by side) or "grid" (two columns on wider screens).
 */
export default function PageHeader({ eyebrow, title, description, meta = [], metaLayout = "row" }) {
  return (
    <section className="border-b border-line bg-mist">
      <Container className="py-12 sm:py-16">
        {eyebrow && <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>}
        {meta.length > 0 && (
          <dl
            className={`mt-8 border-t border-line pt-6 ${
              metaLayout === "grid"
                ? "grid max-w-4xl gap-x-12 gap-y-6 sm:grid-cols-2"
                : "flex flex-wrap gap-x-10 gap-y-4"
            }`}
          >
            {meta.map(({ label, value }) => (
              <div key={label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-600">{label}</dt>
                <dd className="mt-1 font-heading font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}
