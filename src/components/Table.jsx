export function Table({ rows, valueColumnLabel = "Standards" }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-brand-dark/10 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-brand-dark text-white">
          <tr>
            <th className="px-5 py-3 font-condensed text-xs uppercase tracking-[0.08em]">Parameter</th>
            <th className="px-5 py-3 font-condensed text-xs uppercase tracking-[0.08em]">
              {valueColumnLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-t border-brand-dark/8 transition hover:bg-brand-mid">
              <td className="px-5 py-3 font-medium text-brand-dark">{k}</td>
              <td className="px-5 py-3 text-brand-text-muted">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
