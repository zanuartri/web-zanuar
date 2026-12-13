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
      root.classList.remove('motion', 'scrolled');
      root.style.setProperty('--scroll-progress', '0');
    };

    let observer: IntersectionObserver | undefined;
    if (!reduce.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const element = entry.target;
            if (element.classList.contains('diagram')) {
              element.classList.toggle('is-inview', entry.isIntersecting);
              element.classList.toggle('is-live', entry.isIntersecting && !document.hidden);
              if (entry.isIntersecting) element.classList.add('is-entered');
              continue;
            }
            if (!entry.isIntersecting) continue;
            element.classList.add('is-in');
            observer?.unobserve(element);
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      document.querySelectorAll('.reveal, .diagram').forEach((element) => observer?.observe(element));
    } else {
      root.classList.remove('motion');
    }

    const onVisibility = () => {
      document.querySelectorAll('.diagram.is-inview').forEach((element) => {
        element.classList.toggle('is-live', !document.hidden);
      });
    };

    onScroll();
    onVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (reduce.addEventListener) reduce.addEventListener('change', onReduce);
    else reduce.addListener(onReduce);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      if (reduce.removeEventListener) reduce.removeEventListener('change', onReduce);
      else reduce.removeListener(onReduce);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
