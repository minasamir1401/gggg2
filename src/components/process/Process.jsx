import React from 'react';
import { motion } from 'framer-motion';
import './Process.css';

const steps = [
  {
    step: '01',
    phase: 'Architecture & Discovery',
    tagline: 'Blueprinting the Foundation',
    desc: 'Deep analysis of requirements, system architecture modeling, database schema design, and selecting the optimal technology stack.',
    deliverables: ['System Architecture', 'DB Schema & API Specs', 'Tech Feasibility & Scope'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    glowColor: 'rgba(168, 85, 247, 0.4)',
  },
  {
    step: '02',
    phase: 'High-Fidelity UI/UX',
    tagline: 'Crafting the Visual Experience',
    desc: 'Translating concepts into responsive, cyber-glass aesthetic user interfaces with micro-animations, theme tokens, and accessible controls.',
    deliverables: ['Responsive Component System', 'Interactive Prototypes', 'Design System Tokens'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    glowColor: 'rgba(34, 211, 238, 0.4)',
  },
  {
    step: '03',
    phase: 'Full-Stack & AI Engineering',
    tagline: 'Clean Code & Smart Integration',
    desc: 'Building lightning-fast Next.js/React frontends backed by scalable Node.js/Python microservices, relational/NoSQL databases, and smart AI models.',
    deliverables: ['Production Web Application', 'REST & GraphQL APIs', 'AI Integrations & Scrapers'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    glowColor: 'rgba(129, 140, 248, 0.4)',
  },
  {
    step: '04',
    phase: 'Testing, Cloud Launch & CI/CD',
    tagline: 'Zero-Downtime Delivery',
    desc: 'Lighthouse 95+ performance optimization, cross-device QA, automated CI/CD deployment pipelines, and post-launch maintenance.',
    deliverables: ['Lighthouse 95+ Score', 'Automated CI/CD Pipeline', 'Full Handover & Docs'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
    glowColor: 'rgba(168, 85, 247, 0.4)',
  },
];

export default function Process() {
  return (
    <section className="process-section" id="process">
      <div className="container process-container">
        {/* Header */}
        <motion.div
          className="process-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="process-badge">
            <span className="process-badge-dot" />
            <span>Engineering Process</span>
          </div>
          <h2 className="process-title">
            From Concept to <span className="gradient-text">Production</span>
          </h2>
          <p className="process-subtitle">
            A structured, battle-tested 4-stage engineering lifecycle designed for speed, stability, and pixel-perfect execution.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="process-grid">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              className="process-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="process-card-top">
                <div className="process-step-indicator" style={{ '--glow': item.glowColor }}>
                  <span className="step-num">{item.step}</span>
                </div>
                <div className="process-icon-box">
                  {item.icon}
                </div>
              </div>

              <div className="process-card-body">
                <span className="process-tagline">{item.tagline}</span>
                <h3 className="process-phase">{item.phase}</h3>
                <p className="process-desc">{item.desc}</p>

                <div className="process-deliverables-list">
                  <span className="deliverables-title">Key Deliverables:</span>
                  <ul>
                    {item.deliverables.map((del, dIdx) => (
                      <li key={dIdx}>
                        <span className="bullet-check">✓</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="process-card-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
