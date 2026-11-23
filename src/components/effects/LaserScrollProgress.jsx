import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import './LaserScrollProgress.css';

export default function LaserScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="laser-scroll-container" aria-hidden="true">
      <div className="laser-scroll-track">
        <motion.div
          className="laser-scroll-beam"
          style={{ scaleX, transformOrigin: '0% 50%' }}
        />
      </div>
    </div>
  );
}
