'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedStatsStrip({ stats }) {
  const stripRef = useRef(null);
  const valueRefs = useRef([]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    let frameId = 0;

    const setCounter = (index, value) => {
      const match = stats[index].value.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (valueRefs.current[index]) {
        valueRefs.current[index].textContent = match
          ? `${value}${match[2]}`
          : stats[index].value;
      }
    };

    const resetCounters = () => {
      stats.forEach((stat, index) => {
        const match = stat.value.match(/^(\d+(?:\.\d+)?)(.*)$/);
        setCounter(index, match ? 0 : stat.value);
      });
    };

    const countUp = () => {
      if (frameId) window.cancelAnimationFrame(frameId);

      resetCounters();
      const startTime = performance.now();
      const duration = 1100;

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        stats.forEach((stat, index) => {
          const match = stat.value.match(/^(\d+(?:\.\d+)?)(.*)$/);
          if (match) {
            setCounter(index, Math.round(Number(match[1]) * easedProgress));
          }
        });

        if (progress < 1) frameId = window.requestAnimationFrame(tick);
      };

      frameId = window.requestAnimationFrame(tick);
    };

    resetCounters();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) countUp();
        else resetCounters();
      },
      { threshold: 0.35 }
    );

    observer.observe(strip);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [stats]);

  return (
    <section ref={stripRef} className="bg-primary text-white py-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        {stats.map((stat, index) => {
          const match = stat.value.match(/^(\d+(?:\.\d+)?)(.*)$/);
          return (
            <div key={stat.label} className="border-r last:border-r-0 border-white/15 px-2">
              <p
                ref={(element) => {
                  valueRefs.current[index] = element;
                }}
                className="text-3xl sm:text-4xl font-extrabold text-white"
              >
                {match ? `0${match[2]}` : stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm uppercase tracking-[0.14em] font-extrabold text-white">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
