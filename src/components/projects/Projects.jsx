import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./projects.css";
import Coverflow3DView from "./Coverflow3DView";
import Showcase3DView from "./Showcase3DView";
import TimelineView from "./TimelineView";
import { GithubIcon, ExternalLinkIcon, StarIcon } from "./projectUtils";
import redGateImg from "../../assets/Screenshot 2026-04-05 103315.jpg";
import codexImg from "../../assets/Screenshot 2026-04-05 104420.jpg";
import fashioniaImg from "../../assets/fashioniaImg.jpg";
import lessenceImg from "../../assets/lessencePurImg.jpg";
import medicineHubImg from "../../assets/medicineHubImg.jpg";
import hallaCosmeticsImg from "../../assets/hallaCosmeticsImg.jpg";
import foodLoverImg from "../../assets/foodLoverImg.jpg";
import animeCloverImg from "../../assets/animeCloverImg.jpg";

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const CoverflowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 12.5-8.58 3.91a2 2 0 0 1-1.66 0L2 12.5" />
    <path d="m22 17.5-8.58 3.91a2 2 0 0 1-1.66 0L2 17.5" />
  </svg>
);

const CylinderIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);

const TimelineIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="18" r="3" />
    <path d="M6 9v3a3 3 0 0 0 3 3h6" />
  </svg>
);

const GridIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const portfolioData = [
  {
    id: 11,
    image: medicineHubImg,
    title: "The VitaHub",
    brief: "A comprehensive supplements and wellness e-commerce platform with an AI-integrated operations dashboard for order management and smart customer assistance.",
    tech: ["Next.js", "AI Integration", "Tailwind", "Dashboard"],
    category: "Full Stack",
    github: "#",
    demo: "https://the-vitahub.com/",
    featured: true,
  },
  {
    id: 10,
    image: hallaCosmeticsImg,
    title: "Halla Cosmetics",
    brief: "A refined cosmetics brand storefront combining editorial storytelling with an integrated React e-commerce shopping flow.",
    tech: ["React.js", "Framer Motion", "CSS3", "E-Commerce"],
    category: "Frontend",
    github: "#",
    demo: "https://special-winner-ctlob87yd-mina15g4y-5673s-projects.vercel.app/",
    featured: true,
  },
  {
    id: 9,
    image: codexImg,
    title: "Codex",
    brief: "An AI-powered programming learning platform combining interactive code tutorials with real-time AI tutoring and guidance.",
    tech: ["Next.js", "AI Integration", "EdTech"],
    category: "Full Stack",
    github: "#",
    demo: "https://codex-minaq.vercel.app/",
    featured: true,
  },
  {
    id: 8,
    image: fashioniaImg,
    title: "FashiOnia",
    brief: "A luxury fashion e-commerce store built with Next.js, featuring curated seasonal collections, category filtering, wishlist & quick-add cart actions, and a lookbook.",
    tech: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
    category: "Frontend",
    github: "#",
    demo: "https://fashionestaa.netlify.app/",
    featured: true,
  },
  {
    id: 7,
    image: redGateImg,
    title: "Red Gate",
    brief: "A full-scale real estate portal featuring a dedicated React management dashboard backed by a high-throughput Node.js API.",
    tech: ["React", "Node.js", "Dashboard", "Real Estate"],
    category: "Full Stack",
    github: "#",
    demo: "https://red-gate.tech/",
    featured: true,
  },
  {
    id: 1,
    image: lessenceImg,
    title: "L'Essence Pur",
    brief: "A luxury fragrance e-commerce boutique with multi-language support (EN/FR/AR), Firebase authentication, interactive scent carousels, wishlist, and order tracking.",
    tech: ["React", "Firebase", "Framer Motion", "E-Commerce"],
    category: "Full Stack",
    github: "#",
    demo: "https://com2-65de5.web.app/",
    featured: false,
  },
  {
    id: 2,
    image: "https://f.top4top.io/p_3715iwmpc1.jpg",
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
    image: foodLoverImg,
    title: "Food-Lover",
    brief: "A responsive restaurant showcase and table reservation web application.",
    tech: ["HTML5", "CSS", "JavaScript"],
    category: "Frontend",
    github: "https://github.com/minasamir1401/Food-Lover-main",
    demo: "https://minasamir1401.github.io/Food-Lover-main/",
    featured: false,
  },
  {
    id: 4,
    image: animeCloverImg,
    title: "cloverfilx",
    brief: "An Arabic anime discovery and streaming PWA built with Next.js, featuring live episode catalogs, weekly broadcast schedules, bilingual search, favorites, and genre filtering.",
    tech: ["Next.js", "React", "Tailwind CSS", "PWA"],
    category: "Full Stack",
    github: "#",
    demo: "https://animeclover.click/",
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

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? "featured" : ""}`}>
      {project.featured && (
        <div className="featured-badge">
          <span className="featured-star"><StarIcon size={10} /></span>
          <span>Featured</span>
        </div>
      )}

      <div className="project-image-area">
        <div className="project-image-wrapper">
          <img
            src={project.image}
            alt={project.title}
            decoding="async"
          />
        </div>

        <div className="project-overlay">
          <div className="project-overlay-content">
            <div className="project-overlay-links">
              {project.github && project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="overlay-link"
                  title="View Source Code"
                >
                  <GithubIcon size={15} />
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
                  <ExternalLinkIcon size={14} />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="project-category-tag">
          {project.category}
        </div>
      </div>

      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-brief">{project.brief}</p>

        <div className="project-tech">
          {project.tech.map((t, i) => (
            <span key={i} className="tech-tag">
              {t}
            </span>
          ))}
        </div>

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
              <GithubIcon size={15} />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const viewModes = [
  { id: "coverflow", label: "Coverflow", icon: <CoverflowIcon /> },
  { id: "showcase3d", label: "Showcase 3D", icon: <CylinderIcon /> },
  { id: "timeline", label: "Timeline", icon: <TimelineIcon /> },
  { id: "grid", label: "Grid", icon: <GridIcon /> },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [viewMode, setViewMode] = useState("coverflow");

  const filteredProjects =
    activeFilter === "All"
      ? portfolioData
      : activeFilter === "Featured"
        ? portfolioData.filter((p) => p.featured)
        : portfolioData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="projects">
      <div className="container projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="projects-label">
            <span className="projects-label-dot" />
            <span>Selected Work</span>
          </div>
          <h2 className="projects-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="projects-subtitle">
            Production web applications, luxury e-commerce storefronts, and custom engineering systems — explore across 4 interactive views.
          </p>

          <div className="view-mode-selector">
            <div className="view-mode-pills" role="tablist" aria-label="Project view mode">
              {viewModes.map((mode) => {
                const isActive = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`view-mode-btn ${isActive ? "active" : ""}`}
                    onClick={() => setViewMode(mode.id)}
                  >
                    <span className="mode-icon">{mode.icon}</span>
                    <span className="mode-label">{mode.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeViewModeIndicator"
                        className="active-mode-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="projects-filter" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat}
              className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
              {cat === "Featured" && (
                <span className="filter-badge">
                  {portfolioData.filter((p) => p.featured).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="projects-view-viewport">
          <AnimatePresence mode="wait">
            {viewMode === "coverflow" && (
              <motion.div
                key={`coverflow-${activeFilter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Coverflow3DView projects={filteredProjects} />
              </motion.div>
            )}

            {viewMode === "showcase3d" && (
              <motion.div
                key={`showcase3d-${activeFilter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Showcase3DView projects={filteredProjects} />
              </motion.div>
            )}

            {viewMode === "timeline" && (
              <motion.div
                key={`timeline-${activeFilter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <TimelineView projects={filteredProjects} />
              </motion.div>
            )}

            {viewMode === "grid" && (
              <motion.div
                key={`grid-${activeFilter}`}
                className="projects-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="projects-stats">
          <div className="stat-item">
            <span className="stat-number">{portfolioData.length}</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{portfolioData.filter((p) => p.featured).length}</span>
            <span className="stat-label">Featured</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{new Set(portfolioData.flatMap((p) => p.tech)).size}+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Production Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
