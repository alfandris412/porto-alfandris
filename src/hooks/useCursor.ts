'use client';

import { useState, useEffect, useCallback } from 'react';

interface CursorState {
  x: number;
  y: number;
  isHovering: boolean;
  isClicking: boolean;
  hoverType: 'default' | 'link' | 'button' | 'text';
}

export function useCursor() {
  const [cursor, setCursor] = useState<CursorState>({
    x: 0,
    y: 0,
    isHovering: false,
    isClicking: false,
    hoverType: 'default',
  });

  const onMouseMove = useCallback((e: MouseEvent) => {
    setCursor((prev) => ({ ...prev, x: e.clientX, y: e.clientY }));
  }, []);

  const onMouseDown = useCallback(() => {
    setCursor((prev) => ({ ...prev, isClicking: true }));
  }, []);

  const onMouseUp = useCallback(() => {
    setCursor((prev) => ({ ...prev, isClicking: false }));
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Detect hoverable elements
    const handleHover = (e: Event) => {
      const target = e.target as HTMLElement;
      const isLink = target.closest('a, button, [role="button"]');
      const isText = target.closest('p, h1, h2, h3, h4, h5, h6, span, li');
      
      if (isLink) {
        setCursor((prev) => ({ ...prev, isHovering: true, hoverType: 'link' }));
      } else if (isText) {
        setCursor((prev) => ({ ...prev, isHovering: true, hoverType: 'text' }));
      }
    };

    const handleUnhover = () => {
      setCursor((prev) => ({ ...prev, isHovering: false, hoverType: 'default' }));
    };

    document.addEventListener('mouseover', handleHover);
    document.addEventListener('mouseout', handleUnhover);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', handleHover);
      document.removeEventListener('mouseout', handleUnhover);
    };
  }, [onMouseMove, onMouseDown, onMouseUp]);

  return cursor;
}
