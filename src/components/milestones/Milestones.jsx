import React from 'react';
import { motion } from 'framer-motion';
import './Milestones.css';
import { HiOutlineLightningBolt, HiOutlineBriefcase, HiOutlineBadgeCheck } from 'react-icons/hi';
import { FiGitCommit } from 'react-icons/fi';

const milestones = [
  {
    year: '2021',
    role: 'Frontend & UI Engineer',
    company: 'Pixel Perfect Corp',
    tag: 'FOUNDATION // COMPONENT_ARCHITECTURE',
    color: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.5)',
    description: 'Mastered component-driven architecture in React and Vue. Crafted pixel-accurate responsive interfaces with fluid micro-interactions and rigorous cross-browser consistency.',
    highlights: ['Micro-Animations', 'SPA Optimization', 'Component Systems']
  },
  {
    year: '2023',
    role: 'Full Stack & Automation Specialist',
    company: 'CloudScale Systems',
    tag: 'EXPANSION // PIPELINE_AUTOMATION',
    color: '#00f2fe',
    glowColor: 'rgba(0, 242, 254, 0.5)',
    description: 'Engineered robust data mining pipelines using Python, Selenium, and Node.js. Architected scalable REST microservices and managed Dockerized CI/CD deployments.',
    highlights: ['Headless Scraping', 'REST Microservices', 'CI/CD Docker']
  },
  {
    year: '2024+',
    role: 'Senior Product Developer & Consultant',
    company: 'Independent & Strategic Projects',
    tag: 'PRODUCTION // FULL_SCALE_SOLUTIONS',
    color: '#ff007f',
    glowColor: 'rgba(255, 0, 127, 0.5)',
    description: 'Partnering with startups and ambitious companies to design and ship high-velocity MVPs, bespoke AI dashboard portals, and enterprise-grade data automation solutions.',
    highlights: ['Next.js App Router', 'High-Yield Scraping', 'AI Dashboards']
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Milestones() {
  return (
    <section className="milestones-section" id="milestones">
      <div className="container milestones-container">

        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h5>// CHRONOLOGICAL_LOG</h5>
          <h2>Milestones &amp; Evolution</h2>
          <p>A continuous progression of technical mastery, scalable architectures, and impactful software delivery.</p>
        </motion.div>

        {/* Laser Circuit Timeline */}
        <div className="laser-timeline-wrapper">
          {/* Central Glowing Laser Beam Circuit */}
          <div className="timeline-laser-rail" aria-hidden="true">
            <div className="laser-rail-beam" />
          </div>

          <motion.div
            className="timeline-nodes-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className={`timeline-card-node ${i % 2 === 1 ? 'node-offset' : ''}`}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                {/* Laser Connector Bead */}
                <div
                  className="timeline-laser-beacon"
                  style={{
                    backgroundColor: m.color,
                    boxShadow: `0 0 15px ${m.color}, 0 0 30px ${m.color}`
                  }}
                >
                  <FiGitCommit className="beacon-icon" />
                </div>

                {/* Laser Card */}
                <div
                  className="milestone-laser-card"
                  style={{
                    borderColor: `rgba(${m.color === '#8b5cf6' ? '139, 92, 246' : m.color === '#00f2fe' ? '0, 242, 254' : '255, 0, 127'}, 0.25)`
                  }}
                >
                  {/* Top Bar */}
                  <div className="milestone-card-top">
                    <span
                      className="milestone-year-pill"
                      style={{
                        color: m.color,
                        background: `rgba(${m.color === '#8b5cf6' ? '139, 92, 246' : m.color === '#00f2fe' ? '0, 242, 254' : '255, 0, 127'}, 0.12)`,
                        borderColor: `rgba(${m.color === '#8b5cf6' ? '139, 92, 246' : m.color === '#00f2fe' ? '0, 242, 254' : '255, 0, 127'}, 0.35)`
                      }}
                    >
                      <HiOutlineLightningBolt />
                      <span>{m.year}</span>
                    </span>

                    <span className="milestone-tag-code">{m.tag}</span>
                  </div>

                  {/* Role & Company */}
                  <h3 className="milestone-role-title">{m.role}</h3>
                  <div className="milestone-company-row">
                    <HiOutlineBriefcase className="company-icon" style={{ color: m.color }} />
                    <span className="milestone-company-name">{m.company}</span>
                  </div>

                  {/* Description */}
                  <p className="milestone-body-desc">{m.description}</p>

                  {/* Highlights */}
                  <div className="milestone-highlights-row">
                    {m.highlights.map((h, hi) => (
                      <span key={hi} className="milestone-hl-chip">
                        <HiOutlineBadgeCheck style={{ color: m.color }} />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>

                  {/* Edge Laser Glow */}
                  <div
                    className="card-edge-glow"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${m.glowColor}, transparent)`
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
