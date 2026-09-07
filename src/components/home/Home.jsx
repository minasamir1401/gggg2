import React, { useRef } from 'react';
import './Home.css';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import me from '../../assets/me.png';
import CV from '../../assets/Mina_Samir_CV.pdf';
import HomeSocials from './HomeSocials';
import SEO from '../seo/SEO';
import { FaReact, FaPython, FaNodeJs, FaJs } from 'react-icons/fa';
import { SiSelenium, SiNextdotjs } from 'react-icons/si';
import { HiOutlineDownload, HiOutlineSparkles, HiArrowNarrowRight } from 'react-icons/hi';

const techStack = [
  { icon: <FaReact />,   label: 'React',      color: '#8b5cf6' },
  { icon: <SiNextdotjs />, label: 'Next.js',  color: '#38bdf8' },
  { icon: <FaNodeJs />,  label: 'Node.js',    color: '#06b6d4' },
  { icon: <FaPython />,  label: 'Python',     color: '#ec4899' },
  { icon: <FaJs />,      label: 'JavaScript', color: '#f59e0b' },
  { icon: <SiSelenium />,label: 'Selenium',   color: '#10b981' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Home() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 220, damping: 22 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <>
      <SEO
        title="Mina Samir | Full Stack Architect & Web Scraping Specialist"
        description="Full Stack Developer and Web Scraping specialist crafting high-performance digital products and scalable data engines."
      />

      <section className="home-section" id="home">
        <div className="container home-container">
          <div className="home-grid">

            {/* ── LEFT COLUMN: Text & Actions ── */}
            <motion.div
              className="home-content"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Status Pill Badge */}
              <motion.div variants={itemVariants}>
                <div className="home-status-badge">
                  <span className="status-beacon">
                    <span className="beacon-ping" />
                    <span className="beacon-dot" />
                  </span>
                  <span className="status-text">Available for High-Impact Projects</span>
                  <HiOutlineSparkles className="status-sparkle" />
                </div>
              </motion.div>

              {/* Main Headline */}
              <motion.div className="home-heading-group" variants={itemVariants}>
                <span className="home-greeting">Greetings, I am</span>
                <h1 className="home-name">
                  Mina <span className="home-name-gradient">Samir</span>
                </h1>
                <div className="home-role-tag">
                  <span className="role-prefix">&gt;</span> Full Stack Engineer &amp; Automation Architect
                  <span className="role-cursor">_</span>
                </div>
              </motion.div>

              {/* Bio Description */}
              <motion.p className="home-desc" variants={itemVariants}>
                I engineer resilient digital architectures and mission-critical web applications.
                Specializing in ultra-fast React interfaces, high-throughput microservices, and
                advanced automated scraping pipelines that convert data into commercial advantage.
              </motion.p>

              {/* Action Buttons */}
              <motion.div className="home-actions" variants={itemVariants}>
                <a
                  className="btn btn-primary home-btn-download"
                  href={CV}
                  download="Mina Samir CV.pdf"
                  id="download-cv-btn"
                >
                  <HiOutlineDownload className="btn-icon" />
                  <span>Download Resume</span>
                </a>
                <a
                  className="btn-secondary home-btn-talk"
                  href="#contact"
                  id="lets-talk-btn"
                >
                  <span>Initiate Contact</span>
                  <HiArrowNarrowRight className="btn-icon" />
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div className="home-socials-wrapper" variants={itemVariants}>
                <span className="socials-label">Connect:</span>
                <HomeSocials />
              </motion.div>

              {/* Tech Stack Pills */}
              <motion.div className="home-tech-arsenal" variants={itemVariants}>
                <span className="tech-arsenal-label">Core Tech:</span>
                <div className="tech-arsenal-pills">
                  {techStack.map((tech, i) => (
                    <motion.div
                      key={tech.label}
                      className="tech-arsenal-pill"
                      whileHover={{ scale: 1.08, y: -3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    >
                      <span className="tech-pill-icon" style={{ color: tech.color }}>
                        {tech.icon}
                      </span>
                      <span className="tech-pill-label">{tech.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* ── RIGHT COLUMN: Holographic 3D Card Visual ── */}
            <motion.div
              className="home-visual"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div
                className="card-3d-scene"
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* Backlight Halo */}
                <div className="card-backlight-glow" />

                {/* 3D Tilt Wrapper */}
                <motion.div
                  className="hologram-card"
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Cyber Corner Decors */}
                  <div className="cyber-bracket cyber-bracket-tl" />
                  <div className="cyber-bracket cyber-bracket-tr" />
                  <div className="cyber-bracket cyber-bracket-bl" />
                  <div className="cyber-bracket cyber-bracket-br" />

                  {/* Top Holographic Header Bar */}
                  <div className="hologram-top-bar">
                    <span className="holo-dot red" />
                    <span className="holo-dot yellow" />
                    <span className="holo-dot green" />
                    <span className="holo-status">DEVELOPER_ID: // MINA_SAMIR</span>
                  </div>

                  {/* Photo Frame with Specular Glare */}
                  <div className="hologram-image-container">
                    <img
                      src={me}
                      alt="Mina Samir"
                      className="hologram-avatar"
                      loading="eager"
                    />
                    <div className="hologram-glare" />
                  </div>

                  {/* Floating Metric Pods */}
                  <div className="hologram-stats-dock">
                    <div className="stat-pod">
                      <span className="stat-pod-val">12+</span>
                      <span className="stat-pod-lbl">Projects</span>
                    </div>
                    <div className="stat-pod-separator" />
                    <div className="stat-pod">
                      <span className="stat-pod-val">3+</span>
                      <span className="stat-pod-lbl">Years</span>
                    </div>
                    <div className="stat-pod-separator" />
                    <div className="stat-pod">
                      <span className="stat-pod-val">100%</span>
                      <span className="stat-pod-lbl">Success</span>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Tech Badges */}
                <motion.div
                  className="floating-tech-badge badge-react"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FaReact style={{ color: '#8b5cf6' }} />
                  <span>React 18</span>
                </motion.div>

                <motion.div
                  className="floating-tech-badge badge-node"
                  animate={{ y: [0, 14, 0] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                >
                  <FaNodeJs style={{ color: '#06b6d4' }} />
                  <span>Node.js</span>
                </motion.div>

                <motion.div
                  className="floating-tech-badge badge-python"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                >
                  <FaPython style={{ color: '#ec4899' }} />
                  <span>Python Data</span>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
