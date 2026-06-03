'use client';

import { useEffect, useRef } from 'react';
import { lerp } from '@/lib/utils';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const followerPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onEnter = () => {
      cursorRef.current?.classList.add('cursor-dot-hover');
      followerRef.current?.style.setProperty('transform', 'translate(-50%, -50%) scale(1.5)');
    };

    const onLeave = () => {
      followerRef.current?.style.setProperty('transform', 'translate(-50%, -50%) scale(1)');
    };

    const animate = () => {
      followerPosRef.current.x = lerp(followerPosRef.current.x, posRef.current.x, 0.09);
      followerPosRef.current.y = lerp(followerPosRef.current.y, posRef.current.y, 0.09);
      if (followerRef.current) {
        followerRef.current.style.left = `${followerPosRef.current.x}px`;
        followerRef.current.style.top = `${followerPosRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const interactiveEls = document.querySelectorAll('a, button, [data-cursor]');
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    window.addEventListener('mousemove', onMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
      interactiveEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
}
