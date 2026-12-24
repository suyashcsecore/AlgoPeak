import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Lamp from './Lamp.original.jsx';
import AmbientDust from '../../components/effects/AmbientDust.jsx';
import dustStyles from '../../components/effects/AmbientDust.css?inline';
import lampStyles from './Lamp.original.css?inline';

export default function LampAbout() {
  const host = useRef(null);
  const [root, setRoot] = useState(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: host, offset: ['start 90%', 'start 26%'] });
  const headingX = useTransform(scrollYProgress, [0, 0.66, 0.81, 1], [-110, 14, -5, 0]);
  const descriptionX = useTransform(scrollYProgress, [0.12, 0.72, 0.86, 1], [110, -14, 5, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.78], [0, 1]);
  const descriptionOpacity = useTransform(scrollYProgress, [0.15, 0.9], [0, 1]);

  useEffect(() => {
    const element = host.current;
    setRoot(element.shadowRoot ?? element.attachShadow({ mode: 'open' }));
  }, []);

  return (
    <div id="about" ref={host}>
      {root &&
        createPortal(
          <>
            <style>{lampStyles + dustStyles}</style>
            <style>{`
            :host { display: block; background: #000; }
            .site-lamp.bg-slate-950, .site-lamp .bg-slate-950 { background-color: #000; }
            .site-lamp {
              border-radius: 0;
              min-height: clamp(470px, 70svh, 680px);
              justify-content: flex-start;
              padding: clamp(170px, 27svh, 240px) 0 72px;
            }
            .site-lamp::before {
              content: '';
              position: absolute;
              inset: 0 0 auto;
              height: clamp(42px, 9svh, 82px);
              z-index: 60;
              pointer-events: none;
              background: linear-gradient(#000 0%, rgb(0 0 0 / 70%) 36%, transparent 100%);
            }
            .site-lamp > :first-child {
              position: absolute;
              inset: 0 0 auto;
              height: 410px;
              scale: 1.38 1;
            }
            .site-lamp > :last-child {
              transform: none;
              translate: none;
            }
            @media (max-width: 640px) {
              .site-lamp > :first-child { scale: 1.13 1; }
            }
            .lamp-description {
              max-width: 76ch;
              margin: 8px auto 0;
              text-align: center;
              color: #a9b8cd;
              font-size: clamp(1rem, 2vw, 1.125rem);
              line-height: 1.65;
            }
          `}</style>
            <section aria-labelledby="about-title">
              <MotionConfig reducedMotion="user">
                <Lamp className="site-lamp" backdrop={<AmbientDust />}>
                  <motion.h2
                    style={reducedMotion ? undefined : { x: headingX, opacity: headingOpacity }}
                    id="about-title"
                    className="bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
                  >
                    Learn the pattern.
                    <br />
                    Use it again.
                  </motion.h2>
                  <motion.p
                    style={
                      reducedMotion ? undefined : { x: descriptionX, opacity: descriptionOpacity }
                    }
                    className="lamp-description"
                  >
                    AlgoPeak helps you recognize when to use a data structure or algorithm. Solve a
                    problem, revisit what tripped you up, then try a fresh problem that uses the
                    same idea. Can you spot the pattern and solve it without hints?
                  </motion.p>
                </Lamp>
              </MotionConfig>
            </section>
          </>,
          root,
        )}
    </div>
  );
}
