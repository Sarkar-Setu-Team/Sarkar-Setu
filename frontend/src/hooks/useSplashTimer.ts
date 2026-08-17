import { useState, useEffect } from 'react';

const SPLASH_DURATION_MS = 5000;
const SESSION_KEY = 'sarkar_setu_splash_seen';

export function useSplashTimer() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setShowSplash(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowSplash(false);
      sessionStorage.setItem(SESSION_KEY, 'true');
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  return showSplash;
}