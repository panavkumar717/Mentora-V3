'use client';

import { ReactNode, useEffect } from 'react';

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    let lenis: any;
    let reqId: number;

    const initLenis = async () => {
      try {
        const LenisModule = await import('@studio-freight/lenis');
        const Lenis = LenisModule.default || LenisModule;
        lenis = new Lenis({
          duration: 1.0,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          syncTouch: false,
          touchMultiplier: 1.2,
          infinite: false,
        });

        const raf = (time: number) => {
          lenis.raf(time);
          reqId = requestAnimationFrame(raf);
        };

        reqId = requestAnimationFrame(raf);
      } catch (err) {
        console.warn('Lenis smooth scroll optional init:', err);
      }
    };

    initLenis();

    return () => {
      if (reqId) cancelAnimationFrame(reqId);
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
