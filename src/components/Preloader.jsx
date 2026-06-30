import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const letterRef = useRef(null);

  useEffect(() => {
    const letter = letterRef.current;
    const container = containerRef.current;
    if (!letter || !container) return;

    // 1-second total: 400ms in + 200ms hold + 400ms out
    const tl = anime.timeline({
      easing: 'easeOutExpo',
      complete: () => {
        if (onComplete) onComplete();
      },
    });

    // Scale + fade in
    tl.add({
      targets: letter,
      scale: [0.5, 1],
      opacity: [0, 1],
      duration: 400,
      easing: 'easeOutBack',
    });

    // Hold briefly, then fade out the entire container
    tl.add({
      targets: container,
      opacity: [1, 0],
      duration: 400,
      easing: 'easeInQuad',
      delay: 200,
    });
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full bg-[#080808] z-[99999] flex items-center justify-center select-none"
    >
      {/* Centered gold "R" */}
      <span
        ref={letterRef}
        className="font-display text-[120px] md:text-[180px] text-gold leading-none opacity-0"
        style={{
          textShadow: '0 0 60px rgba(201, 168, 76, 0.4), 0 0 120px rgba(201, 168, 76, 0.15)',
          transform: 'scale(0.5)',
        }}
      >
        R
      </span>
    </div>
  );
}
