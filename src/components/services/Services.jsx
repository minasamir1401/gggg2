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
    badge: 'INTERACTIVE_UI',
    color: '#8b5cf6',
    accentClass: 'violet',
    description:
      'Crafting high-velocity, immersive web experiences with Next.js, React, and buttery-smooth micro-animations.',
    features: [
      'Reactive Next.js & Modern React SPA',
      'Ultra-Smooth 60FPS Framer Motion UI',
      'Mobile-First & Pixel-Perfect Design',
      'Core Web Vitals & Technical SEO Tuned'
    ]
  },
  {
    num: '02',
    icon: <FaServer />,
    title: 'Backend & REST APIs',
    badge: 'DISTRIBUTED_CORE',
    color: '#06b6d4',
    accentClass: 'cyan',
    description:
      'Designing robust, distributed server architectures and lightning-fast APIs using Node.js, Python, and cloud services.',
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
    badge: 'AUTONOMOUS_DATA',
    color: '#ec4899',
    accentClass: 'pink',
    description:
      'Building sophisticated headless scraping bots and automated pipelines that extract, transform, and deliver clean data.',
    features: [
      'Headless Selenium & Puppeteer Automation',
      'Anti-Detection & Proxy Orchestration',
      'Automated Data Extraction & Cleansing',
      'Scheduled Bot Workers & Alert Systems'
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
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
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
          <span>Inquire regarding this capability</span>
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h5>// SPECIALIZED_SERVICES</h5>
          <h2>Engineering Solutions</h2>
          <p>Comprehensive technical services from end-to-end software delivery to targeted automation engines.</p>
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
