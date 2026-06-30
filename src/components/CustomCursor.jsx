import React, { useEffect, useRef } from 'react';

export default function CustomCursor({ currentPage }) {
  const cursorOuterRef = useRef(null);
  const cursorInnerRef = useRef(null);
  
  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const lastMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Hide standard cursor globally
    document.body.style.cursor = 'none';

    // Force style reset on load/page change
    if (cursorOuterRef.current) {
      cursorOuterRef.current.style.width = '32px';
      cursorOuterRef.current.style.height = '32px';
      cursorOuterRef.current.style.borderRadius = '50%';
      cursorOuterRef.current.style.borderColor = '#C9A84C';
      cursorOuterRef.current.style.backgroundColor = 'transparent';
    }

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;
    let hoverActive = false;
    let snapTarget = null;

    const getCursorSnapTarget = (element) => {
      return element?.closest('a, button, [role="button"], .cursor-pointer, .filter-btn');
    };

    const activateSnapTarget = (target) => {
      if (!target || !cursorOuterRef.current) return;
      const rect = target.getBoundingClientRect();
      snapTarget = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width,
        height: rect.height,
      };
      hoverActive = true;
      cursorOuterRef.current.style.width = `${rect.width + 16}px`;
      cursorOuterRef.current.style.height = `${rect.height + 16}px`;
      cursorOuterRef.current.style.borderRadius = '8px';
      cursorOuterRef.current.style.borderColor = 'rgba(201, 168, 76, 0.8)';
      cursorOuterRef.current.style.backgroundColor = 'rgba(201, 168, 76, 0.08)';
    };

    const resetCursorShape = () => {
      hoverActive = false;
      snapTarget = null;
      if (cursorOuterRef.current) {
        cursorOuterRef.current.style.width = '32px';
        cursorOuterRef.current.style.height = '32px';
        cursorOuterRef.current.style.borderRadius = '50%';
        cursorOuterRef.current.style.borderColor = '#C9A84C';
        cursorOuterRef.current.style.backgroundColor = 'transparent';
      }
    };

    const handlePointerOver = (e) => {
      const target = getCursorSnapTarget(e.target);
      if (target) {
        activateSnapTarget(target);
      }
    };

    const handlePointerOut = (e) => {
      const nextTarget = getCursorSnapTarget(e.relatedTarget);
      if (!nextTarget) {
        resetCursorShape();
      }
    };

    const handlePointerMove = () => {
      if (!hoverActive) return;
      const elementAtPointer = document.elementFromPoint(mouseRef.current.x, mouseRef.current.y);
      const nextTarget = getCursorSnapTarget(elementAtPointer);
      if (!nextTarget) {
        resetCursorShape();
      }
    };

    window.addEventListener('pointerover', handlePointerOver);
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('pointermove', handlePointerMove);

    // Loop
    const tick = () => {
      // Calculate velocity
      velocityRef.current.x = mouseRef.current.x - lastMouseRef.current.x;
      velocityRef.current.y = mouseRef.current.y - lastMouseRef.current.y;
      
      lastMouseRef.current.x = mouseRef.current.x;
      lastMouseRef.current.y = mouseRef.current.y;

      const speed = Math.sqrt(velocityRef.current.x ** 2 + velocityRef.current.y ** 2);
      const angle = Math.atan2(velocityRef.current.y, velocityRef.current.x);

      // Lerp custom cursor coordinates
      let targetX = mouseRef.current.x;
      let targetY = mouseRef.current.y;

      if (hoverActive && snapTarget) {
        targetX = snapTarget.x;
        targetY = snapTarget.y;
      }

      const lerpFactor = hoverActive ? 0.25 : 0.15;
      cursorRef.current.x += (targetX - cursorRef.current.x) * lerpFactor;
      cursorRef.current.y += (targetY - cursorRef.current.y) * lerpFactor;

      // Apply transforms
      if (cursorOuterRef.current) {
        let transformStr = `translate3d(${cursorRef.current.x}px, ${cursorRef.current.y}px, 0) translate(-50%, -50%)`;
        if (!hoverActive && speed > 2) {
          const scaleX = Math.min(1 + speed * 0.015, 1.6);
          const scaleY = Math.max(1 - speed * 0.01, 0.6);
          transformStr = `translate3d(${cursorRef.current.x}px, ${cursorRef.current.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${scaleX}, ${scaleY})`;
        }
        cursorOuterRef.current.style.transform = transformStr;
      }

      if (cursorInnerRef.current) {
        cursorInnerRef.current.style.transform = `translate3d(${mouseRef.current.x}px, ${mouseRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
      document.body.style.cursor = 'auto';

      if (cursorOuterRef.current) {
        cursorOuterRef.current.style.width = '32px';
        cursorOuterRef.current.style.height = '32px';
        cursorOuterRef.current.style.borderRadius = '50%';
        cursorOuterRef.current.style.borderColor = '#C9A84C';
        cursorOuterRef.current.style.backgroundColor = 'transparent';
      }
    };
  }, [currentPage]);

  return (
    <>
      {/* Outer Cursor ring */}
      <div
        ref={cursorOuterRef}
        className="fixed top-0 left-0 w-8 h-8 border border-gold pointer-events-none rounded-full z-[99999] transition-[width,height,background-color,border-color,border-radius] duration-250 ease-out will-change-transform"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />
      {/* Inner Dot */}
      <div
        ref={cursorInnerRef}
        className="fixed top-0 left-0 w-2 h-2 bg-gold pointer-events-none rounded-full z-[99999] will-change-transform"
        style={{ transform: 'translate3d(-50%, -50%, 0)' }}
      />
    </>
  );
}
