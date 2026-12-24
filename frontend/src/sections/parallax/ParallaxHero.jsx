import { useEffect, useRef } from 'react';
import './ParallaxHero.css';

const art = (layer) => `${import.meta.env.BASE_URL}parallax/layer-${layer}.webp`;

export default function ParallaxHero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function draw() {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const progress = motion.matches || height <= 0
        ? 0
        : Math.max(0, Math.min(1, -top / height));
      section.style.setProperty('--parallax-progress', progress);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section ref={sectionRef} className="parallax-hero" aria-labelledby="parallax-title">
      <div className="parallax-scene">
      <img className="parallax-art parallax-far" src={art(1)} alt="" decoding="async" />
      <img className="parallax-art parallax-mid" src={art(2)} alt="" decoding="async" />
      <div className="parallax-copy wrap">
        <h2 id="parallax-title">Same pattern. New problem.</h2>
      </div>
      <img className="parallax-art parallax-near" src={art(3)} alt="" decoding="async" />
      </div>
    </section>
  );
}
