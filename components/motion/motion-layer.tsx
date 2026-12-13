'use client';

import { useEffect } from 'react';

export function MotionLayer() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      root.classList.toggle('scrolled', window.scrollY > 12);
    };

    const onReduce = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      root.classList.remove('motion', 'theme-swap', 'scrolled');
      root.style.setProperty('--scroll-progress', '0');
    };

    let observer: IntersectionObserver | undefined;
    if (!reduce.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in');
            if (entry.target.classList.contains('diagram')) {
              entry.target.classList.add('is-active');
            }
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      document.querySelectorAll('.reveal, .diagram').forEach((element) => observer?.observe(element));
    } else {
      root.classList.remove('motion');
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (reduce.addEventListener) reduce.addEventListener('change', onReduce);
    else reduce.addListener(onReduce);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (reduce.removeEventListener) reduce.removeEventListener('change', onReduce);
      else reduce.removeListener(onReduce);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="theme-veil" aria-hidden="true" />
    </>
  );
}
