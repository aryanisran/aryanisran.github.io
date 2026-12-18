import { useEffect, useState } from 'react';
import { COARSE_POINTER_QUERY } from './useCoarsePointer';

export function useMobileScrollFocus(enabled = true) {
  const [focusedId, setFocusedId] = useState(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const mediaQuery = window.matchMedia(COARSE_POINTER_QUERY);
    let observer = null;
    const ratios = new Map();

    const teardownObserver = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      ratios.clear();
    };

    const setupObserver = () => {
      teardownObserver();

      if (!mediaQuery.matches) {
        return;
      }

      const targets = document.querySelectorAll('[data-project-id]');
      if (!targets.length) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const id = entry.target.getAttribute('data-project-id');
            if (!id) return;
            if (entry.isIntersecting) {
              ratios.set(id, entry.intersectionRatio);
            } else {
              ratios.delete(id);
            }
          });

          let bestId = null;
          let bestRatio = 0;
          ratios.forEach((ratio, id) => {
            if (ratio >= bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });

          setFocusedId(bestId);
        },
        {
          rootMargin: '-35% 0px -35% 0px',
          threshold: [0, 0.25, 0.5, 0.75],
        },
      );

      targets.forEach((el) => observer.observe(el));
    };

    const handleMediaChange = () => {
      if (!mediaQuery.matches) {
        setFocusedId(null);
      }
      setupObserver();
    };

    setupObserver();
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      teardownObserver();
    };
  }, [enabled]);

  return enabled ? focusedId : null;
}
