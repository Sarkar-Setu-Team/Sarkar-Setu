import { useState, useEffect } from 'react';
import SplashAnimation from './SplashAnimation';

interface SplashGateProps {
  children: React.ReactNode;
}

// Wraps the whole app — shows the 5-second branded splash once per browser session,
// then reveals the actual app content.
export default function SplashGate({ children }: SplashGateProps) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem('sarkar_setu_splash_seen');
    if (alreadySeen) {
      setShowSplash(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowSplash(false);
      sessionStorage.setItem('sarkar_setu_splash_seen', 'true');
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashAnimation />;
  }

  return <>{children}</>;
}