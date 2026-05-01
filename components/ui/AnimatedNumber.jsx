'use client';

import { useEffect, useRef, useState } from 'react';

export default function AnimatedNumber({ value, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(prefix + '0' + suffix);
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          animateValue();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const animateValue = () => {
    const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
    const hasTilde = value.includes('~');
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericPart * eased;

      let formatted;
      if (numericPart >= 1000) {
        formatted = Math.round(current).toLocaleString();
      } else if (numericPart >= 10) {
        formatted = current.toFixed(0);
      } else {
        formatted = current.toFixed(1);
      }

      setDisplay((hasTilde ? '~' : '') + prefix + formatted + suffix);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplay((hasTilde ? '~' : '') + prefix + value.replace('~', '') + suffix);
      }
    };

    requestAnimationFrame(step);
  };

  return <span ref={ref}>{display}</span>;
}
