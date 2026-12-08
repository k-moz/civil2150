/** Section title with a mono index number and a hairline rule. */
export default function SectionHeading({ index, title, id, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div className="flex items-baseline gap-4">
        {index && <span className="font-mono text-sm text-steel">{index}</span>}
        <h2 id={id} className="text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
