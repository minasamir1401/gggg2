import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import Coverflow3DView from "./Coverflow3DView";
import Showcase3DView from "./Showcase3DView";
import TimelineView from "./TimelineView";
import "./projects.css";
import redGateImg from "../../assets/Screenshot 2026-04-05 103315.jpg";
import codexImg from "../../assets/Screenshot 2026-04-05 104420.jpg";
import zahabakImg from "../../assets/Screenshot 2026-04-05 103950.jpg";
import medicineHubImg from "../../assets/medicineHubImg.jpg";
import hallaCosmeticsImg from "../../assets/hallaCosmeticsImg.jpg";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
  </svg>
);

const LinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
    <path fillRule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
  </svg>
);

const portfolioData = [
  {
    id: 11,
    image: medicineHubImg,
    title: "Vitamins & Medicine Hub",
    brief: "A comprehensive medical e-commerce store with an AI-integrated dashboard for managing orders, adding products, and smart sales assistance.",
    tech: ["Next.js", "AI Integration", "Tailwind", "Dashboard"],
    category: "Full Stack",
    github: "#",
    demo: "https://ahmed.red-gate.tech/",
    featured: true,
  },
  {
    id: 10,
    image: hallaCosmeticsImg,
    title: "Halla Cosmetics",
    brief: "A premium cosmetics brand website featuring a sleek company introduction section and an immersive integrated shopping store built with React.",
    tech: ["React.js", "Framer Motion", "Vanilla CSS", "E-Commerce"],
    category: "Frontend",
    github: "#",
    demo: "https://special-winner-ctlob87yd-mina15g4y-5673s-projects.vercel.app/",
    featured: true,
  },
  {
    id: 9,
    image: codexImg,
    title: "Codex",
    brief: "An AI-powered programming learning platform combining interactive tutorials similar to W3Schools with AI assistance.",
    tech: ["Next.js", "AI Integration", "EdTech"],
    category: "Full Stack",
    github: "#",
    demo: "https://codex-minaq.vercel.app/",
    featured: true,
  },
  {
    id: 8,
    image: zahabakImg,
    title: "Zahabak",
    brief: "A live tracking platform for gold, silver, and currency rates powered by Python web scraping.",
    tech: ["Next.js", "Python Scraping", "Finance"],
    category: "Full Stack",
    github: "#",
    demo: "https://zahabak.red-gate.tech/gold",
    featured: true,
  },
  {
    id: 7,
    image: redGateImg,
    title: "Red Gate",
    brief: "A complete real estate portal featuring a dedicated React dashboard and a robust Node.js backend.",
    tech: ["React", "Node.js", "Dashboard", "Real Estate"],
    category: "Full Stack",
    github: "#",
    demo: "https://red-gate.tech/",
    featured: true,
  },
  {
    id: 1,
    image: "https://l.top4top.io/p_3715lwcil1.jpg",
    title: "E-Commerce",
    brief: "A full-featured online store with cart, checkout, and payment gateways.",
    tech: ["React.js", "Redux", "Tailwind"],
    category: "Frontend",
    github: "https://github.com/minasamir1401/blue-ecommerce-main.git",
    demo: "https://minasamir1401.github.io/blue-ecommerce-main/",
    featured: false,
  },
  {
    id: 2,
    image: 'https://f.top4top.io/p_3715iwmpc1.jpg',
    title: "Portfolio",
    brief: "A modern, animated personal portfolio presenting skills and projects.",
    tech: ["React.js", "Vite", "CSS3"],
    category: "Frontend",
    github: "https://github.com/minasamir1401/my-vite-portfolio",
    demo: "https://minasamir1401.github.io/my-vite-portfolio/",
    featured: false,
  },
  {
    id: 3,
    image: "https://a.top4top.io/p_3715dyakc2.jpg",
    title: "Food-Lover",
    brief: "A restaurant finder and food ordering web application.",
    tech: ["HTML5", "CSS", "JavaScript"],
    category: "Frontend",
    github: "https://github.com/minasamir1401/Food-Lover-main",
    demo: "https://minasamir1401.github.io/Food-Lover-main/",
    featured: false,
  },
  {
    id: 4,
    image: "https://d.top4top.io/p_3715huivz1.jpeg",
    title: "Dar Al-Kalima Platform",
    brief: "An educational platform including an automated backend and a dashboard.",
    tech: ["Next.js", "Node.js", "MongoDB"],
    category: "Full Stack",
    github: "https://github.com/minasamir1401/Dar-al-Kalima-backend",
    demo: "https://dar-al-kalima.vercel.app/",
    featured: false,
  },
  {
    id: 5,
    image: "https://e.top4top.io/p_3728oo7y51.jpg",
    title: "FrameLab",
    brief: "AI-powered image generator built with React for creating unique visuals easily and quickly.",
    tech: ["React", "AI", "CSS"],
    category: "Frontend",
    github: "https://github.com/minasamir1401/Next.js-Dashboard-Project",
    demo: "https://frame-lab-psi.vercel.app/",
    featured: false,
  },
  {
    id: 6,
    image: "https://f.top4top.io/p_3715vx7m21.jpg",
    title: "Read Up News",
    brief: "Stay updated with real-time global news fetching from various API sources.",
    tech: ["React.js", "API", "CSS3"],
    category: "Frontend",
    github: "https://github.com/minasamir1401/Read-Up-News",
    demo: "https://read-up-news.web.app/",
    featured: false,
  },
];

const categories = ["All", "Featured", "Full Stack", "Frontend"];

