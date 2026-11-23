import React, { useEffect, useRef } from 'react';
import './InteractiveBackground.css';

export default function InteractiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = null;
    let width = 0;
    let height = 0;
    let isMobile = window.innerWidth < 768;

    const colors = ['#38bdf8', '#a78bfa', '#ec4899', '#22d3ee'];
    let nodes = [];
    const mouse = { x: -1000, y: -1000, active: false };

    const initNodes = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isMobile ? 16 : 26;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.4 + 0.9,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const drawFrame = (animatePositions) => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active && !isMobile) {
        const spotlight = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 280);
        spotlight.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
        spotlight.addColorStop(0.5, 'rgba(139, 92, 246, 0.04)');
        spotlight.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);
      }

      const maxDistSq = 125 * 125;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (animatePositions) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0) node.x = width;
          else if (node.x > width) node.x = 0;
          if (node.y < 0) node.y = height;
          else if (node.y > height) node.y = 0;
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.72;
        ctx.fill();

        if (!isMobile) {
          for (let j = i + 1; j < nodes.length; j++) {
            const other = nodes[j];
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDistSq) {
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(other.x, other.y);
              ctx.strokeStyle = '#8b5cf6';
              ctx.globalAlpha = (1 - distSq / maxDistSq) * 0.16;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    initNodes();

    if (prefersReducedMotion || isMobile) {
      drawFrame(false);
    } else {
      const loop = () => {
        if (!document.hidden) {
          drawFrame(true);
        }
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }
    // Static frame avoids continuous full-viewport canvas repaints at 60 FPS
    drawFrame(false);

    const handleResize = () => {
      const wasMobile = isMobile;
      initNodes();
      if (prefersReducedMotion || isMobile) {
        if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
        drawFrame(false);
      } else if (wasMobile && !isMobile && !animId) {
        const loop = () => {
          if (!document.hidden) {
            drawFrame(true);
          }
          animId = requestAnimationFrame(loop);
        };
        animId = requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="laser-bg-container" aria-hidden="true">
      <div className="color-aurora-orb aurora-violet" />
      <div className="color-aurora-orb aurora-cyan" />
      <div className="color-aurora-orb aurora-magenta" />
      <div className="subtle-laser-grid" />
      <canvas ref={canvasRef} className="laser-canvas" />
      <div className="laser-vignette" />
    </div>
  );
}
