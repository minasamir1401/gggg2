import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

// SVG Icons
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

const ArrowRightIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function TimelineView({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeMilestoneId, setActiveMilestoneId] = useState(null);
  const containerRef = useRef(null);
  const itemRefs = useRef({});

  // Filter projects if internal filter is applied
  const displayedProjects = React.useMemo(() => {
    if (activeFilter === "All") return projects;
    if (activeFilter === "Featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  // Framer Motion scroll-progress for neon laser spine
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Smooth scroll to a milestone
  const scrollToItem = (id) => {
    setActiveMilestoneId(id);
    const el = itemRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="timeline-wrapper" ref={containerRef}>
      {/* 1. Futuristic Mission Control Header */}
      <div className="timeline-control-panel">
        <div className="timeline-panel-top">
          <div className="timeline-status-badge">
            <span className="timeline-live-beacon" />
            <span className="timeline-panel-title">MISSION ROADMAP & TIMELINE</span>
            <span className="timeline-count-chip">{displayedProjects.length} Milestones</span>
          </div>

          {/* Quick Sub-Filter Pills */}
          <div className="timeline-filter-pills">
            {["All", "Featured", "Full Stack", "Frontend"].map((f) => (
              <button
                key={f}
                className={`timeline-filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Milestone Fast-Scroll Checkpoint Bar */}
        <div className="timeline-nav-track-container">
          <div className="timeline-track-label">
            <span>Fast Travel:</span>
          </div>
          <div className="timeline-nav-chips">
            {displayedProjects.map((p, i) => (
              <button
                key={p.id}
                className={`timeline-nav-chip ${activeMilestoneId === p.id ? "active" : ""}`}
                onClick={() => scrollToItem(p.id)}
                title={p.title}
              >
                <span className="chip-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="chip-name">{p.title}</span>
                {p.featured && <span className="chip-star">★</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main High-Tech Spine Timeline */}
      <div className="timeline-container">
        {/* Static Neon Circuit Spine Line */}
        <div className="timeline-spine">
          {/* Real-time Dynamic Laser Beam that fills as you scroll */}
          <motion.div
            className="timeline-spine-laser-fill"
            style={{ scaleY, transformOrigin: "top" }}
          />
          {/* Continuous Pulsing Ambient Energy Orb */}
          <div className="timeline-spine-glow-ambient" />
        </div>

        {/* Timeline Items */}
        <div className="timeline-items">
          {displayedProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            const isHighlighted = activeMilestoneId === project.id;

            return (
              <motion.div
                key={project.id}
                ref={(el) => (itemRefs.current[project.id] = el)}
                className={`timeline-row ${isEven ? "left" : "right"} ${isHighlighted ? "highlighted" : ""}`}
                initial={{ opacity: 0, x: isEven ? -60 : 60, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.34, 1.56, 0.64, 1] }}
                onMouseEnter={() => setActiveMilestoneId(project.id)}
              >
                {/* Central Milestone Cyber Node */}
                <div
                  className="timeline-node"
                  onClick={() => scrollToItem(project.id)}
                  title={`Milestone ${index + 1}: ${project.title}`}
                >
                  <div className="node-glow-outer" />
                  <div className="node-ring-pulse" />
                  <div className="node-core">
                    <span className="node-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  {/* Pulsing Energy Circuit Connector Line to Card */}
                  <div className="node-connector">
                    <div className="node-connector-laser" />
                    <div className="node-connector-photon" />
                  </div>
                </div>

                {/* Milestone Dossier Card Wrapper */}
                <div className="timeline-card-wrapper">
                  <article
                    className={`timeline-card ${project.featured ? "featured" : ""} ${
                      isHighlighted ? "is-active" : ""
                    }`}
                  >
                    {/* Glowing Cyber Accent Line */}
                    <div className="timeline-card-cyber-accent" />

                    {/* Card Top Meta Header */}
                    <div className="timeline-card-header-bar">
                      <div className="timeline-phase-tag">
                        <span className="phase-indicator-dot" />
                        <span>MILESTONE // 0{index + 1}</span>
                      </div>

                      <div className="timeline-header-badges">
                        <span className="timeline-cat-badge">{project.category}</span>
                        {project.featured && (
                          <span className="timeline-featured-pill">
                            <span className="star-icon">★</span> Flagship
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Interactive Image Media with Scanner Effect */}
                    <div
                      className="timeline-card-media"
                      onClick={() => setSelectedProject(project)}
                    >
                      <img src={project.image} alt={project.title} loading="lazy" />
                      <div className="timeline-media-gradient-shade" />
                      <div className="timeline-media-scanline" />

                      {/* Floating Quick View Button */}
                      <button
                        className="timeline-quick-view-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                      >
                        <EyeIcon />
                        <span>Quick View</span>
                      </button>

                      {/* Category Watermark */}
                      <div className="timeline-watermark-tag">{project.category}</div>
                    </div>

                    {/* Card Body */}
                    <div className="timeline-card-body">
                      <div className="timeline-card-title-row">
                        <h3 className="timeline-card-title">{project.title}</h3>
                        <span className="timeline-status-live">
                          <span className="live-dot" />
                          <span>Production</span>
                        </span>
                      </div>

                      <p className="timeline-card-brief">{project.brief}</p>

                      {/* Tech Chips */}
                      <div className="timeline-tech-stack">
                        {project.tech.map((t, i) => (
                          <span key={i} className="timeline-tech-tag">
                            <span className="tech-dot" />
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Links Bar */}
                      <div className="timeline-actions">
                        {project.demo && project.demo !== "#" && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="timeline-btn timeline-btn-primary"
                          >
                            <span>Live Launch</span>
                            <ExternalLinkIcon />
                          </a>
                        )}

                        {project.github && project.github !== "#" && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="timeline-btn timeline-btn-secondary"
                          >
                            <GithubIcon />
                            <span>Repository</span>
                          </a>
                        )}

                        <button
                          type="button"
                          className="timeline-btn timeline-btn-ghost"
                          onClick={() => setSelectedProject(project)}
                          title="Inspect Details"
                        >
                          <EyeIcon />
                          <span>Inspect</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 3. Interactive Quick View Holographic Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="timeline-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="timeline-modal-card"
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="timeline-modal-close"
                onClick={() => setSelectedProject(null)}
                title="Close Window"
              >
                <CloseIcon />
              </button>

              {/* Modal Image Header */}
              <div className="timeline-modal-media">
                <img src={selectedProject.image} alt={selectedProject.title} />
                <div className="timeline-modal-media-overlay">
                  <span className="timeline-modal-badge">{selectedProject.category}</span>
                  {selectedProject.featured && (
                    <span className="timeline-modal-featured">★ Featured Architecture</span>
                  )}
                </div>
              </div>

              {/* Modal Details Content */}
              <div className="timeline-modal-content">
                <div className="timeline-modal-header">
                  <h2 className="timeline-modal-title">{selectedProject.title}</h2>
                  <p className="timeline-modal-brief">{selectedProject.brief}</p>
                </div>

                {/* Tech Stack Pills */}
                <div className="timeline-modal-section">
                  <h4 className="timeline-modal-subtitle">Technologies & Frameworks</h4>
                  <div className="timeline-tech-stack">
                    {selectedProject.tech.map((t, idx) => (
                      <span key={idx} className="timeline-tech-tag modal-tag">
                        <span className="tech-dot" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights List */}
                <div className="timeline-modal-highlights">
                  <div className="highlight-pill">
                    <span className="highlight-icon">⚡</span>
                    <span>High Performance</span>
                  </div>
                  <div className="highlight-pill">
                    <span className="highlight-icon">📱</span>
                    <span>Fully Responsive</span>
                  </div>
                  <div className="highlight-pill">
                    <span className="highlight-icon">🛡️</span>
                    <span>Production Architecture</span>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="timeline-modal-footer">
                  {selectedProject.demo && selectedProject.demo !== "#" && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="timeline-btn timeline-btn-primary"
                    >
                      <span>Open Live Application</span>
                      <ExternalLinkIcon />
                    </a>
                  )}
                  {selectedProject.github && selectedProject.github !== "#" && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="timeline-btn timeline-btn-secondary"
                    >
                      <GithubIcon />
                      <span>Explore Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
