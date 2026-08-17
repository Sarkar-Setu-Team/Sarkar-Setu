import { useLocation } from 'react-router-dom';

export default function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  return (
    <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
      {segments.map((seg, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span>/</span>}
          <span className="capitalize text-[var(--color-text)]">{seg.replace(/-/g, ' ')}</span>
        </span>
      ))}
    </div>
  );
}