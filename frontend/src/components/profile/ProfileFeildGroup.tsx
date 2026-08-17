interface ProfileFieldGroupProps {
  title: string;
  children: React.ReactNode;
}

// Reusable section wrapper used when the profile form grows sections (address, family, etc.)
export default function ProfileFieldGroup({ title, children }: ProfileFieldGroupProps) {
  return (
    <div className="border-t border-[var(--color-border)] pt-5 first:border-0 first:pt-0">
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">{title}</h4>
      <div className="space-y-4">{children}</div>
    </div>
  );
}