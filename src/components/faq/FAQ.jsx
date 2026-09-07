import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FAQ.css';

const faqs = [
  {
    id: 'faq-1',
    category: 'Stack & Capabilities',
    question: 'What technologies and frameworks do you specialize in?',
    answer:
      'I specialize in modern Full-Stack & Frontend engineering: React 19, Next.js 15, TypeScript, Vanilla CSS/Tailwind, Framer Motion, Node.js, Express, PostgreSQL, MongoDB, and REST/GraphQL architecture. I also build tailored AI features using OpenAI, Claude, and Gemini APIs.',
  },
  {
    id: 'faq-2',
    category: 'Project Timelines',
    question: 'What is your typical project turnaround time?',
    answer:
      'Timelines depend on project complexity: high-converting landing pages or redesigns typically take 3 to 7 business days. Full-stack MVPs, e-commerce stores, or SaaS dashboards usually span 2 to 4 weeks with weekly milestones and live staging previews.',
  },
  {
    id: 'faq-3',
    category: 'Design & Code',
    question: 'Do you handle both UI/UX design and full-stack development?',
    answer:
      'Yes, I offer end-to-end execution. You do not need to hire separate designers and engineers. I craft custom cyber-glass UI/UX designs, component systems, smooth micro-animations, and connect them directly to robust backend services and databases.',
  },
  {
    id: 'faq-4',
    category: 'Speed & SEO',
    question: 'How do you guarantee high performance and SEO rankings?',
    answer:
      'Every project is engineered for 95+ Google Lighthouse scores, sub-second First Contentful Paint (FCP), zero layout shifts (CLS), semantic HTML5 hierarchy, OpenGraph metadata, structured JSON-LD data, and responsive layout across all mobile and desktop screens.',
  },
  {
    id: 'faq-5',
    category: 'AI Integration',
    question: 'Can you integrate AI workflows and chatbots into our platform?',
    answer:
      'Yes. I integrate production-ready AI agents, conversational assistants, automated scrapers, intelligent semantic search, and prompt-engineered workflows seamlessly into existing or greenfield web applications.',
  },
  {
    id: 'faq-6',
    category: 'Collaboration',
    question: 'How do we kick off a project together?',
    answer:
      'Simply send a message via the Contact section below, email, or WhatsApp. We will hold a concise discovery session to define scope, tech stack, and deliverable milestones, followed by an immediate roadmap and start date.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container faq-container">
        {/* Section Header */}
        <motion.div
          className="faq-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="faq-badge">
            <span className="faq-badge-dot"></span>
            <span>CLARITY & ENGAGEMENT</span>
          </div>
          <h2 className="faq-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="faq-subtitle">
            Everything you need to know about project delivery, technical standards, AI workflows, and collaboration.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="faq-accordion">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.id}
                className={`faq-card ${isOpen ? 'open' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <div className="faq-q-left">
                    <span className="faq-q-category">{faq.category}</span>
                    <h3 className="faq-q-text">{faq.question}</h3>
                  </div>

                  <div className="faq-toggle-icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`faq-chevron ${isOpen ? 'rotate' : ''}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="faq-answer-content">
                        <div className="faq-answer-line"></div>
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          className="faq-cta-banner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="faq-cta-content">
            <h4 className="faq-cta-title">Have a specific requirement or architecture in mind?</h4>
            <p className="faq-cta-desc">Let's discuss how we can engineer the optimal solution for your business.</p>
          </div>
          <a href="#contact" className="faq-cta-btn">
            <span>Start a Conversation</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