const viewModes = [
  { id: "coverflow", label: "3D Cards", sub: "Swipe Deck", icon: "🎴" },
  { id: "showcase3d", label: "3D Wheel", sub: "Rotating View", icon: "🎡" },
  { id: "timeline", label: "Timeline", sub: "Chronological", icon: "⚡" },
  { id: "grid", label: "Grid View", sub: "All Projects", icon: "🔲" },
];

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [viewMode, setViewMode] = useState("coverflow");
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredProjects = activeFilter === "All"
    ? portfolioData
    : activeFilter === "Featured"
    ? portfolioData.filter(p => p.featured)
    : portfolioData.filter(p => p.category === activeFilter);

  return (
    <section className="projects" id="projects">
      {/* Background decorative elements */}
      <div className="projects-bg-glow projects-bg-glow-1" aria-hidden="true" />
      <div className="projects-bg-glow projects-bg-glow-2" aria-hidden="true" />

      <div className="container projects-container">
        {/* Section Header */}
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="projects-label">
            <span className="projects-label-dot" />
            <span>Portfolio Showcase</span>
          </div>
          <h2 className="projects-title">
            Featured <span className="gradient-text">Masterpieces</span>
          </h2>
          <p className="projects-subtitle">
            A curated collection of my best work — explore via 3 interactive perspectives: Planetary Orbit, Linear Timeline, or Classic Grid.
          </p>

          {/* View Mode Switcher Toolbar */}
          <div className="view-mode-selector">
            <div className="view-mode-pills">
              {viewModes.map((mode) => {
                const isActive = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    className={`view-mode-btn ${isActive ? "active" : ""}`}
                    onClick={() => setViewMode(mode.id)}
                  >
                    <span className="mode-icon">{mode.icon}</span>
                    <span className="mode-text-group">
                      <span className="mode-label">{mode.label}</span>
                      <span className="mode-sub">{mode.sub}</span>
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activeViewModeIndicator"
                        className="active-mode-indicator"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          className="projects-filter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
              {cat === "Featured" && (
                <span className="filter-badge">{portfolioData.filter(p => p.featured).length}</span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Dynamic Multi-View Showcase */}
        <div className="projects-view-viewport">
          <AnimatePresence mode="wait">
            {viewMode === "coverflow" && (
              <motion.div
                key="coverflow-view"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <Coverflow3DView projects={filteredProjects} />
              </motion.div>
            )}

            {viewMode === "showcase3d" && (
              <motion.div
                key="showcase3d-view"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <Showcase3DView projects={filteredProjects} />
              </motion.div>
            )}

            {viewMode === "timeline" && (
              <motion.div
                key="timeline-view"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -35 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <TimelineView projects={filteredProjects} />
              </motion.div>
            )}

            {viewMode === "grid" && (
              <motion.div
                key="grid-view"
                layout
                className="projects-grid"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.85, y: 40 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85, y: 20 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.06,
                        ease: [0.34, 1.56, 0.64, 1]
                      }}
                    >
                      <TiltCard className="project-card-wrapper">
                        <article
                          className={`project-card ${project.featured ? "featured" : ""}`}
                          onMouseEnter={() => setHoveredCard(project.id)}
                          onMouseLeave={() => setHoveredCard(null)}
                        >
                          {/* Featured Badge */}
                          {project.featured && (
                            <div className="featured-badge">
                              <span className="featured-star">★</span>
                              <span>Featured</span>
                            </div>
                          )}

                          {/* Image Area */}
                          <div className="project-image-area">
                            <div className="project-image-wrapper">
                              <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                className={hoveredCard === project.id ? "zoomed" : ""}
                              />
                            </div>

                            {/* Overlay */}
                            <div className="project-overlay">
                              <div className="project-overlay-content">
                                <motion.div
                                  className="project-overlay-links"
                                  initial={{ y: 20, opacity: 0 }}
                                  animate={hoveredCard === project.id ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                                  transition={{ duration: 0.35, ease: "easeOut" }}
                                >
                                  {project.github && project.github !== "#" && (
                                    <a
                                      href={project.github}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="overlay-link"
                                      title="View Source Code"
                                    >
                                      <GithubIcon />
                                      <span>Code</span>
                                    </a>
                                  )}
                                  {project.demo && project.demo !== "#" && (
                                    <a
                                      href={project.demo}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="overlay-link overlay-link-primary"
                                      title="Live Demo"
                                    >
                                      <LinkIcon />
                                      <span>Live</span>
                                    </a>
                                  )}
                                </motion.div>
                              </div>
                            </div>

                            {/* Category Tag */}
                            <div className="project-category-tag">
                              {project.category}
                            </div>
                          </div>

                          {/* Content Area */}
                          <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-brief">{project.brief}</p>

                            {/* Tech Stack */}
                            <div className="project-tech">
                              {project.tech.map((t, i) => (
                                <span key={i} className="tech-tag">
                                  {t}
                                </span>
                              ))}
                            </div>

                            {/* Footer Actions */}
                            <div className="project-footer">
                              {project.demo && project.demo !== "#" && (
                                <a
                                  href={project.demo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="project-btn project-btn-primary"
                                >
                                  <span>View Project</span>
                                  <ArrowRightIcon />
                                </a>
                              )}
                              {project.github && project.github !== "#" && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="project-btn project-btn-secondary"
                                >
                                  <GithubIcon />
                                  <span>Source</span>
                                </a>
                              )}
                            </div>
                          </div>

                          {/* Hover glow effect */}
                          <div className={`project-glow ${hoveredCard === project.id ? "active" : ""}`} />
                        </article>
                      </TiltCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stats Bar */}
        <motion.div
          className="projects-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="stat-item">
            <span className="stat-number">{portfolioData.length}</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{portfolioData.filter(p => p.featured).length}</span>
            <span className="stat-label">Featured</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{new Set(portfolioData.flatMap(p => p.tech)).size}+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Passion</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
