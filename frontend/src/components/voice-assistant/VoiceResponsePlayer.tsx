import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2 } from 'lucide-react';

interface VoiceResponsePlayerProps {
  audioBase64: string;
}

export default function VoiceResponsePlayer({ audioBase64 }: VoiceResponsePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(`data:audio/mp3;base64,${audioBase64}`);
      audioRef.current.onended = () => setIsPlaying(false);
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      onClick={togglePlay}
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-medium text-[var(--color-primary)] hover:border-[var(--color-primary)]"
    >
      {isPlaying ? <Pause size={14} /> : <Play size={14} />}
      <Volume2 size={14} />
      {isPlaying ? 'Playing...' : 'Play Response'}
    </motion.button>
  );
}