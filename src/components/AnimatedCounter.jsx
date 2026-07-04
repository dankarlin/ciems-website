import React, { useState, useEffect, useRef } from 'react';

const AnimatedCounter = ({ end, duration = 2000, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const rafRef = useRef();
  const startTimeRef = useRef();

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      setCount(end);
      return;
    }

    startTimeRef.current = Date.now();
    const endTime = startTimeRef.current + duration;

    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTimeRef.current) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(end * easeOutQuart));

      if (now < endTime) {
        rafRef.current = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    rafRef.current = requestAnimationFrame(updateCount);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [end, duration]);

  // Prevent layout shift by maintaining consistent width
  const maxWidth = `${String(end).length + prefix.length + suffix.length}ch`;

  return (
    <span 
      style={{ 
        display: 'inline-block', 
        minWidth: maxWidth,
        textAlign: 'center'
      }}
      aria-live="polite"
      aria-label={`${prefix}${end}${suffix}`}
    >
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};

export default AnimatedCounter;