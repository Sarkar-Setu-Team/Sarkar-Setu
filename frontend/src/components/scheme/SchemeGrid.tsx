import { motion } from 'framer-motion';
import SchemeCard from './SchemeCard';
import SkeletonLoader from '../common/SkeletonLoader';
import EmptyState from '../common/EmptyState';

interface SchemeGridProps {
  schemes?: any[];
  isLoading: boolean;
}

export default function SchemeGrid({ schemes, isLoading }: SchemeGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => <SkeletonLoader key={i} className="h-40 w-full" />)}
      </div>
    );
  }

  if (!schemes || schemes.length === 0) {
    return <EmptyState title="No schemes found" description="Try a different search term or category." />;
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {schemes.map((scheme) => (
        <motion.div key={scheme._id} variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}>
          <SchemeCard scheme={scheme} />
        </motion.div>
      ))}
    </motion.div>
  );
}