import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import IMagME from '../../assets/me-about.jpg';
import { FaAward, FaCode, FaRocket, FaShieldAlt } from 'react-icons/fa';
import { HiOutlineLightningBolt, HiOutlineGlobeAlt, HiOutlineTerminal } from 'react-icons/hi';
import { FiCpu, FiLayers } from 'react-icons/fi';

const bentoVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const tileVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

const competencies = [
  'Full Stack Architecture',
  'Web Scraping & Automation',
  'React / Next.js Ecosystem',
  'High-Throughput Node & Python APIs',
  'Dynamic 3D & Micro-Interactions',
  'Database Modeling & Caching'
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-container">

        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h5>// DISCOVER_IDENTITY</h5>
          <h2>Behind The Code</h2>
          <p>Architecting seamless web experiences and high-precision automation systems from the ground up.</p>
        </motion.div>

        {/* Bento Grid Architecture */}
        <motion.div
          className="about-bento-grid"
          variants={bentoVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >

          {/* ── BENTO 1: Bio & Engineering Philosophy (Large Span) ── */}
          <motion.div className="bento-tile bento-bio" variants={tileVariants}>
            <div className="bento-glow-blob" />
            <div className="bento-tile-header">
              <span className="bento-icon-wrapper">
                <HiOutlineTerminal />
              </span>
              <span className="bento-label">Philosophy &amp; Drive</span>
            </div>

            <h3 className="bento-title">Bridging Elegant Interfaces with Mission-Critical Power</h3>

            <p className="bento-text">
              I am a Full Stack Developer and Data Extraction Specialist driven by the obsession to build
              clean, high-velocity digital products. From reactive frontends that dazzle users to robust backend
              microservices and headless scrapers handling millions of requests, I turn complexity into elegant,
              scalable solutions.
            </p>

            <div className="bento-terminal-quote">
              <span className="quote-prompt">$</span>
              <code>"Transforming ambitious visions into resilient, production-ready reality."</code>
            </div>

            <div className="bento-tags-row">
              {competencies.map((c, i) => (
                <span key={i} className="bento-skill-pill">
                  <span className="pill-dot" /> {c}
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── BENTO 2: Holographic Image Tile ── */}
          <motion.div className="bento-tile bento-photo" variants={tileVariants}>
            <div className="photo-card-frame">
              <img src={IMagME} alt="Mina Samir" className="about-avatar-img" loading="lazy" />
              <div className="photo-scanline" />
              
              {/* Corner tech lines */}
              <div className="frame-tech-line frame-tech-top" />
              <div className="frame-tech-line frame-tech-bottom" />

              {/* Floating Location Badge */}
              <div className="photo-status-badge">
                <HiOutlineGlobeAlt className="badge-globe-icon" />
                <span>Egypt • Remote Globally</span>
              </div>
            </div>
          </motion.div>

          {/* ── BENTO 3: Key Performance Metrics ── */}
          <motion.div className="bento-tile bento-metrics" variants={tileVariants}>
            <div className="bento-tile-header">
              <span className="bento-icon-wrapper secondary">
                <FiCpu />
              </span>
              <span className="bento-label">Performance Metrics</span>
            </div>

            <div className="metrics-grid">
              <div className="metric-box">
                <div className="metric-header">
                  <FaRocket className="metric-icon violet" />
                  <span className="metric-val">12+</span>
                </div>
                <h4 className="metric-title">Shipped Projects</h4>
                <p className="metric-desc">Web apps, interactive stores &amp; custom SaaS platforms.</p>
              </div>

              <div className="metric-box">
                <div className="metric-header">
                  <HiOutlineLightningBolt className="metric-icon cyan" />
                  <span className="metric-val">3+</span>
                </div>
                <h4 className="metric-title">Years Experience</h4>
                <p className="metric-desc">Deep immersion across JavaScript, Python, and cloud tools.</p>
              </div>

              <div className="metric-box">
                <div className="metric-header">
                  <FaShieldAlt className="metric-icon emerald" />
                  <span className="metric-val">99.9%</span>
                </div>
                <h4 className="metric-title">Reliability Standard</h4>
                <p className="metric-desc">Bulletproof error handling and zero-downtime scrapers.</p>
              </div>
            </div>
          </motion.div>

          {/* ── BENTO 4: Direct Interactive CTA ── */}
          <motion.div className="bento-tile bento-cta" variants={tileVariants}>
            <div className="cta-content">
              <div className="cta-icon-ring">
                <FaCode />
              </div>
              <h4 className="cta-headline">Ready to build something extraordinary?</h4>
              <p className="cta-sub">Let's discuss your project roadmap or automated workflow needs.</p>
              <a href="#contact" className="btn btn-primary cta-action-btn">
                <span>Start Collaboration</span>
                <HiOutlineLightningBolt />
              </a>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
