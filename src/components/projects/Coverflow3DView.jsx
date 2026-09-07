import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// SVG Icons
const ChevronLeftIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const GithubIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
  </svg>
);

export default function Coverflow3DView({ projects }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const containerRef = useRef(null);
  const startXRef = useRef(0);
  const currentDragXRef = useRef(0);
  const hasMovedRef = useRef(false);

  const total = projects?.length || 0;

  useEffect(() => {
    setCurrentIndex(0);
  }, [projects]);

  const goToNext = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const rafRef = useRef(null);

  // --- Mouse & Touch Drag Handlers ---
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    startXRef.current = clientX;
    currentDragXRef.current = clientX;
    hasMovedRef.current = false;
    setDragOffset(0);
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    currentDragXRef.current = clientX;
    const diff = clientX - startXRef.current;
    if (Math.abs(diff) > 5) {
      hasMovedRef.current = true;
    }
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        setDragOffset(diff);
        rafRef.current = null;
      });
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const diff = currentDragXRef.current - startXRef.current;
    if (diff < -40) {
      goToNext();
    } else if (diff > 40) {
      goToPrev();
    }
    setDragOffset(0);
  };

  // Mouse events
  const onMouseDown = (e) => {
    if (e.button !== 0) return;
    handleDragStart(e.clientX);
  };

  const onMouseMove = (e) => {
    handleDragMove(e.clientX);
  };

  const onMouseUp = () => {
    handleDragEnd();
  };

  const onMouseLeave = () => {
    if (isDragging) handleDragEnd();
  };

  // Touch events
  const onTouchStart = (e) => {
    handleDragStart(e.touches[0].clientX);
  };

  const onTouchMove = (e) => {
    handleDragMove(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    handleDragEnd();
  };

  // Horizontal wheel navigation only (prevents hijacking vertical page scroll)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isThrottled = false;
    const handleWheel = (e) => {
      if (isThrottled) return;
      // Only react to intentional horizontal scroll (e.g. trackpad swipe), NEVER vertical page scroll
      if (Math.abs(e.deltaX) > 30 && Math.abs(e.deltaX) > Math.abs(e.deltaY) * 2) {
        isThrottled = true;
        if (e.deltaX > 0) goToNext();
        else goToPrev();
        setTimeout(() => {
          isThrottled = false;
        }, 320);
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: true });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [goToNext, goToPrev]);

  if (!projects || projects.length === 0) {
    return <div className="coverflow-empty">No projects found.</div>;
  }

  return (
    <div className="coverflow-wrapper">
      {/* Background radial glow */}
      <div className="coverflow-ambient-glow" aria-hidden="true" />

      {/* Top Controls & Counter */}
      <div className="coverflow-header-row">
        <div className="coverflow-counter">
          <span className="current-num">{String(currentIndex + 1).padStart(2, "0")}</span>
          <span className="divider">/</span>
          <span className="total-num">{String(total).padStart(2, "0")}</span>
        </div>

        <div className="coverflow-drag-hint">
          <span className="drag-hand-icon">↔</span>
          <span>Swipe or click arrows to explore</span>
        </div>
      </div>

      {/* 3D Stage Arena */}
      <div
        className={`coverflow-stage ${isDragging ? "is-dragging" : ""}`}
        ref={containerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Navigation Arrow Buttons */}
        <button
          className="coverflow-nav-btn prev-btn"
          onClick={(e) => {
            e.stopPropagation();
            goToPrev();
          }}
          title="Previous Project"
        >
          <ChevronLeftIcon />
        </button>

        <button
          className="coverflow-nav-btn next-btn"
          onClick={(e) => {
            e.stopPropagation();
            goToNext();
          }}
          title="Next Project"
        >
          <ChevronRightIcon />
        </button>

        {/* 3D Cards Track */}
        <div className="coverflow-track">
          {projects.map((project, idx) => {
            let offset = idx - currentIndex;

            // Handle cyclic wrap-around so cards flow infinitely
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
            const isTiny = typeof window !== "undefined" && window.innerWidth < 480;
            const maxVisibleOffset = isTiny ? 1 : 2;
            const isVisible = Math.abs(offset) <= maxVisibleOffset;
            const isCenter = offset === 0;

            // Clamp visual offset to [-2.5, 2.5] so off-screen cards never fly across center
            const visualOffset = Math.max(-2.5, Math.min(2.5, offset));
            const stepX = isTiny ? 140 : isMobile ? 190 : 310;
            const dragInfluence = isDragging ? dragOffset * 0.12 : 0;
            const translateX = visualOffset * stepX + dragInfluence;
            const translateZ = isCenter ? 50 : -Math.abs(visualOffset) * 140;
            const rotateY = isCenter ? (dragOffset * -0.03) : visualOffset < 0 ? 32 : -32;
            const scale = isCenter ? 1.02 : 0.84;
            const opacity = !isVisible ? 0 : isCenter ? 1 : Math.max(0.25, 0.85 - Math.abs(visualOffset) * 0.3);
            const zIndex = 20 - Math.abs(visualOffset);

            return (
              <motion.div
                key={project.id}
                className={`coverflow-card-item ${isCenter ? "center-card" : "side-card"}`}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY: rotateY,
                  scale: isVisible ? scale : 0.6,
                  opacity: opacity,
                }}
                transition={{
                  duration: isDragging ? 0 : isVisible ? 0.32 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  zIndex,
                  display: isVisible ? "block" : "none",
                  pointerEvents: isCenter ? "auto" : isVisible ? "auto" : "none",
                }}
                onClick={() => {
                  if (hasMovedRef.current) return;
                  if (!isCenter) setCurrentIndex(idx);
                }}
              >
                <article className="coverflow-card">
                  {/* Browser / Device Window Mockup Bar */}
                  <div className="coverflow-card-header">
                    <div className="coverflow-dots">
                      <span className="dot dot-red" />
                      <span className="dot dot-yellow" />
                      <span className="dot dot-green" />
                    </div>

                    <div className="coverflow-url-tag">
                      <span>{project.title.toLowerCase().replace(/\s+/g, "-")}.app</span>
                    </div>

                    <span className="coverflow-category-badge">{project.category}</span>
                  </div>

                  {/* Project Screenshot Canvas */}
                  <div className="coverflow-card-image-area">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="coverflow-card-img"
                    />
                    <div className="coverflow-image-sheen" />
                    {project.featured && (
                      <div className="coverflow-featured-ribbon">
                        <span>★ Featured</span>
                      </div>
                    )}
                  </div>

                  {/* Card Content & Details (As seen in Screenshot 2) */}
                  <div className="coverflow-card-content">
                    <div className="content-meta-bar">
                      <h3 className="coverflow-card-title">{project.title}</h3>
                    </div>

                    <p className="coverflow-card-desc">{project.brief}</p>

                    {/* Tech Stack Chips */}
                    <div className="coverflow-tech-chips">
                      {project.tech.map((t, i) => (
                        <span key={i} className="coverflow-tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="coverflow-card-actions">
                      {project.demo && project.demo !== "#" && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="coverflow-btn coverflow-btn-primary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Live Demo</span>
                          <ExternalLinkIcon />
                        </a>
                      )}
                      {project.github && project.github !== "#" && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="coverflow-btn coverflow-btn-secondary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GithubIcon />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dot Indicators */}
      <div className="coverflow-pagination">
        {projects.map((p, idx) => (
          <button
            key={p.id}
            className={`pagination-pill ${idx === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(idx)}
            title={p.title}
          />
        ))}
      </div>
    </div>
  );
}
