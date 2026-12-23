'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * True while an element is still below the fold and its reveal should be held.
 * Starts false, so content is visible without JS, with reduced motion, and for
 * anything already on screen at load.
 */
export function useWaiting<T extends HTMLElement>(amount = 0.25) {
  const ref = useRef<T>(null);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setWaiting(true);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setWaiting(false);
        io.disconnect();
      }
    }, { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);

  return { ref, waiting };
}
