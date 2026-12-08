/** Work out which column (0 = left, 1 = right) each cell lands in; wide cells span both. */
function withColumns(rows) {
  let col = 0;
  return rows.map((row, i) => {
    if (row.wide) {
      col = 0;
      return { ...row, col: 0, first: i === 0 };
    }
    const placed = { ...row, col, first: i === 0 || (i === 1 && col === 1 && !rows[0].wide) };
    col = col === 0 ? 1 : 0;
    return placed;
  });
}

/** A drawing-sheet title block: a bordered grid of label / value cells. */
export default function TitleBlock({ rows, caption }) {
  return (
    <div className="border-2 border-navy bg-white">
      {caption && (
        <p className="border-b-2 border-navy bg-navy px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white">
          {caption}
        </p>
      )}
      <dl className="grid grid-cols-2">
        {withColumns(rows).map(({ label, value, wide, col, first }) => (
          <div
            key={label}
            className={`border-navy/80 px-4 py-3 ${wide ? "col-span-2" : ""} ${first ? "" : "border-t"} ${
              col === 1 ? "border-l" : ""
            }`}
          >
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">{label}</dt>
            <dd className="mt-1 font-heading text-[15px] font-semibold leading-snug text-navy">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
