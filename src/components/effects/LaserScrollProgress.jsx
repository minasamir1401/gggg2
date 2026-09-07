import React, { useEffect, useState } from 'react';
import './LaserScrollProgress.css';

export default function LaserScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="laser-scroll-container" aria-hidden="true">
      <div className="laser-scroll-track">
        <div
          className="laser-scroll-beam"
          style={{ width: `${scrollProgress}%` }}
        >
          <div className="laser-beam-head" />
        </div>
      </div>
    </div>
  );
}
