import DonutChart from '../common/DonutChart';
import SkeletonLoader from '../common/SkeletonLoader';

interface ReadinessSummary {
  totalRequired: number;
  available: number;
  missing: number;
  expiringSoon: number;
  percent: number;
}

export default function DocumentReadinessWidget({ readiness, isLoading }: { readiness?: ReadinessSummary; isLoading: boolean }) {
  if (isLoading) return <SkeletonLoader className="h-40 w-full" />;

  const percent = readiness?.percent ?? 0;

  return (
    <div className="flex items-center gap-6">
      <DonutChart percent={percent} />
      <div className="flex-1 space-y-2.5 text-sm">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border)]" /> Total Required
          </span>
          <b>{readiness?.totalRequired ?? 0}</b>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" /> Available
          </span>
          <b>{readiness?.available ?? 0}</b>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)]" /> Missing
          </span>
          <b>{readiness?.missing ?? 0}</b>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[var(--color-text-muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]" /> Expiring Soon
          </span>
          <b>{readiness?.expiringSoon ?? 0}</b>
        </div>
      </div>
    </div>
  );
}