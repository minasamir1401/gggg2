import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GithubIcon,
  ExternalLinkIcon,
  StarIcon,
  useViewportWidth,
  getProjectDomainLabel,
  getTechIcon,
} from "./projectUtils";

const ChevronUpIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const DiagonalArrowIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const PlayTriangleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 4.75a1.25 1.25 0 0 1 1.9-.1l.08.05 11.5 7.25a1.25 1.25 0 0 1 0 2.1l-11.5 7.25A1.25 1.25 0 0 1 6 20.25V4.75Z" />
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21s-7.5-4.35-9.5-9.2C1.15 8.5 3.2 4.75 6.85 4.25A5.4 5.4 0 0 1 12 6.65a5.4 5.4 0 0 1 5.15-2.4c3.65.5 5.7 4.25 4.35 7.55-2 4.85-9.5 9.2-9.5 9.2Z"
    />
  </svg>
);

export default function Showcase3DView({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [favorites, setFavorites] = useState(() => new Set());

  const vw = useViewportWidth();
  const isMobile = vw < 768;

  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const currentXRef = useRef(0);
  const currentYRef = useRef(0);
  const dragAxisRef = useRef(null);

  const total = projects?.length || 0;
  const currentProject = projects && projects[activeIndex] ? projects[activeIndex] : null;

  useEffect(() => {
    setActiveIndex(0);
    setDirection(1);
  }, [projects]);

  const goToNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const jumpToIndex = useCallback(
    (targetIdx) => {
      if (targetIdx === activeIndex || total === 0) return;
      let diff = targetIdx - activeIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      setDirection(diff >= 0 ? 1 : -1);
      setActiveIndex(targetIdx);
    },
    [activeIndex, total]
  );

  const onMouseDown = (e) => {
    if (e.button !== 0 || isMobile) return;
    setIsDragging(true);
    startYRef.current = e.clientY;
    currentYRef.current = e.clientY;
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    currentYRef.current = e.clientY;
  };

  const onMouseUpOrLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = currentYRef.current - startYRef.current;
    if (diff < -35) goToNext();
    else if (diff > 35) goToPrev();
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
    currentXRef.current = touch.clientX;
    dragAxisRef.current = null;
  };

  const handleTouchMove = (e) => {
    const touch = e.touches[0];
    const dx = touch.clientX - startXRef.current;
    const dy = touch.clientY - startYRef.current;
    if (!dragAxisRef.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      dragAxisRef.current = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
    }
    if (dragAxisRef.current === "x") {
      currentXRef.current = touch.clientX;
    }
  };

  const handleTouchEnd = () => {
    if (dragAxisRef.current === "x") {
      const diff = currentXRef.current - startXRef.current;
      if (diff < -36) goToNext();
      else if (diff > 36) goToPrev();
    }
    dragAxisRef.current = null;
  };

  if (!projects || projects.length === 0 || !currentProject) {
    return <div className="showcase3d-empty">No projects available for this category.</div>;
  }

  const maxVisibleOffset = Math.min(
    isMobile ? 1 : 2,
    Math.max(0, Math.floor((total - 2) / 2))
  );

  const stepY = isMobile ? 54 : 115;

  const visibleCards = [];
  for (let i = 0; i < total; i++) {
    let offset = i - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    if (Math.abs(offset) <= maxVisibleOffset) {
      visibleCards.push({ project: projects[i], idx: i, offset });
    }
  }

  const toggleFavorite = (projectId) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) next.delete(projectId);
      else next.add(projectId);
      return next;
    });
  };

  if (isMobile) {
    const mobileSlideX = vw <= 380 ? 156 : 176;
    const isFavorited = favorites.has(currentProject.id);
    const spaceIdx = currentProject.title.indexOf(" ");
    const titlePrefix = spaceIdx > 0 ? `${currentProject.title.slice(0, spaceIdx)} ` : "";
    const titleAccent = spaceIdx > 0 ? currentProject.title.slice(spaceIdx + 1) : currentProject.title;

    return (
      <div className="showcase3d-mobile-shell">
        <div className="showcase3d-mobile-ambient" aria-hidden="true" />

        <div className="showcase3d-mobile-topbar">
          <div className="showcase3d-mobile-counter" aria-label={`Project ${activeIndex + 1} of ${total}`}>
            <span className="showcase3d-mobile-counter-current">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="showcase3d-mobile-counter-total">
              / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="showcase3d-mobile-badges">
            <span className="showcase3d-mobile-cat">{currentProject.category}</span>
            {currentProject.featured && (
              <span className="showcase3d-mobile-featured">
                <StarIcon size={11} />
                Featured
              </span>
            )}
          </div>
        </div>

        <div
          className="showcase3d-mobile-stage"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="showcase3d-mobile-track">
            <AnimatePresence initial={false} mode="popLayout">
              {visibleCards.map(({ project, idx, offset }) => {
                const isCenter = offset === 0;
                const domainLabel = getProjectDomainLabel(project);
                return (
                  <motion.div
                    key={project.id}
                    className={`showcase3d-mobile-card ${isCenter ? "active" : ""}`}
                    style={{ zIndex: isCenter ? 10 : 4 - Math.abs(offset) }}
                    initial={{
                      x: (offset + direction * 0.65) * mobileSlideX,
                      z: -50,
                      scale: 0.7,
                      opacity: 0,
                      rotateY: (offset + direction * 0.65) * -36,
                    }}
                    animate={{
                      x: offset * mobileSlideX,
                      y: isCenter ? 0 : 8,
                      z: isCenter ? 42 : -36,
                      scale: isCenter ? 1 : 0.76,
                      opacity: isCenter ? 1 : 0.5,
                      rotateY: offset * -36,
                    }}
                    exit={{
                      x: (offset - direction * 0.65) * mobileSlideX,
                      z: -50,
                      scale: 0.7,
                      opacity: 0,
                    }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    onClick={() => !isCenter && jumpToIndex(idx)}
                  >
                    <div className="showcase3d-mobile-card-bar">
                      <div className="showcase3d-mobile-dots" aria-hidden="true">
                        <span className="win-dot win-dot-red" />
                        <span className="win-dot win-dot-yellow" />
                        <span className="win-dot win-dot-green" />
                      </div>
                      <span className="showcase3d-mobile-domain">{domainLabel}</span>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="showcase3d-mobile-card-ext"
                        aria-label={`Open ${project.title} website`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLinkIcon size={12} />
                      </a>
                    </div>

                    <div className="showcase3d-mobile-card-media">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        decoding="async"
                      />
                    </div>

                    <div className="showcase3d-mobile-card-footer">
                      <span className="showcase3d-mobile-card-name">{project.title}</span>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="showcase3d-mobile-card-launch"
                        aria-label={`Visit ${project.title}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DiagonalArrowIcon />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div className="showcase3d-mobile-controls">
          <button
            type="button"
            className="showcase3d-mobile-nav-btn"
            onClick={goToPrev}
            aria-label="Previous project"
          >
            <ChevronLeftIcon />
          </button>

          <div className="showcase3d-mobile-pagination" role="tablist" aria-label="Select project">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${p.title}`}
                className={`showcase3d-mobile-dot ${idx === activeIndex ? "active" : ""}`}
                onClick={() => jumpToIndex(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="showcase3d-mobile-nav-btn"
            onClick={goToNext}
            aria-label="Next project"
          >
            <ChevronRightIcon />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            className="showcase3d-mobile-details-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <h3 className="showcase3d-mobile-title">
              {titlePrefix}
              <span className="showcase3d-mobile-title-accent">{titleAccent}</span>
            </h3>

            <p className="showcase3d-mobile-desc">{currentProject.brief}</p>

            <div className="showcase3d-mobile-tech-list">
              {currentProject.tech.slice(0, 4).map((techName, index) => (
                <span key={index} className="showcase3d-mobile-tech-pill">
                  <span className="tech-pill-icon">{getTechIcon(techName)}</span>
                  {techName}
                </span>
              ))}
            </div>

            <div className="showcase3d-mobile-actions">
              <a
                href={currentProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase3d-mobile-demo-btn"
              >
                <PlayTriangleIcon />
                <span>Live Demo</span>
                <ExternalLinkIcon size={15} />
              </a>

              <div className="showcase3d-mobile-secondary-actions">
                <button
                  type="button"
                  className={`showcase3d-mobile-icon-btn ${isFavorited ? "is-favorited" : ""}`}
                  onClick={() => toggleFavorite(currentProject.id)}
                  aria-pressed={isFavorited}
                  aria-label={isFavorited ? `Remove ${currentProject.title} from favorites` : `Save ${currentProject.title} to favorites`}
                >
                  <HeartIcon filled={isFavorited} />
                </button>

                {currentProject.github && currentProject.github !== "#" && (
                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showcase3d-mobile-icon-btn"
                    aria-label={`View ${currentProject.title} source code on GitHub`}
                  >
                    <GithubIcon size={17} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="showcase3d-wrapper">
      <div className="showcase3d-ambient" aria-hidden="true" />

      <div className="showcase3d-container">
        <div className="showcase3d-details-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              className="showcase3d-info-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="showcase3d-meta-row">
                <span className="showcase3d-index">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <span className="showcase3d-total">/ {String(total).padStart(2, "0")}</span>
                </span>

                <div className="showcase3d-tags-group">
                  <span className="showcase3d-category-pill">{currentProject.category}</span>
                  {currentProject.featured && (
                    <span className="showcase3d-featured-pill">
                      <StarIcon size={10} />
                      <span>Featured</span>
                    </span>
                  )}
                </div>
              </div>

              <h3 className="showcase3d-title">{currentProject.title}</h3>
              <p className="showcase3d-brief">{currentProject.brief}</p>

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

              <div className="showcase3d-actions-row">
                {currentProject.demo && currentProject.demo !== "#" && (
                  <a
                    href={currentProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="showcase3d-btn showcase3d-btn-primary"
                  >
                    <span>Live Preview</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                )}
                {currentProject.github && currentProject.github !== "#" && (
                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="showcase3d-btn showcase3d-btn-secondary"
                  >
                    <GithubIcon size={15} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="showcase3d-stepper">
            <div className="stepper-buttons">
              <button
                type="button"
                className="stepper-btn"
                onClick={goToPrev}
                title="Previous Project"
                aria-label="Previous Project"
              >
                <ChevronUpIcon />
              </button>
              <button
                type="button"
                className="stepper-btn"
                onClick={goToNext}
                title="Next Project"
                aria-label="Next Project"
              >
                <ChevronDownIcon />
              </button>
            </div>

            <div className="stepper-indicators">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`stepper-dot ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => jumpToIndex(idx)}
                  aria-label={`Select ${p.title}`}
                  title={p.title}
                />
              ))}
            </div>

            <span className="stepper-hint">
              {isMobile ? "Tap controls or swipe card" : "Drag or use arrows to switch"}
            </span>
          </div>
        </div>

        <div className="showcase3d-cylinder-col">
          <div
            className={`cylinder-viewport ${isDragging ? "is-dragging" : ""}`}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUpOrLeave}
            onMouseLeave={onMouseUpOrLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="cylinder-scene">
              <AnimatePresence initial={false} custom={direction}>
                {visibleCards.map(({ project, idx, offset }) => {
                  const isActive = offset === 0;
                  const translateY = offset * stepY;
                  const rotateX = -offset * (isMobile ? 12 : 18);
                  const translateZ = isActive ? 35 : -Math.abs(offset) * 65;
                  const scale = isActive ? 1.02 : 1 - Math.abs(offset) * 0.1;
                  const opacity = isActive ? 1 : Math.max(0.32, 0.88 - Math.abs(offset) * 0.32);
                  const zIndex = 10 - Math.abs(offset);

                  const enterOffset = direction >= 0 ? maxVisibleOffset + 0.7 : -(maxVisibleOffset + 0.7);
                  const exitOffset = direction >= 0 ? -(maxVisibleOffset + 0.7) : maxVisibleOffset + 0.7;

                  return (
                    <motion.div
                      key={project.id}
                      custom={direction}
                      className={`cylinder-card-wrapper ${isActive ? "active-card" : "inactive-card"}`}
                      initial={{
                        y: enterOffset * stepY,
                        rotateX: -enterOffset * 16,
                        z: -120,
                        scale: 0.76,
                        opacity: 0,
                      }}
                      animate={{
                        y: translateY,
                        rotateX,
                        z: translateZ,
                        scale,
                        opacity,
                      }}
                      exit={{
                        y: exitOffset * stepY,
                        rotateX: -exitOffset * 16,
                        z: -120,
                        scale: 0.76,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ zIndex }}
                      onClick={() => {
                        if (!isActive) jumpToIndex(idx);
                      }}
                    >
                      <div className="cylinder-card">
                        <div className="cylinder-card-browser-bar">
                          <div className="browser-dots">
                            <span className="dot dot-red" />
                            <span className="dot dot-yellow" />
                            <span className="dot dot-green" />
                          </div>
                          <div className="browser-url-pill">
                            <span>{getProjectDomainLabel(project)}</span>
                          </div>
                          <div className="browser-badge">{project.category}</div>
                        </div>

                        <div className="cylinder-card-img-wrap">
                          <img
                            src={project.image}
                            alt={project.title}
                            decoding="async"
                            className="cylinder-card-img"
                          />
                          <div className="cylinder-card-gloss" />
                        </div>

                        {isActive && (
                          <div className="cylinder-active-footer">
                            <span className="active-glow-text">Active Project</span>
                            <span className="active-title-text">{project.title}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
