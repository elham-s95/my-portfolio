'use client';

import type { ReactNode } from 'react';

interface ScrollToTopProps {
  children: ReactNode;
  className?: string;
  label: string;
}

export default function ScrollToTop({ children, className = '', label }: ScrollToTopProps) {
  function handleClick() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return (
    <button type="button" onClick={handleClick} className={className} aria-label={label}>
      {children}
    </button>
  );
}
