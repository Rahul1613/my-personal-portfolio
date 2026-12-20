'use client';
import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef   = useRef(null);
  const labelRef = useRef(null);
  const pos  = useRef({ x: -100, y: -100 });
  const curr = useRef({ x: -100, y: -100 });
  const raf  = useRef(null);
  const lastStateRef = useRef('default');
  const lastLabelRef = useRef('');
  const [state, setState] = useState('default'); // default | expanded | hidden
  const [label, setLabel] = useState('');

  useEffect(() => {
    const isTouchDevice = () => window.matchMedia('(hover: none)').matches;
    if (isTouchDevice()) return;

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;

      // Use e.target directly instead of elementFromPoint() to avoid forced layout
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;

      let nextState = 'default';
      let nextLabel = '';
      if (el.closest('.hero__canvas')) {
        nextState = 'hidden';
      } else if (el.closest('.pcard')) {
        nextState = 'expanded';
        nextLabel = 'VIEW';
      } else if (el.closest('.d3-node')) {
        nextState = 'expanded';
      } else if (el.closest('[data-drag]')) {
        nextState = 'expanded';
        nextLabel = 'DRAG';
      } else if (el.closest('a') || el.closest('button')) {
        nextState = 'expanded';
      }

      if (nextState !== lastStateRef.current) {
        lastStateRef.current = nextState;
        setState(nextState);
      }
      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    // GPU-composited lerp loop using translate3d (zero layout/paint per frame)
    const tick = () => {
      const dx = pos.current.x - curr.current.x;
      const dy = pos.current.y - curr.current.y;
      if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
        curr.current.x += dx * 0.16;
        curr.current.y += dy * 0.16;

        const transform = `translate3d(${curr.current.x}px, ${curr.current.y}px, 0) translate(-50%, -50%)`;
        const dot = dotRef.current;
        const lbl = labelRef.current;
        if (dot) dot.style.transform = transform;
        if (lbl) lbl.style.transform = transform;
      }

      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${state === 'expanded' ? 'expanded' : ''} ${state === 'hidden' ? 'hidden' : ''}`}
        style={{ left: 0, top: 0, willChange: 'transform' }}
        aria-hidden="true"
      />
      <div
        ref={labelRef}
        className={`cursor-label ${label ? 'show' : ''}`}
        style={{ left: 0, top: 0, willChange: 'transform' }}
        aria-hidden="true"
      >
        {label}
      </div>
    </>
  );
}
