import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// SVG Icons
const PlayIcon = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const GithubIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
  </svg>
);

export default function PlanetaryView({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [currentAngle, setCurrentAngle] = useState(0);
  const [hoveredPlanet, setHoveredPlanet] = useState(null);
  const animFrameRef = useRef(null);
  const lastTimeRef = useRef(performance.now());

  // Distribute projects across 3 orbital tiers
  const orbitalTiers = useMemo(() => {
    if (!projects || projects.length === 0) return [];
    
    // Divide into 3 orbital rings: Inner (tier 1), Mid (tier 2), Outer (tier 3)
    const tiers = [[], [], []];
    projects.forEach((proj, idx) => {
      const tierIndex = idx % 3;
      tiers[tierIndex].push(proj);
    });
    return tiers;
  }, [projects]);

  // Orbit radiuses (responsive on wide screens)
  const ringRadii = [155, 255, 355];
  const ringSpeeds = [1.2, 0.8, 0.5]; // Different speeds create Keplerian orbital dynamics

  // Continuous smooth orbital rotation loop
  useEffect(() => {
    const updateOrbit = (time) => {
      const delta = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      // Pause rotation if paused or if user is hovering over a planet to inspect it
      if (isPlaying && !hoveredPlanet && !selectedProject) {
        setCurrentAngle((prev) => (prev + delta * 12 * speed) % 360);
      }

      animFrameRef.current = requestAnimationFrame(updateOrbit);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(updateOrbit);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, speed, hoveredPlanet, selectedProject]);

  // Close HUD modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="planetary-wrapper">
      {/* Background Starfield Canvas Particles */}
      <div className="planetary-stars" aria-hidden="true" />

      {/* Orbit Control Bar */}
      <div className="planetary-controls">
        <div className="controls-group">
          <button
            className={`orbit-ctrl-btn ${isPlaying ? "active" : ""}`}
            onClick={() => setIsPlaying(!isPlaying)}
            title={isPlaying ? "Pause Orbit Rotation" : "Resume Orbit Rotation"}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
            <span>{isPlaying ? "Pause Orbit" : "Play Orbit"}</span>
          </button>

          <div className="speed-selector">
            <span className="ctrl-label">Speed:</span>
            {[0.5, 1, 2].map((s) => (
              <button
                key={s}
                className={`speed-btn ${speed === s ? "active" : ""}`}
                onClick={() => setSpeed(s)}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        <div className="orbit-hint">
          <span className="hint-pulse" />
          <span>Click any planet to inspect hologram</span>
        </div>
      </div>

      {/* Solar System Orbit Arena */}
      <div className="planetary-arena">
        {/* Central Glowing Core (Tech Nexus) */}
        <div className="central-core">
          <div className="core-corona-3" />
          <div className="core-corona-2" />
          <div className="core-corona-1" />
          <div className="core-sun">
            <div className="core-inner-glow" />
            <span className="core-title">MINA</span>
            <span className="core-subtitle">NEXUS</span>
          </div>
        </div>

        {/* Orbit Rings and Revolving Planets */}
        {orbitalTiers.map((tierProjects, tierIdx) => {
          const radius = ringRadii[tierIdx];
          const tierSpeedMultiplier = ringSpeeds[tierIdx];
          const count = tierProjects.length;
          // Calculate orbital rotation for this ring
          const ringAngle = (currentAngle * tierSpeedMultiplier) % 360;

          return (
            <div
              key={tierIdx}
              className={`orbit-ring orbit-ring-${tierIdx + 1}`}
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
              }}
            >
              {/* Subtle orbital dashed SVG track */}
              <svg className="orbit-svg-track" viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
                <circle
                  cx={radius}
                  cy={radius}
                  r={radius - 1}
                  className="orbit-circle-line"
                />
              </svg>

              {/* Planets on this ring */}
              {tierProjects.map((project, pIdx) => {
                // Fixed offset angle for each planet on this ring
                const baseAngle = (pIdx * 360) / count;
                // Current absolute angle in radians
                const totalAngleDeg = (baseAngle + ringAngle) % 360;
                const totalAngleRad = (totalAngleDeg * Math.PI) / 180;

                // X & Y relative to center of ring
                const x = radius + radius * Math.cos(totalAngleRad);
                const y = radius + radius * Math.sin(totalAngleRad);

                const isHovered = hoveredPlanet === project.id;
                const isSelected = selectedProject?.id === project.id;

                return (
                  <div
                    key={project.id}
                    className={`planet-node-wrapper ${isSelected ? "selected" : ""}`}
                    style={{
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                    }}
                    onMouseEnter={() => setHoveredPlanet(project.id)}
                    onMouseLeave={() => setHoveredPlanet(null)}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div
                      className={`planet-node planet-tier-${tierIdx + 1} ${
                        project.featured ? "planet-featured" : ""
                      }`}
                    >
                      {/* Orbital Atmospheric Glow */}
                      <div className="planet-atmosphere" />

                      {/* Planet Surface / Image */}
                      <div className="planet-surface">
                        <img src={project.image} alt={project.title} loading="lazy" />
                      </div>

                      {/* Glowing Signal Beacon */}
                      <span className="planet-beacon" />

                      {/* Floating Planet Label */}
                      <div className={`planet-label ${isHovered ? "visible" : ""}`}>
                        <div className="planet-badge">{project.category}</div>
                        <div className="planet-title">{project.title}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Quick Planet Navigation Tray */}
      <div className="planetary-tray">
        <div className="tray-scroll">
          {projects.map((p) => (
            <button
              key={p.id}
              className={`tray-pill ${selectedProject?.id === p.id ? "active" : ""}`}
              onClick={() => setSelectedProject(p)}
              onMouseEnter={() => setHoveredPlanet(p.id)}
              onMouseLeave={() => setHoveredPlanet(null)}
            >
              <span className="tray-dot" />
              <span className="tray-name">{p.title}</span>
              {p.featured && <span className="tray-star">★</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Holographic Project Inspection HUD Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="hud-modal-overlay" onClick={() => setSelectedProject(null)}>
            <motion.div
              className="hud-modal"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Hologram Scanner Line */}
              <div className="hud-scanline" />

              {/* Header */}
              <div className="hud-header">
                <div className="hud-badge-container">
                  <span className="hud-tag">{selectedProject.category}</span>
                  {selectedProject.featured && (
                    <span className="hud-featured-badge">★ Featured Project</span>
                  )}
                </div>
                <button
                  className="hud-close-btn"
                  onClick={() => setSelectedProject(null)}
                  title="Close Hologram"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Content Grid */}
              <div className="hud-grid">
                <div className="hud-image-wrapper">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="hud-image"
                  />
                  <div className="hud-image-border-corners" />
                </div>

                <div className="hud-details">
                  <h3 className="hud-title">{selectedProject.title}</h3>
                  <p className="hud-brief">{selectedProject.brief}</p>

                  <div className="hud-tech-section">
                    <span className="hud-tech-title">Technologies Used:</span>
                    <div className="hud-tech-tags">
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="hud-tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hud-actions">
                    {selectedProject.demo && selectedProject.demo !== "#" && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="hud-btn hud-btn-primary"
                      >
                        <ExternalLinkIcon />
                        <span>Live Preview</span>
                      </a>
                    )}
                    {selectedProject.github && selectedProject.github !== "#" && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="hud-btn hud-btn-secondary"
                      >
                        <GithubIcon />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
