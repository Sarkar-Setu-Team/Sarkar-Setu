import { motion } from 'framer-motion';
import { Mic, Square, Loader2 } from 'lucide-react';

interface VoiceOrbProps {
  isListening: boolean;
  isProcessing: boolean;
  onPress: () => void;
}

export default function VoiceOrb({ isListening, isProcessing, onPress }: VoiceOrbProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Ripple rings while listening */}
      {isListening && (
        <>
          <motion.div
            className="absolute h-28 w-28 rounded-full bg-[var(--color-primary)] opacity-20"
            animate={{ scale: [1, 1.6], opacity: [0.3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute h-28 w-28 rounded-full bg-[var(--color-primary)] opacity-20"
            animate={{ scale: [1, 1.6], opacity: [0.3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut', delay: 0.5 }}
          />
        </>
      )}

      <motion.button
        onClick={onPress}
        disabled={isProcessing}
        whileTap={{ scale: 0.92 }}
        animate={isListening ? { scale: [1, 1.06, 1] } : {}}
        transition={{ repeat: isListening ? Infinity : 0, duration: 1.2 }}
        className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full ${
          isListening ? 'bg-[var(--color-danger)]' : 'gradient-primary'
        } disabled:opacity-70`}
      >
        {isProcessing ? (
          <Loader2 size={30} className="animate-spin text-white" />
        ) : isListening ? (
          <Square size={26} className="text-white" />
        ) : (
          <Mic size={30} className="text-white" />
        )}
      </motion.button>
    </div>
  );
}