import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Testimonials.css';

const StarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
  </svg>
);

const testimonialsData = [
  {
    id: 1,
    name: 'Ahmed Mansour',
    role: 'Founder & CEO',
    company: 'Red Gate Real Estate',
    avatar: 'AM',
    rating: 5,
    project: 'Red Gate Portal',
    review: 'Mina built our entire real estate portal and custom React dashboard from scratch. The system handles property listings and lead conversions with lightning speed. Truly world-class craftsmanship.',
    date: 'February 2026',
  },
  {
    id: 2,
    name: 'Dr. Sarah Youssef',
    role: 'Operations Director',
    company: 'The VitaHub',
    avatar: 'SY',
    rating: 5,
    project: 'The VitaHub',
    review: 'The AI-powered dashboard and inventory automation transformed our daily operations. Mina delivered clean code, respected all deadlines, and built an intuitive interface our entire team loves.',
    date: 'January 2026',
  },
  {
    id: 3,
    name: 'Karim El-Sayed',
    role: 'Head of Product',
    company: 'Codex Learning Tech',
    avatar: 'KS',
    rating: 5,
    project: 'Codex AI Platform',
    review: 'Mina integrated AI interactive tutoring and live coding playgrounds into Codex flawlessly. His attention to frontend performance, SEO, and responsiveness set a new benchmark for our team.',
    date: 'December 2025',
  },
  {
    id: 4,
    name: 'Nourhan Adel',
    role: 'Creative Director',
    company: 'Halla Cosmetics',
    avatar: 'NA',
    rating: 5,
    project: 'Halla E-Commerce',
    review: 'Our store conversion jumped significantly after deploying the redesign. The micro-interactions and smooth animations feel luxury-grade without any lag on mobile devices. Highly recommended!',
    date: 'November 2025',
  },
];

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container testimonials-container">
        {/* Header */}
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="testimonials-badge">
            <span className="testimonials-badge-dot" />
            <span>Client Endorsements</span>
          </div>
          <h2 className="testimonials-title">
            Trusted by <span className="gradient-text">Visionaries</span>
          </h2>
          <p className="testimonials-subtitle">
            Direct feedback from startup founders, product managers, and business owners who partnered with me to launch their digital products.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="testimonials-grid">
          {testimonialsData.map((item, idx) => (
            <motion.div
              key={item.id}
              className={`testimonial-card ${activeTestimonial === idx ? 'featured-review' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveTestimonial(idx)}
            >
              {/* Top Row: Stars and Project Tag */}
              <div className="testimonial-card-top">
                <div className="testimonial-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <span key={i} className="star-icon"><StarIcon /></span>
                  ))}
                </div>
                <span className="testimonial-project-chip">{item.project}</span>
              </div>

              {/* Review Text */}
              <p className="testimonial-quote">"{item.review}"</p>

              {/* Author Row */}
              <div className="testimonial-author-row">
                <div className="testimonial-avatar">
                  <span>{item.avatar}</span>
                </div>
                <div className="testimonial-author-info">
                  <h4 className="author-name">{item.name}</h4>
                  <p className="author-role">{item.role} • <span className="company-text">{item.company}</span></p>
                </div>
              </div>

              <div className="testimonial-card-glow" />
            </motion.div>
          ))}
        </div>

        {/* Social Proof Metric Bar */}
        <motion.div
          className="social-proof-bar"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="proof-stat">
            <span className="proof-value">100%</span>
            <span className="proof-label">On-Time Delivery</span>
          </div>
          <div className="proof-divider" />
          <div className="proof-stat">
            <span className="proof-value">5.0 / 5.0</span>
            <span className="proof-label">Client Satisfaction</span>
          </div>
          <div className="proof-divider" />
          <div className="proof-stat">
            <span className="proof-value">10+</span>
            <span className="proof-label">Production Apps Shipped</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
