interface Scheme {
  name: string;
  category: string;
  benefitType: string;
  benefitDetails: string;
}

export default function SchemeCompareTable({ scheme1, scheme2 }: { scheme1: Scheme; scheme2: Scheme }) {
  const rows = [
    { label: 'Category', key: 'category' as const },
    { label: 'Benefit Type', key: 'benefitType' as const },
    { label: 'Benefit Details', key: 'benefitDetails' as const },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-border)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="gradient-primary text-white">
            <th className="px-4 py-3 text-left">Field</th>
            <th className="px-4 py-3 text-left">{scheme1.name}</th>
            <th className="px-4 py-3 text-left">{scheme2.name}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.key} className={i % 2 === 0 ? 'bg-white' : 'bg-[var(--color-accent)]'}>
              <td className="px-4 py-3 font-medium">{row.label}</td>
              <td className="px-4 py-3 text-[var(--color-text-muted)]">{scheme1[row.key]}</td>
              <td className="px-4 py-3 text-[var(--color-text-muted)]">{scheme2[row.key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}