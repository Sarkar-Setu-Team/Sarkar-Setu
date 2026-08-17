import { motion } from 'framer-motion';
import DeadlineCard from './DeadlineCard';

interface Deadline {
  id: string;
  title: string;
  deadlineDate: string;
  daysRemaining: number;
  status: 'safe' | 'approaching' | 'urgent';
}

export default function DeadlineTimeline({ deadlines }: { deadlines: Deadline[] }) {
  const sorted = [...deadlines].sort((a, b) => a.daysRemaining - b.daysRemaining);

  return (
    <div className="space-y-3">
      {sorted.map((deadline, i) => (
        <motion.div key={deadline.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
          <DeadlineCard deadline={deadline} />
        </motion.div>
      ))}
    </div>
  );
}