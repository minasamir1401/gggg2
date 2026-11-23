import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './services.css';
import { FaCode, FaRobot, FaServer } from 'react-icons/fa';
import { HiOutlineCheckCircle, HiArrowNarrowRight } from 'react-icons/hi';

const services = [
  {
    num: '01',
    icon: <FaCode />,
    title: 'Frontend & Web Apps',
    badge: 'FRONTEND & UI',
    color: '#8b5cf6',
    accentClass: 'violet',
    description:
      'Crafting responsive, accessible web applications with Next.js, React, and fluid motion design.',
    features: [
      'Reactive Next.js & Modern React SPA',
      'Smooth 60FPS UI & Micro-Interactions',
      'Mobile-First & Responsive Architecture',
      'Core Web Vitals & Technical SEO Tuned'
    ]
  },
  {
    num: '02',
    icon: <FaServer />,
    title: 'Backend & REST APIs',
    badge: 'APIs & SYSTEMS',
    color: '#06b6d4',
    accentClass: 'cyan',
    description:
      'Designing dependable server architectures and fast APIs using Node.js, Python, and cloud databases.',
    features: [
      'High-Throughput Node.js & Express APIs',
      'Clean Python Backend Engines',
      'Relational (SQL) & Document (Mongo) DBs',
      'Redis Caching & Scalable Auth Systems'
    ]
  },
  {
    num: '03',
    icon: <FaRobot />,
    title: 'Web Scraping & Automation',
    badge: 'DATA AUTOMATION',
    color: '#ec4899',
    accentClass: 'pink',
    description:
      'Building resilient browser automation and data pipelines that extract, structure, and deliver live data.',
    features: [
      'Headless Selenium & Puppeteer Automation',
      'Anti-Detection & Proxy Orchestration',
      'Automated Data Extraction & Cleansing',
      'Scheduled Workers & Alert Systems'
    ]
  },
];

function ServiceCard({ service, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 220, damping: 22 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`service-pod service-pod--${service.accentClass}`}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Watermark Numeral */}
      <span className="service-watermark" aria-hidden="true">
        {service.num}
      </span>

      {/* Top Header */}
      <div className="service-pod-header" style={{ transform: 'translateZ(30px)' }}>
        <div className="service-icon-halo">
          <span className="service-main-icon" style={{ color: service.color }}>
            {service.icon}
          </span>
        </div>
        <span className="service-badge-tag">{service.badge}</span>
      </div>

      {/* Title & Description */}
      <div className="service-pod-body" style={{ transform: 'translateZ(35px)' }}>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-desc">{service.description}</p>
      </div>

      {/* Features Checklist */}
      <div className="service-features-list" style={{ transform: 'translateZ(25px)' }}>
        {service.features.map((feat, fi) => (
          <div key={fi} className="service-feature-item">
            <HiOutlineCheckCircle className="feature-check-icon" style={{ color: service.color }} />
            <span>{feat}</span>
          </div>
        ))}
      </div>

      {/* Action Footnote */}
      <div className="service-pod-footer" style={{ transform: 'translateZ(30px)' }}>
        <a href="#contact" className="service-action-link">
          <span>Discuss a project</span>
          <HiArrowNarrowRight className="link-arrow" />
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container services-container">

        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h5>Services</h5>
          <h2>Engineering Capabilities</h2>
          <p>End-to-end software development from refined frontend products to resilient backend &amp; data automation systems.</p>
        </motion.div>

        {/* 3D Services Pods Grid */}
        <div className="services-pods-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
