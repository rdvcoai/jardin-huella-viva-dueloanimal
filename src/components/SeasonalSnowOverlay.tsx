import React, { useEffect, useState } from 'react';

interface SeasonalSnowOverlayProps {
  active: boolean;
}

const SNOWFLAKES = [
  { left: '6%', size: 3.5, duration: 15, delay: 0, opacity: 0.34 },
  { left: '14%', size: 2.5, duration: 19, delay: 3, opacity: 0.26 },
  { left: '22%', size: 4, duration: 17, delay: 6, opacity: 0.38 },
  { left: '31%', size: 3, duration: 21, delay: 1.5, opacity: 0.28 },
  { left: '39%', size: 3.5, duration: 16, delay: 8, opacity: 0.32 },
  { left: '48%', size: 2.5, duration: 20, delay: 4.5, opacity: 0.25 },
  { left: '56%', size: 4, duration: 18, delay: 2, opacity: 0.36 },
  { left: '65%', size: 3, duration: 22, delay: 7, opacity: 0.28 },
  { left: '73%', size: 3.5, duration: 16.5, delay: 5, opacity: 0.33 },
  { left: '82%', size: 2.5, duration: 19.5, delay: 1, opacity: 0.26 },
  { left: '89%', size: 4, duration: 17.5, delay: 9, opacity: 0.35 },
  { left: '95%', size: 3, duration: 20.5, delay: 3.5, opacity: 0.27 },
];

export const SeasonalSnowOverlay: React.FC<SeasonalSnowOverlayProps> = ({ active }) => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (!active || reducedMotion) return null;

  return (
    <div
      className="seasonal-snow-overlay"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 45,
        pointerEvents: 'none',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="seasonal-snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `-${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
};
