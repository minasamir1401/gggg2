import React, { useEffect, useRef } from 'react';
import './InteractiveBackground.css';

export default function InteractiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates for background interactive glow
    let mouse = { x: width * 0.5, y: height * 0.3, targetX: width * 0.5, targetY: height * 0.3 };

    // Gentle elegant laser beams
    const lasers = [
      { y: height * 0.25, speed: 0.4, color: 'rgba(0, 242, 254, 0.4)', width: 1.5, blur: 12 },
      { y: height * 0.65, speed: -0.35, color: 'rgba(168, 85, 247, 0.45)', width: 1.5, blur: 14 },
      { y: height * 0.85, speed: 0.3, color: 'rgba(236, 72, 153, 0.35)', width: 1.2, blur: 10 }
    ];

    // Subtle floating glowing nodes
    const isMobile = width < 768;
    const nodeCount = isMobile ? 18 : 38;
    const nodes = [];
    const colors = ['#00f2fe', '#8b5cf6', '#ec4899', '#38bdf8'];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 1. Interactive Mouse Spotlight Glow in the background
      const spotlight = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 350);
      spotlight.addColorStop(0, 'rgba(0, 242, 254, 0.12)');
      spotlight.addColorStop(0.5, 'rgba(139, 92, 246, 0.06)');
      spotlight.addColorStop(1, 'transparent');
      ctx.fillStyle = spotlight;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle Elegant Laser Beams
      lasers.forEach((laser) => {
        laser.y += laser.speed;
        if (laser.y > height + 50) laser.y = -50;
        if (laser.y < -50) laser.y = height + 50;

        ctx.save();
        const grad = ctx.createLinearGradient(0, laser.y, width, laser.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.2, laser.color);
        grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.7)');
        grad.addColorStop(0.8, laser.color);
        grad.addColorStop(1, 'transparent');

        ctx.strokeStyle = grad;
        ctx.lineWidth = laser.width;
        ctx.shadowColor = laser.color;
        ctx.shadowBlur = laser.blur;
        ctx.beginPath();
        ctx.moveTo(0, laser.y);
        ctx.lineTo(width, laser.y);
        ctx.stroke();
        ctx.restore();
      });

      // 3. Floating Nodes & Soft Laser Constellations
      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        // Mouse proximity reaction (gentle repulsion)
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180) {
          const force = (180 - dist) / 180;
          node.x -= (dx / dist) * force * 1.5;
          node.y -= (dy / dist) * force * 1.5;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();

        // Connect nearby nodes with soft laser lines
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const d = Math.hypot(node.x - other.x, node.y - other.y);
          if (d < 120) {
            ctx.save();
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - d / 120) * 0.18})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="laser-bg-container" aria-hidden="true">
      {/* Rich Saturated Ambient Color Orbs */}
      <div className="color-aurora-orb aurora-violet" />
      <div className="color-aurora-orb aurora-cyan" />
      <div className="color-aurora-orb aurora-magenta" />
      <div className="color-aurora-orb aurora-blue" />

      {/* Cyber Grid */}
      <div className="subtle-laser-grid" />

      {/* Clean Interactive Canvas */}
      <canvas ref={canvasRef} className="laser-canvas" />

      {/* Radial Vignette */}
      <div className="laser-vignette" />
    </div>
  );
}
