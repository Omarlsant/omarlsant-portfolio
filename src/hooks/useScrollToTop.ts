import { useState, useEffect, useCallback } from 'react';

export const useScrollToTop = (threshold = 400) => {
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => setShowScrollButton(window.scrollY > threshold);
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [threshold]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { showScrollButton, scrollToTop };
};
