import DonutChart from '../common/DonutChart';

export default function ReadinessScoreRing({ percent }: { percent: number }) {
  return (
    <div className="flex justify-center">
      <DonutChart percent={percent} size={140} strokeWidth={14} />
    </div>
  );
}