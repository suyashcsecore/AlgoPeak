import { motion, useReducedMotion } from 'motion/react';

const rewindShadow = [
  '10px 10px 0px #07bccc',
  '15px 15px 0px #e601c0',
  '20px 20px 0px #e9019a',
  '25px 25px 0px #f40468',
  '45px 45px 10px #f40468',
].join(', ');
const restingShadow =
  '0px 0px 0px #07bccc00, 0px 0px 0px #e601c000, 0px 0px 0px #e9019a00, 0px 0px 0px #f4046800, 0px 0px 0px #f4046800';

export default function TextRewind({ id, children }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.h1
      id={id}
      className="problems-title-rewind"
      style={{ textShadow: restingShadow, transformOrigin: 'left center' }}
      whileHover={{ textShadow: rewindShadow, scale: reducedMotion ? 1 : 1.03 }}
      transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeInOut' }}
    >
      {children}
    </motion.h1>
  );
}
