'use client';

import { motion } from 'framer-motion';
import { useCursor } from '@/hooks/useCursor';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const { x, y, isHovering, isClicking, hoverType } = useCursor();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices
    const hasMouse = window.matchMedia('(pointer: fine)').matches;
    setIsVisible(hasMouse);
  }, []);

  if (!isVisible) return null;

  const dotSize = isClicking ? 6 : 8;
  const ringSize = isHovering ? (hoverType === 'link' ? 56 : 40) : 32;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none mix-blend-difference"
        animate={{
          x: x - dotSize / 2,
          y: y - dotSize / 2,
          width: dotSize,
          height: dotSize,
        }}
        transition={{ type: 'spring', stiffness: 1000, damping: 50, mass: 0.1 }}
        style={{
          borderRadius: '50%',
          backgroundColor: '#C8FF00',
        }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[10000] pointer-events-none"
        animate={{
          x: x - ringSize / 2,
          y: y - ringSize / 2,
          width: ringSize,
          height: ringSize,
          opacity: isHovering ? 0.6 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25, mass: 0.5 }}
        style={{
          borderRadius: '50%',
          border: `1.5px solid ${isHovering && hoverType === 'link' ? '#C8FF00' : 'rgba(200, 255, 0, 0.5)'}`,
          backgroundColor: isHovering && hoverType === 'link' ? 'rgba(200, 255, 0, 0.05)' : 'transparent',
        }}
      />
    </>
  );
}
