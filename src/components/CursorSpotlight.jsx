import React, { useEffect, useRef } from 'react';

// Soft light that follows the pointer. Writes to the DOM directly to avoid re-renders.
export default function CursorSpotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      ref.current.style.opacity = '1';
      ref.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[500px] w-[500px] rounded-full opacity-0 mix-blend-screen"
      style={{ background: 'radial-gradient(circle, rgba(167,139,250,.16), transparent 65%)' }}
    />
  );
}
