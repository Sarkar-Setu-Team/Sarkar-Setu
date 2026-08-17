import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-accent)] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <p className="text-sm font-semibold text-[var(--color-primary-dark)]">सरकार सेतु — Sarkar Setu</p>
        <p className="max-w-md text-xs text-[var(--color-text-muted)]">
          A citizen benefit discovery platform. This platform does not replace official government portals.
        </p>
        <div className="flex gap-5 text-xs text-[var(--color-text-muted)]">
          <Link to="/help">Help & Support</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
        <p className="text-[11px] text-[var(--color-text-muted)]">© 2026 Sarkar Setu — SIH 2026</p>
      </div>
    </footer>
  );
}