import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Skills.css';
import {
  FaReact, FaJs, FaPython, FaNodeJs, FaDatabase, FaGitAlt, FaDocker, FaAws
} from 'react-icons/fa';
import {
  SiTailwindcss, SiNextdotjs, SiSelenium, SiMongodb, SiTypescript, SiExpress, SiRedis, SiPostgresql
} from 'react-icons/si';
import { FiCpu, FiTerminal, FiDatabase, FiCloud } from 'react-icons/fi';

const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    tag: 'SYSTEM_01 // UI_CORE',
    icon: <FiCpu />,
    color: '#8b5cf6',
    accentColor: 'rgba(139, 92, 246, 0.4)',
    skills: [
      { icon: <FaReact />, name: 'React.js', level: 95, focus: 'SPA & State Architecture' },
      { icon: <SiNextdotjs />, name: 'Next.js', level: 92, focus: 'SSR & App Router' },
      { icon: <SiTypescript />, name: 'TypeScript', level: 88, focus: 'Type-Safe Codebases' },
      { icon: <FaJs />, name: 'Modern JavaScript', level: 96, focus: 'ESNext & Web APIs' },
      { icon: <SiTailwindcss />, name: 'Tailwind & Modern CSS', level: 94, focus: 'Responsive & Micro-UI' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    tag: 'SYSTEM_02 // SERVER_LAYER',
    icon: <FiTerminal />,
    color: '#06b6d4',
    accentColor: 'rgba(6, 182, 212, 0.4)',
    skills: [
      { icon: <FaNodeJs />, name: 'Node.js', level: 93, focus: 'Asynchronous Services' },
      { icon: <SiExpress />, name: 'Express.js', level: 90, focus: 'RESTful Microservices' },
      { icon: <FaPython />, name: 'Python Systems', level: 89, focus: 'Automation & Logic' },
      { icon: <SiSelenium />, name: 'Selenium & Puppeteer', level: 95, focus: 'Headless Scrapers & Bots' },
    ],
  },
  {
    id: 'database',
    title: 'Data & Storage',
    tag: 'SYSTEM_03 // PERSISTENCE',
    icon: <FiDatabase />,
    color: '#10b981',
    accentColor: 'rgba(16, 185, 129, 0.4)',
    skills: [
      { icon: <SiMongodb />, name: 'MongoDB', level: 90, focus: 'Document Stores & Aggregation' },
      { icon: <SiPostgresql />, name: 'PostgreSQL', level: 86, focus: 'Relational Schemas & SQL' },
      { icon: <SiRedis />, name: 'Redis', level: 82, focus: 'In-Memory Cache & Queues' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tooling',
    tag: 'SYSTEM_04 // INFRA_OPS',
    icon: <FiCloud />,
    color: '#f59e0b',
    accentColor: 'rgba(245, 158, 11, 0.4)',
    skills: [
      { icon: <FaGitAlt />, name: 'Git & Versioning', level: 94, focus: 'Workflow & Collaboration' },
      { icon: <FaDocker />, name: 'Docker', level: 80, focus: 'Containerized Environments' },
      { icon: <FaAws />, name: 'AWS & Cloud Services', level: 78, focus: 'S3, Deployments, Serverless' },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container skills-container">

        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h5>// TECHNICAL_ARSENAL</h5>
          <h2>Engineered Capabilities</h2>
          <p>Battle-tested technologies and specialized toolsets honed to build high-scale, ultra-fast solutions.</p>
        </motion.div>

        {/* Skills Modules Grid */}
        <motion.div
          className="skills-modules-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              className="skill-module-panel"
              variants={cardVariants}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            >
              {/* Panel Top Terminal Header */}
              <div className="panel-top-bar">
                <div className="panel-tag-group">
                  <span className="panel-icon" style={{ color: category.color }}>
                    {category.icon}
                  </span>
                  <div>
                    <h3 className="panel-title">{category.title}</h3>
                    <span className="panel-code">{category.tag}</span>
                  </div>
                </div>
                <div className="panel-status-indicator">
                  <span className="status-light" style={{ backgroundColor: category.color, boxShadow: `0 0 10px ${category.color}` }} />
                  <span className="status-label">ACTIVE</span>
                </div>
              </div>

              {/* Skills List */}
              <div className="module-skills-list">
                {category.skills.map((skill, si) => (
                  <div key={skill.name} className="module-skill-row">
                    <div className="skill-meta-row">
                      <div className="skill-name-group">
                        <span className="skill-brand-icon" style={{ color: category.color }}>
                          {skill.icon}
                        </span>
                        <div>
                          <span className="skill-title">{skill.name}</span>
                          <span className="skill-focus-tag">{skill.focus}</span>
                        </div>
                      </div>
                      <span className="skill-pct-badge" style={{ color: category.color }}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar with glowing head */}
                    <div className="skill-track">
                      <motion.div
                        className="skill-fill"
                        style={{
                          background: `linear-gradient(90deg, ${category.color}66, ${category.color})`,
                          boxShadow: `0 0 12px ${category.color}88`
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.2 + si * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Subtle panel bottom accent */}
              <div
                className="panel-bottom-glow"
                style={{ background: `radial-gradient(ellipse at bottom, ${category.color}22 0%, transparent 70%)` }}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
