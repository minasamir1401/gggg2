import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GithubIcon,
  ExternalLinkIcon,
  StarIcon,
  CodeTagIcon,
  useViewportWidth,
  getProjectDomainLabel,
  getTechIcon,
} from "./projectUtils";

const ChevronLeftIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

export default function Coverflow3DView({ projects }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const vw = useViewportWidth();
  const isMobile = vw < 768;

  const containerRef = useRef(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const currentDragXRef = useRef(0);
  const dragAxisRef = useRef(null);
  const hasMovedRef = useRef(false);

  const total = projects?.length || 0;

  useEffect(() => {
    setCurrentIndex(0);
    setDirection(1);
  }, [projects]);

  const goToNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const jumpToIndex = useCallback(
    (targetIdx) => {
      if (targetIdx === currentIndex || total === 0) return;
      let diff = targetIdx - currentIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      setDirection(diff >= 0 ? 1 : -1);
      setCurrentIndex(targetIdx);
    },
    [currentIndex, total]
  );

  const onMouseDown = (e) => {
    if (e.button !== 0 || isMobile) return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    currentDragXRef.current = e.clientX;
    hasMovedRef.current = false;
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    currentDragXRef.current = e.clientX;
    if (Math.abs(e.clientX - startXRef.current) > 6) {
      hasMovedRef.current = true;
    }
  };

  const onMouseUpOrLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = currentDragXRef.current - startXRef.current;
    if (diff < -45) goToNext();
    else if (diff > 45) goToPrev();
  };

  const onTouchStart = (e) => {
    const touch = e.touches[0];
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
    currentDragXRef.current = touch.clientX;
    dragAxisRef.current = null;
    hasMovedRef.current = false;
  };

  const onTouchMove = (e) => {
    const touch = e.touches[0];
    const dx = touch.clientX - startXRef.current;
    const dy = touch.clientY - startYRef.current;

    if (!dragAxisRef.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      dragAxisRef.current = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
    }

    if (dragAxisRef.current === "x") {
      currentDragXRef.current = touch.clientX;
      hasMovedRef.current = true;
    }
  };

  const onTouchEnd = () => {
    if (dragAxisRef.current !== "x") return;
    const diff = currentDragXRef.current - startXRef.current;
    if (diff < -36) goToNext();
    else if (diff > 36) goToPrev();
    dragAxisRef.current = null;
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isThrottled = false;
    const handleWheel = (e) => {
      if (isThrottled) return;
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
    return <div className="coverflow-empty">No projects found in this category.</div>;
  }

  const activeProject = projects[currentIndex] || projects[0];
  const maxVisibleOffset = Math.min(
    isMobile ? 1 : 2,
    Math.max(0, Math.floor((total - 2) / 2))
  );

  const stepX = isMobile ? (vw < 400 ? 150 : 175) : 300;

  const visibleItems = [];
  for (let i = 0; i < total; i++) {
    let offset = i - currentIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    if (Math.abs(offset) <= maxVisibleOffset) {
      visibleItems.push({ project: projects[i], idx: i, offset });
    }
  }

  if (isMobile) {
    return (
      <div className="coverflow-mobile-shell">
        <div className="coverflow-mobile-topbar">
          <div className="coverflow-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>

          <div className="coverflow-mobile-meta">
            <span className="coverflow-mobile-category">{activeProject.category}</span>
            <CodeTagIcon size={15} />
          </div>
        </div>

        <div
          className="coverflow-mobile-stage"
          ref={containerRef}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="coverflow-mobile-track">
            <AnimatePresence initial={false} custom={direction}>
              {visibleItems.map(({ project, idx, offset }) => {
                const isCenter = offset === 0;
                const translateX = offset * stepX;
                const translateZ = isCenter ? 36 : -95;
                const rotateY = isCenter ? 0 : offset < 0 ? 34 : -34;
                const scale = isCenter ? 1 : 0.78;
                const opacity = isCenter ? 1 : 0.72;
                const zIndex = isCenter ? 20 : 10;

                const enterOffset = direction >= 0 ? 1.8 : -1.8;
                const exitOffset = direction >= 0 ? -1.8 : 1.8;

                return (
                  <motion.div
                    key={project.id}
                    custom={direction}
                    className={`coverflow-mobile-frame-item ${isCenter ? "is-center" : "is-side"}`}
                    initial={{
                      x: enterOffset * stepX,
                      z: -120,
                      rotateY: enterOffset < 0 ? 34 : -34,
                      scale: 0.72,
                      opacity: 0,
                    }}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    exit={{
                      x: exitOffset * stepX,
                      z: -120,
                      rotateY: exitOffset < 0 ? 34 : -34,
                      scale: 0.72,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ zIndex }}
                    onClick={() => {
                      if (hasMovedRef.current) return;
                      if (!isCenter) jumpToIndex(idx);
                    }}
                  >
                    <div className="coverflow-mobile-frame">
                      <div className="mobile-frame-bar">
                        <span className="dot dot-red" />
                        <span className="dot dot-yellow" />
                        <span className="dot dot-green" />
                      </div>
                      <div className="mobile-frame-img-wrap">
                        <img
                          src={project.image}
                          alt={project.title}
                          decoding="async"
                          className="mobile-frame-img"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div className="coverflow-mobile-controls">
          <button
            type="button"
            className="coverflow-mobile-arrow"
            onClick={goToPrev}
            aria-label="Previous Project"
          >
            <ChevronLeftIcon />
          </button>

          <div className="coverflow-pagination">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`pagination-pill ${idx === currentIndex ? "active" : ""}`}
                onClick={() => jumpToIndex(idx)}
                aria-label={`View ${p.title}`}
                title={p.title}
              />
            ))}
          </div>

          <button
            type="button"
            className="coverflow-mobile-arrow"
            onClick={goToNext}
            aria-label="Next Project"
          >
            <ChevronRightIcon />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            className="coverflow-mobile-details"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="mobile-details-title-row">
              <h3 className="coverflow-mobile-title">{activeProject.title}</h3>
              {activeProject.featured && (
                <span className="coverflow-mobile-featured">
                  <StarIcon size={10} />
                  <span>Featured</span>
                </span>
              )}
            </div>

            <p className="coverflow-mobile-desc">{activeProject.brief}</p>

            <div className="coverflow-mobile-tech">
              {activeProject.tech.map((t, i) => (
                <span key={i} className="coverflow-mobile-tech-pill">
                  <span className="mobile-tech-icon">{getTechIcon(t)}</span>
                  <span>{t}</span>
                </span>
              ))}
            </div>

            <div className="coverflow-mobile-actions">
              {activeProject.demo && activeProject.demo !== "#" && (
                <a
                  href={activeProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="coverflow-mobile-btn coverflow-mobile-btn-primary"
                >
                  <span>Live Demo</span>
                  <ExternalLinkIcon size={14} />
                </a>
              )}
              {activeProject.github && activeProject.github !== "#" && (
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="coverflow-mobile-btn coverflow-mobile-btn-secondary"
                >
                  <GithubIcon size={15} />
                  <span>Code</span>
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="coverflow-wrapper">
      <div className="coverflow-ambient-glow" aria-hidden="true" />

      <div className="coverflow-header-row">
        <div className="coverflow-counter">
          <span className="current-num">{String(currentIndex + 1).padStart(2, "0")}</span>
          <span className="divider">/</span>
          <span className="total-num">{String(total).padStart(2, "0")}</span>
        </div>

        <div className="coverflow-drag-hint">
          <span>Swipe, drag, or click arrows to explore</span>
        </div>
      </div>

      <div
        className={`coverflow-stage ${isDragging ? "is-dragging" : ""}`}
        ref={containerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUpOrLeave}
        onMouseLeave={onMouseUpOrLeave}
      >
        {total > 1 && (
          <>
            <button
              type="button"
              className="coverflow-nav-btn prev-btn"
              onClick={(e) => {
                e.stopPropagation();
                goToPrev();
              }}
              aria-label="Previous Project"
              title="Previous Project"
            >
              <ChevronLeftIcon />
            </button>

            <button
              type="button"
              className="coverflow-nav-btn next-btn"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              aria-label="Next Project"
              title="Next Project"
            >
              <ChevronRightIcon />
            </button>
          </>
        )}

        <div className="coverflow-track">
          <AnimatePresence initial={false} custom={direction}>
            {visibleItems.map(({ project, idx, offset }) => {
              const isCenter = offset === 0;
              const translateX = offset * stepX;
              const translateZ = isCenter ? 40 : -Math.abs(offset) * 120;
              const rotateY = isCenter ? 0 : offset < 0 ? 28 : -28;
              const scale = isCenter ? 1 : 0.84;
              const opacity = isCenter ? 1 : Math.max(0.35, 0.85 - Math.abs(offset) * 0.25);
              const zIndex = 20 - Math.abs(offset);

              const enterOffset = direction >= 0 ? maxVisibleOffset + 0.75 : -(maxVisibleOffset + 0.75);
              const exitOffset = direction >= 0 ? -(maxVisibleOffset + 0.75) : maxVisibleOffset + 0.75;

              return (
                <motion.div
                  key={project.id}
                  custom={direction}
                  className={`coverflow-card-item ${isCenter ? "center-card" : "side-card"}`}
                  initial={{
                    x: enterOffset * stepX,
                    z: -160,
                    rotateY: enterOffset < 0 ? 28 : -28,
                    scale: 0.78,
                    opacity: 0,
                  }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                  }}
                  exit={{
                    x: exitOffset * stepX,
                    z: -160,
                    rotateY: exitOffset < 0 ? 28 : -28,
                    scale: 0.78,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ zIndex }}
                  onClick={() => {
                    if (hasMovedRef.current) return;
                    if (!isCenter) jumpToIndex(idx);
                  }}
                >
                  <article className="coverflow-card">
                    <div className="coverflow-card-header">
                      <div className="coverflow-dots">
                        <span className="dot dot-red" />
                        <span className="dot dot-yellow" />
                        <span className="dot dot-green" />
                      </div>

                      <div className="coverflow-url-tag">
                        <span>{getProjectDomainLabel(project)}</span>
                      </div>

                      <span className="coverflow-category-badge">{project.category}</span>
                    </div>

                    <div className="coverflow-card-image-area">
                      <img
                        src={project.image}
                        alt={project.title}
                        decoding="async"
                        className="coverflow-card-img"
                      />
                      <div className="coverflow-image-sheen" />
                      {project.featured && (
                        <div className="coverflow-featured-ribbon">
                          <StarIcon size={10} />
                          <span>Featured</span>
                        </div>
                      )}
                    </div>

                    <div className="coverflow-card-content">
                      <div>
                        <h3 className="coverflow-card-title">{project.title}</h3>
                        <p className="coverflow-card-desc">{project.brief}</p>
                      </div>

                      <div className="coverflow-card-bottom">
                        <div className="coverflow-tech-chips">
                          {project.tech.map((t, i) => (
                            <span key={i} className="coverflow-tech-pill">
                              {t}
                            </span>
                          ))}
                        </div>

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
                              <ExternalLinkIcon size={13} />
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
                              <GithubIcon size={14} />
                              <span>Code</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="coverflow-pagination">
        {projects.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            className={`pagination-pill ${idx === currentIndex ? "active" : ""}`}
            onClick={() => jumpToIndex(idx)}
            aria-label={`View ${p.title}`}
            title={p.title}
          />
        ))}
      </div>
    </div>
  );
}
