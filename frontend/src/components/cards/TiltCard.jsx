import { useEffect, useRef } from 'react';
import './TiltCard.css';

export default function TiltCard({ children, accent }) {
  const bounds = useRef(null);
  const surface = useRef(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function reset() {
    cancelAnimationFrame(frame.current);
    surface.current.style.removeProperty('--rotate-x');
    surface.current.style.removeProperty('--rotate-y');
    surface.current.style.removeProperty('--card-scale');
  }

  function move(event) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      surface.current.querySelector('details[open]')
    )
      return;

    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = bounds.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
      const style = surface.current.style;
      style.setProperty('--pointer-x', `${x}%`);
      style.setProperty('--pointer-y', `${y}%`);
      style.setProperty('--rotate-x', `${(50 - y) * 0.22}deg`);
      style.setProperty('--rotate-y', `${(x - 50) * 0.22}deg`);
      style.setProperty('--card-scale', '1.045');
    });
  }

  return (
    <article
      ref={bounds}
      className="tilt-card"
      data-accent={accent}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={surface} className="tilt-card-surface" onToggle={reset}>
        {children}
      </div>
    </article>
  );
}
