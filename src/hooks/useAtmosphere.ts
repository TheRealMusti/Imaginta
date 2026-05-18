'use client';
import { useEffect } from 'react';
import { TWILIGHT_ATMOSPHERES, AtmosphereKey } from '@/data/atmospheres';

export function useAtmosphere() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-atmosphere]');
    if (!sections.length) return;

    const applyAtmosphere = (key: AtmosphereKey) => {
      const atm = TWILIGHT_ATMOSPHERES[key];
      if (!atm) return;
      const root = document.documentElement;
      root.style.setProperty('--hue-accent', String(atm.hue));
      root.style.setProperty('--sat-accent', atm.sat);
      root.style.setProperty('--l-accent', atm.l);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyAtmosphere('hero');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let mostVisible: { key: AtmosphereKey; ratio: number } | null = null;
        for (const entry of entries) {
          if (entry.intersectionRatio > (mostVisible?.ratio ?? 0.35)) {
            const key = entry.target.getAttribute('data-atmosphere') as AtmosphereKey;
            if (key && TWILIGHT_ATMOSPHERES[key]) {
              mostVisible = { key, ratio: entry.intersectionRatio };
            }
          }
        }
        if (mostVisible) applyAtmosphere(mostVisible.key);
      },
      {
        threshold: [0.35, 0.55, 0.75],
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    sections.forEach((s) => observer.observe(s));
    applyAtmosphere('hero');

    return () => observer.disconnect();
  }, []);
}
