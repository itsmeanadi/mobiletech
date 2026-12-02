import { useEffect } from 'react';

export default function useFadeObserver() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade:not(.vis)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('vis'));
      return undefined;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('vis'), i * 60);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}
