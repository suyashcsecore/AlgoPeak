import { useEffect, useRef, useState } from 'react';

const particles = Array.from({ length: 220 }, (_, index) => ({
  left: `${0.35 + ((index * 23.71) % 99.3)}%`,
  top: `${2 + ((index * 17.39) % 96)}%`,
  '--size': `${1 + (index % 4) * 0.55}px`,
  '--duration': `${6 + (index % 8)}s`,
  '--delay': `${-(index % 11)}s`,
  '--drift': `${((index % 7) - 3) * 7}px`,
}));

const streaks = Array.from({ length: 42 }, (_, index) => ({
  left: `${-7 + ((index * 27.39) % 103)}%`,
  top: `${-5 + ((index * 19.83) % 93)}%`,
  '--length': `${65 + ((index * 13) % 100)}px`,
  '--cycle': `${5.2 + (index % 9) * 0.47}s`,
  '--offset': `${-index * 0.67}s`,
  '--angle': `${20 + (index % 7) * 2}deg`,
}));

export default function AmbientDust() {
  const layer = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(layer.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={layer} className="ambient-layer" data-visible={visible} aria-hidden="true">
      <div className="lamp-dust">
        {particles.map((style, index) => (
          <span key={index} style={style} />
        ))}
      </div>
      <div className="ambient-streaks">
        {streaks.map((style, index) => (
          <span key={index} style={style} />
        ))}
      </div>
    </div>
  );
}
