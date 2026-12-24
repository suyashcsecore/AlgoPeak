import AmbientDust from '../../components/effects/AmbientDust.jsx';
import '../../components/effects/AmbientDust.css';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import SiteGlowButton from '../../components/buttons/SiteGlowButton.jsx';
import './PracticeMarquee.css';

const images = Array.from(
  { length: 8 },
  (_, index) => `${import.meta.env.BASE_URL}practice-marquee/card-${index + 1}.jpg`,
);
const title = 'Build your problem-solving instincts.';
const wordReveal = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } },
};

export default function PracticeMarquee() {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef);
  const reducedMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="practice-overview"
      className="practice-marquee"
      aria-labelledby="marquee-title"
      data-visible={visible}
    >
      <AmbientDust />
      <div className="marquee-copy wrap">
        <motion.h2
          id="marquee-title"
          aria-label={title}
          initial={reducedMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {title.split(' ').map((word) => (
            <motion.span key={word} variants={wordReveal} aria-hidden="true">
              {word}
            </motion.span>
          ))}
        </motion.h2>
        <p>
          Try a DSA problem and explain your approach. Then test the same idea on a different
          problem to see if you can recognize the pattern on your own.
        </p>
        <SiteGlowButton as="a" href="/problems" className="cta">
          Explore Problems <span aria-hidden="true">↘</span>
        </SiteGlowButton>
      </div>
      <div className="marquee-window" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {images.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" decoding="async" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
