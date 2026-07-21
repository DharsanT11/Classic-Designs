import React from 'react';
import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * App-wide momentum smooth scrolling (desktop wheel). Touch devices keep their
 * native scroll for responsiveness, and smoothing is disabled entirely when the
 * user prefers reduced motion. Same-page anchor links are handled automatically.
 */
const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        smoothWheel: !prefersReducedMotion,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
