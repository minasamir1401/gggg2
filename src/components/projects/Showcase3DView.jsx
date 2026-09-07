import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// SVG Icons
const ChevronUpIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const GithubIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
  </svg>
);

export default function Showcase3DView({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const isScrollingRef = useRef(false);
  const touchStartYRef = useRef(null);

  const total = projects?.length || 0;
  const currentProject = projects && projects[activeIndex] ? projects[activeIndex] : null;

  // Reset index if projects list changes
  useEffect(() => {
    setActiveIndex(0);
  }, [projects]);

  const goToNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Smooth navigation using drag, touch, and UI arrows (avoids vertical wheel conflicts)


  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const startYRef = useRef(0);
  const currentYRef = useRef(0);

  const rafRef = useRef(null);

  // --- Mouse & Touch Drag Handlers ---
  const handleDragStart = (clientY) => {
    setIsDragging(true);
    startYRef.current = clientY;
    currentYRef.current = clientY;
    setDragOffsetY(0);
  };

  const handleDragMove = (clientY) => {
    if (!isDragging) return;
    currentYRef.current = clientY;
    const diff = clientY - startYRef.current;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        setDragOffsetY(diff);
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

    const diff = currentYRef.current - startYRef.current;
    if (diff < -30) {
      goToNext();
    } else if (diff > 30) {
      goToPrev();
    }
    setDragOffsetY(0);
  };

  // Mouse Drag Events
  const onMouseDown = (e) => {
    if (e.button !== 0) return;
    handleDragStart(e.clientY);
  };

  const onMouseMove = (e) => {
    handleDragMove(e.clientY);
  };

  const onMouseUp = () => {
    handleDragEnd();
  };

  const onMouseLeave = () => {
    if (isDragging) handleDragEnd();
  };

  // Touch Swipe for Mobile
  const handleTouchStart = (e) => {
    handleDragStart(e.touches[0].clientY);
  };

  const handleTouchMove = (e) => {
    handleDragMove(e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  if (!projects || projects.length === 0 || !currentProject) {
    return <div className="showcase3d-empty">No projects available for this category.</div>;
  }

  return (
    <div
      className="showcase3d-wrapper"
      ref={containerRef}
    >
      {/* Background ambient lighting */}
      <div className="showcase3d-ambient" aria-hidden="true" />

      <div className="showcase3d-container">
        {/* Left Column: Project Details Panel */}
        <div className="showcase3d-details-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              className="showcase3d-info-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {/* Category & Status Bar */}
              <div className="showcase3d-meta-row">
                <span className="showcase3d-index">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <span className="showcase3d-total">/ {String(total).padStart(2, "0")}</span>
                </span>

                <div className="showcase3d-tags-group">
                  <span className="showcase3d-category-pill">{currentProject.category}</span>
                  {currentProject.featured && (
                    <span className="showcase3d-featured-pill">★ Featured</span>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className="showcase3d-title">{currentProject.title}</h3>

              {/* Brief Description */}
              <p className="showcase3d-brief">{currentProject.brief}</p>

              {/* Tech Stack Chips */}
              <div className="showcase3d-tech-section">
                <span className="showcase3d-section-label">Tech Stack</span>
                <div className="showcase3d-tech-chips">
                  {currentProject.tech.map((t, idx) => (
                    <span key={idx} className="showcase3d-tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="showcase3d-actions-row">
                {currentProject.demo && currentProject.demo !== "#" && (
                  <a
                    href={currentProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="showcase3d-btn showcase3d-btn-primary"
                  >
                    <span>Live Preview</span>
                    <ExternalLinkIcon />
                  </a>
                )}
                {currentProject.github && currentProject.github !== "#" && (
                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="showcase3d-btn showcase3d-btn-secondary"
                  >
                    <GithubIcon />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stepper Navigation Controls */}
          <div className="showcase3d-stepper">
            <div className="stepper-buttons">
              <button
                className="stepper-btn"
                onClick={goToPrev}
                title="Previous Project (Scroll Up)"
                aria-label="Previous Project"
              >
                <ChevronUpIcon />
              </button>
              <button
                className="stepper-btn"
                onClick={goToNext}
                title="Next Project (Scroll Down)"
                aria-label="Next Project"
              >
                <ChevronDownIcon />
              </button>
            </div>

            <div className="stepper-indicators">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  className={`stepper-dot ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                  title={p.title}
                />
              ))}
            </div>

            <span className="stepper-hint">Drag or scroll to rotate</span>
          </div>
        </div>

        {/* Right Column: 3D Cylinder / Vertical Revolving Cards Stack */}
        <div className="showcase3d-cylinder-col">
          <div
            className={`cylinder-viewport ${isDragging ? "is-dragging" : ""}`}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="cylinder-scene">
              {projects.map((project, idx) => {
                // Calculate distance from active index
                let offset = idx - activeIndex;

                // Handle loop wrapping for infinite feel
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
                const isVisible = Math.abs(offset) <= 2;
                const isActive = offset === 0;

                // Clamp visual offset to [-2.5, 2.5] so off-screen cards never fly across center
                const visualOffset = Math.max(-2.5, Math.min(2.5, offset));
                const stepY = isMobile ? 95 : 125;
                const dragInfluence = isDragging ? dragOffsetY * 0.18 : 0;
                const translateY = visualOffset * stepY + dragInfluence;
                const rotateX = -visualOffset * (isMobile ? 15 : 19) + (isDragging ? dragOffsetY * -0.04 : 0);
                const translateZ = isActive ? 45 : -Math.abs(visualOffset) * 65;
                const scale = isActive ? 1.03 : 1 - Math.abs(visualOffset) * 0.1;
                const opacity = !isVisible ? 0 : isActive ? 1 : Math.max(0.25, 0.9 - Math.abs(visualOffset) * 0.35);
                const zIndex = 10 - Math.abs(visualOffset);

                return (
                  <motion.div
                    key={project.id}
                    className={`cylinder-card-wrapper ${isActive ? "active-card" : "inactive-card"}`}
                    animate={{
                      y: translateY,
                      rotateX: rotateX,
                      z: translateZ,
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
                      pointerEvents: isActive ? "auto" : isVisible ? "auto" : "none",
                    }}
                    onClick={() => {
                      if (!isActive) setActiveIndex(idx);
                    }}
                  >
                    <div className="cylinder-card">
                      {/* Browser Mockup Window Header */}
                      <div className="cylinder-card-browser-bar">
                        <div className="browser-dots">
                          <span className="dot dot-red" />
                          <span className="dot dot-yellow" />
                          <span className="dot dot-green" />
                        </div>
                        <div className="browser-url-pill">
                          <span>{project.title.toLowerCase().replace(/\s+/g, "-")}.dev</span>
                        </div>
                        <div className="browser-badge">{project.category}</div>
                      </div>

                      {/* Project Image Canvas */}
                      <div className="cylinder-card-img-wrap">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="cylinder-card-img"
                        />
                        {/* Shimmer / Glass reflection overlay */}
                        <div className="cylinder-card-gloss" />
                      </div>

                      {/* Active Card Bottom Highlight Bar */}
                      {isActive && (
                        <div className="cylinder-active-footer">
                          <span className="active-glow-text">● Active Project</span>
                          <span className="active-title-text">{project.title}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
