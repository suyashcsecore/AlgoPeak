import { useEffect, useRef, useState } from 'react';

const particleCount = 1200;
const messages = [
  'Learn the pattern.\nSolve what comes next.',
  'Spot the mistake.\nTry a fresh problem.',
  'Build confidence.\nSolve without hints.',
];

function TypingHeadline() {
  const [text, setText] = useState(messages[0]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let messageIndex = 0;
    let length = 0;
    let deleting = false;

    function tick() {
      const message = messages[messageIndex];
      length += deleting ? -1 : 1;
      setText(message.slice(0, length));
      let delay = deleting ? 35 : 65;

      if (!deleting && length === message.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && length === 0) {
        deleting = false;
        messageIndex = (messageIndex + 1) % messages.length;
        delay = 350;
      }

      timer = window.setTimeout(tick, delay);
    }

    function reset() {
      window.clearTimeout(timer);
      setReduced(motion.matches);
      messageIndex = 0;
      length = 0;
      deleting = false;
      setText(motion.matches ? messages[0] : '');
      if (!motion.matches) timer = window.setTimeout(tick, 200);
    }

    reset();
    motion.addEventListener('change', reset);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <h2 id="sparkles-title" className="typing-headline" aria-label={messages[0].replace('\n', ' ')}>
      {messages.map((message) => (
        <span className="typing-reserve" aria-hidden="true" key={message}>
          {message}
        </span>
      ))}
      <span className="typing-text" aria-hidden="true">
        {text}
        {!reduced && <span className="typing-caret">|</span>}
      </span>
    </h2>
  );
}

export default function SparklesIntro() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.4 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.1,
    }));
    let frame = 0;
    let visible = false;
    let width = 0;
    let height = 0;
    let lastDraw = -Infinity;

    function draw(time) {
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#ffffff';
      for (const particle of particles) {
        const drift = (particle.y + time * particle.speed * 0.048) % 1;
        const twinkle = (1 + Math.sin(particle.phase + time * particle.speed * 3)) / 2;
        context.globalAlpha = (0.18 + 0.7 * twinkle) * Math.sin(drift * Math.PI);
        context.beginPath();
        context.arc(particle.x * width, drift * height, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    }

    function tick(now) {
      if (now - lastDraw >= 1000 / 30) {
        draw(now / 1000);
        lastDraw = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      draw(0);
      if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <section id="overview" className="sparkles-intro" aria-labelledby="sparkles-title">
      <div className="sparkles-planets" aria-hidden="true">
        <span className="planet planet-rocky" />
        <span className="planet planet-ringed" />
        <img
          className="black-hole"
          src={`${import.meta.env.BASE_URL}space/black-hole.png`}
          alt=""
          decoding="async"
        />
      </div>
      <div className="shooting-stars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        {Array.from({ length: 24 }, (_, index) => (
          <span
            key={index}
            style={{
              '--x': `${3 + ((index * 29) % 78)}%`,
              '--y': `${5 + ((index * 31) % 76)}%`,
              '--cycle': `${6 + (index % 6) * 0.6}s`,
              '--delay': `${-index * 0.87}s`,
            }}
          />
        ))}
      </div>
      <div className="shining-stars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        {Array.from({ length: 140 }, (_, index) => (
          <span
            className="small-star"
            key={index}
            style={{
              '--x': `${4 + ((index * 67.37) % 92)}%`,
              '--y': `${5 + ((index * 41.73) % 88)}%`,
              '--size': `${2 + (index % 5) * 0.65}px`,
              '--cycle': `${3 + (index % 8) * 0.53}s`,
              '--delay': `${-(index % 11) * 0.37}s`,
            }}
          />
        ))}
      </div>
      <div className="wrap">
        <TypingHeadline />
        <p>
          Practice data structures and algorithms, capture what tripped you up, and put the same
          idea to work on a new problem.
        </p>
      </div>
      <div className="sparkles-field" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
    </section>
  );
}
