import SiteGlowButton from '../components/buttons/SiteGlowButton.jsx';
import { useEffect, useRef } from 'react';

const frameCount = 192;

export default function MetroHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const stickyTop = Number.parseFloat(getComputedStyle(canvas.parentElement).top) || 0;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const frames = new Map();
    const loading = new Map();
    const failed = new Set();
    let animation = 0;
    let displayed = -1;
    let disposed = false;

    function load(index) {
      if (frames.has(index) || loading.has(index) || failed.has(index)) return;

      const image = new Image();
      loading.set(index, image);
      image.onload = async () => {
        try {
          await image.decode();
          if (disposed) return;
          frames.set(index, image);
        } catch {
          if (!disposed) failed.add(index);
        } finally {
          loading.delete(index);
          if (!disposed) schedule();
        }
      };
      image.onerror = () => {
        loading.delete(index);
        failed.add(index);
        schedule();
      };
      image.src = `${import.meta.env.BASE_URL}metro/frame-${String(index + 1).padStart(3, '0')}.webp`;
    }

    function render() {
      animation = 0;
      const distance = section.offsetHeight - canvas.parentElement.offsetHeight;
      const progress =
        motion.matches || distance <= 0
          ? 0
          : Math.max(0, Math.min(1, (stickyTop - section.getBoundingClientRect().top) / distance));
      const target = Math.round(progress * (frameCount - 1));

      let nearest = displayed;
      let difference = displayed < 0 ? Infinity : Math.abs(displayed - target);
      for (const [index] of frames) {
        const delta = Math.abs(index - target);
        if (delta < difference || (nearest === displayed && index === target)) {
          nearest = index;
          difference = delta;
        }
        if (delta > 16) frames.delete(index);
      }

      const image = frames.get(nearest);
      if (image && nearest !== displayed) {
        if (canvas.width !== image.naturalWidth || canvas.height !== image.naturalHeight) {
          canvas.width = image.naturalWidth;
          canvas.height = image.naturalHeight;
        }
        context.drawImage(image, 0, 0);
        displayed = nearest;
      }

      const shown = motion.matches ? 0 : Math.max(displayed, 0) / (frameCount - 1);
      section.style.setProperty('--arrival', Math.min(1, Math.max(0, (shown - 0.82) / 0.18)));
      section.style.setProperty('--departure', Math.max(0, 1 - shown / 0.35));
      section.style.setProperty('--arrival-visibility', shown > 0.82 ? 'visible' : 'hidden');

      for (let offset = 0; offset <= (motion.matches ? 0 : 12) && loading.size < 6; offset++) {
        if (target + offset < frameCount) load(target + offset);
        if (offset && target - offset >= 0 && loading.size < 6) load(target - offset);
      }
    }

    function schedule() {
      if (!animation && !disposed) animation = requestAnimationFrame(render);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    schedule();

    return () => {
      disposed = true;
      cancelAnimationFrame(animation);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
      for (const image of loading.values()) {
        image.onload = null;
        image.onerror = null;
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="metro" aria-labelledby="hero-title">
      <div className="metro-frame">
        <canvas ref={canvasRef} className="metro-footage" aria-hidden="true" />
        <div className="metro-copy wrap">
          <div className="metro-messages">
            <div className="metro-message metro-opening">
              <p className="eyebrow">DATA STRUCTURES &amp; ALGORITHMS</p>
              <h1 id="hero-title">Can you solve the next one without hints?</h1>
              <p className="intro">
                Log where you got stuck, then try a different problem that tests the same pattern.
              </p>
            </div>
            <div className="metro-message metro-arrival">
              <h2>Same pattern. New problem.</h2>
              <p className="intro">Put what you learned to work on your next attempt.</p>
            </div>
          </div>
          <SiteGlowButton as="a" className="cta" href="#practice" trigger="always">
            Start Practicing <span aria-hidden="true">↘</span>
          </SiteGlowButton>
        </div>
        <a className="metro-credit" href="https://www.guglielmogiannattasio.it">
          by guglielmogiannattasio.exe
        </a>
      </div>
    </section>
  );
}
