import { useCallback, useEffect, useRef, useState } from 'react';
import useMediaQuery from './useMediaQuery.js';

/**
 * Tracks the active card in a horizontal scroll-snap container (mobile carousels)
 * and exposes `scrollTo(i)`. Inert when the container isn't scrollable (tablet/desktop grid).
 */
export default function useSwipe(label = 'Carousel') {
  const ref = useRef(null);
  const isCarousel = useMediaQuery('(max-width: 639px)');
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const items = [...el.children];
        if (!items.length) return;
        const left = el.scrollLeft + el.clientWidth * 0.3;
        let idx = 0;
        items.forEach((c, i) => { if (c.offsetLeft - el.offsetLeft <= left) idx = i; });
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) idx = items.length - 1;
        setActive(idx);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const scrollTo = useCallback((i) => {
    const el = ref.current;
    const child = el?.children[i];
    if (child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft - 20, behavior: 'smooth' });
  }, []);

  // Keyboard/screen-reader access to the horizontal scroller (phones only)
  const containerProps = isCarousel ? { tabIndex: 0, 'aria-label': `${label}, swipe or use arrow keys` } : {};

  return { ref, active, scrollTo, containerProps };
}
