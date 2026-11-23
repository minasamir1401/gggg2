import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { GithubIcon, ExternalLinkIcon, StarIcon } from "./projectUtils";

const EyeIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const BoltIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const DeviceIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export default function TimelineView({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeMilestoneId, setActiveMilestoneId] = useState(null);
  const containerRef = useRef(null);
  const itemRefs = useRef({});

  const displayedProjects = React.useMemo(() => {
    if (activeFilter === "All") return projects;
    if (activeFilter === "Featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const scrollToItem = (id) => {
    setActiveMilestoneId(id);
    const el = itemRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="timeline-wrapper" ref={containerRef}>
      <div className="timeline-control-panel">
        <div className="timeline-panel-top">
          <div className="timeline-status-badge">
            <span className="timeline-live-beacon" />
            <span className="timeline-panel-title">Project Roadmap</span>
            <span className="timeline-count-chip">{displayedProjects.length} Projects</span>
          </div>

          <div className="timeline-filter-pills">
            {["All", "Featured", "Full Stack", "Frontend"].map((f) => (
              <button
                key={f}
                type="button"
                className={`timeline-filter-btn ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="timeline-nav-track-container">
          <div className="timeline-track-label">
            <span>Jump to:</span>
          </div>
          <div className="timeline-nav-chips">
            {displayedProjects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`timeline-nav-chip ${activeMilestoneId === p.id ? "active" : ""}`}
                onClick={() => scrollToItem(p.id)}
                title={p.title}
              >
                <span className="chip-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="chip-name">{p.title}</span>
                {p.featured && <span className="chip-star"><StarIcon size={9} /></span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="timeline-container">
        <div className="timeline-spine">
          <motion.div
            className="timeline-spine-laser-fill"
            style={{ scaleY, transformOrigin: "top" }}
          />
        </div>

        <div className="timeline-items">
          {displayedProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            const isHighlighted = activeMilestoneId === project.id;

            return (
              <motion.div
                key={project.id}
                ref={(el) => (itemRefs.current[project.id] = el)}
                className={`timeline-row ${isEven ? "left" : "right"} ${isHighlighted ? "highlighted" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onMouseEnter={() => setActiveMilestoneId(project.id)}
              >
                <div
                  className="timeline-node"
                  onClick={() => scrollToItem(project.id)}
                  title={`Project ${index + 1}: ${project.title}`}
                >
                  <div className="node-core">
                    <span className="node-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="node-connector" />
                </div>

                <div className="timeline-card-wrapper">
                  <article
                    className={`timeline-card ${project.featured ? "featured" : ""} ${
                      isHighlighted ? "is-active" : ""
                    }`}
                  >
                    <div className="timeline-card-cyber-accent" />

                    <div className="timeline-card-header-bar">
                      <div className="timeline-phase-tag">
                        <span className="phase-indicator-dot" />
                        <span>PROJECT // {String(index + 1).padStart(2, "0")}</span>
                      </div>

                      <div className="timeline-header-badges">
                        <span className="timeline-cat-badge">{project.category}</span>
                        {project.featured && (
                          <span className="timeline-featured-pill">
                            <StarIcon size={9} />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className="timeline-card-media"
                      onClick={() => setSelectedProject(project)}
                    >
                      <img src={project.image} alt={project.title} decoding="async" />
                      <div className="timeline-media-gradient-shade" />

                      <button
                        type="button"
                        className="timeline-quick-view-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                      >
                        <EyeIcon />
                        <span>Quick View</span>
                      </button>

                      <div className="timeline-watermark-tag">{project.category}</div>
                    </div>

                    <div className="timeline-card-body">
                      <div className="timeline-card-title-row">
                        <h3 className="timeline-card-title">{project.title}</h3>
                        <span className="timeline-status-live">
                          <span className="live-dot" />
                          <span>Production</span>
                        </span>
                      </div>

                      <p className="timeline-card-brief">{project.brief}</p>

                      <div className="timeline-tech-stack">
                        {project.tech.map((t, i) => (
                          <span key={i} className="timeline-tech-tag">
                            <span className="tech-dot" />
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="timeline-actions">
                        {project.demo && project.demo !== "#" && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="timeline-btn timeline-btn-primary"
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
                            className="timeline-btn timeline-btn-secondary"
                          >
                            <GithubIcon size={14} />
                            <span>Source</span>
                          </a>
                        )}

                        <button
                          type="button"
                          className="timeline-btn timeline-btn-ghost"
                          onClick={() => setSelectedProject(project)}
                          title="Inspect Details"
                        >
                          <EyeIcon />
                          <span>Details</span>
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
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="timeline-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                title="Close"
              >
                <CloseIcon />
              </button>

              <div className="timeline-modal-media">
                <img src={selectedProject.image} alt={selectedProject.title} />
                <div className="timeline-modal-media-overlay">
                  <span className="timeline-modal-badge">{selectedProject.category}</span>
                  {selectedProject.featured && (
                    <span className="timeline-modal-featured">
                      <StarIcon size={10} />
                      <span>Featured</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="timeline-modal-content">
                <div className="timeline-modal-header">
                  <h2 className="timeline-modal-title">{selectedProject.title}</h2>
                  <p className="timeline-modal-brief">{selectedProject.brief}</p>
                </div>

                <div className="timeline-modal-section">
                  <h4 className="timeline-modal-subtitle">Technologies &amp; Frameworks</h4>
                  <div className="timeline-tech-stack">
                    {selectedProject.tech.map((t, idx) => (
                      <span key={idx} className="timeline-tech-tag modal-tag">
                        <span className="tech-dot" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="timeline-modal-highlights">
                  <div className="highlight-pill">
                    <span className="highlight-icon"><BoltIcon /></span>
                    <span>High Performance</span>
                  </div>
                  <div className="highlight-pill">
                    <span className="highlight-icon"><DeviceIcon /></span>
                    <span>Fully Responsive</span>
                  </div>
                  <div className="highlight-pill">
                    <span className="highlight-icon"><ShieldIcon /></span>
                    <span>Production Architecture</span>
                  </div>
                </div>

                <div className="timeline-modal-footer">
                  {selectedProject.demo && selectedProject.demo !== "#" && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="timeline-btn timeline-btn-primary"
                    >
                      <span>Open Live Application</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  )}
                  {selectedProject.github && selectedProject.github !== "#" && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="timeline-btn timeline-btn-secondary"
                    >
                      <GithubIcon size={15} />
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
