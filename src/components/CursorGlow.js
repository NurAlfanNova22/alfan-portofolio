'use client';

import React, { useEffect, useRef, useState } from 'react';

export const CursorGlow = ({ enabled = true }) => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;

      if (frameRef.current) return;

      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = 0;
        setPos({ x: clientX, y: clientY });
        setVisible(true);
      });
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
      style={{
        background: `radial-gradient(350px circle at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.12), transparent 80%)`,
      }}
    />
  );
};
