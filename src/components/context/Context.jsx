import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import "./Context.css";
import emailjs from "emailjs-com";
import { MdOutlineEmail, MdOutlineContentCopy } from "react-icons/md";
import { BsWhatsapp } from "react-icons/bs";
import { HiOutlineLightningBolt, HiOutlineSparkles, HiCheck } from "react-icons/hi";
import { FiSend, FiClock, FiMapPin } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function Context() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("mina15g4y@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  function sendEmail(e) {
    e.preventDefault();
    setSending(true);
    emailjs.sendForm(
      "service_05pweqy",
      "template_gem774c",
      e.target,
      "7f7e9D_arxsTXJajP"
    ).then(() => {
      setSentSuccess(true);
      e.target.reset();
      setTimeout(() => setSentSuccess(false), 5000);
    }, () => {
      alert("Transmission failed. Please try again or reach out directly via WhatsApp.");
    }).finally(() => setSending(false));
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-container">

        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h5>Get In Touch</h5>
          <h2>Start a Conversation</h2>
          <p>Ready to launch a high-performance web platform or scale your automation systems? Let's discuss your goals.</p>
        </motion.div>

        <div className="contact-terminal-grid">

          {/* ── LEFT: Communication Info ── */}
          <motion.div
            className="contact-info-panel"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
          >
            <div className="panel-cyber-tag">
              <span className="terminal-dot" />
              <span>DIRECT CONTACT • AVAILABLE</span>
            </div>

            <h3 className="contact-headline">
              Let's Build Something <span className="highlight-text">Exceptional</span>.
            </h3>

            <p className="contact-subtext">
              Whether you need a bespoke web architecture, custom web scraping bots, or
              performance engineering, I respond promptly and deliver solutions with speed.
            </p>

            {/* Quick-Connect Cards */}
            <div className="quick-connect-list">
              {/* Email Option */}
              <div className="quick-connect-card">
                <div className="card-icon-halo violet">
                  <MdOutlineEmail />
                </div>
                <div className="card-info">
                  <span className="card-label">Official Email</span>
                  <a href="mailto:mina15g4y@gmail.com" className="card-val">
                    mina15g4y@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy email"
                  aria-label="Copy email"
                >
                  {copiedEmail ? <HiCheck className="copied-icon" /> : <MdOutlineContentCopy />}
                </button>
              </div>

              {/* WhatsApp Option */}
              <a
                href="https://api.whatsapp.com/send?phone=201279301263"
                target="_blank"
                rel="noreferrer"
                className="quick-connect-card card-interactive"
              >
                <div className="card-icon-halo emerald">
                  <BsWhatsapp />
                </div>
                <div className="card-info">
                  <span className="card-label">Instant Chat</span>
                  <span className="card-val">+20 127 930 1263 (WhatsApp)</span>
                </div>
                <div className="live-status-pill">
                  <span className="pill-beacon" />
                  <span>Available</span>
                </div>
              </a>
            </div>

            {/* Status Indicators Bar */}
            <div className="contact-telemetry-bar">
              <div className="telemetry-item">
                <FiClock className="telemetry-icon" />
                <span>Response Time: &lt; 4 Hours</span>
              </div>
              <div className="telemetry-item">
                <FiMapPin className="telemetry-icon" />
                <span>Egypt (UTC+3) • Global Remote</span>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Futuristic Cyber Form ── */}
          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, scale: 0.96, y: 35 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Form Top Bar */}
            <div className="terminal-header-bar">
              <span className="term-dot red" />
              <span className="term-dot yellow" />
              <span className="term-dot green" />
              <span className="term-title">NEW PROJECT INQUIRY</span>
            </div>

            {sentSuccess && (
              <div className="transmission-success-banner">
                <HiOutlineSparkles />
                <span>Message received! I will get back to you shortly.</span>
              </div>
            )}

            <form onSubmit={sendEmail} id="contact-form" ref={formRef} className="cyber-form">
              {/* Row 1: Name & Email */}
              <div className="form-double-row">
                <div className="cyber-input-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="e.g. Alex Morgan"
                    required
                  />
                  <div className="input-laser-border" />
                </div>

                <div className="cyber-input-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="alex@company.com"
                    required
                  />
                  <div className="input-laser-border" />
                </div>
              </div>

              {/* Row 2: Subject Dropdown */}
              <div className="cyber-input-group">
                <label htmlFor="subject">Project Type</label>
                <select id="subject" name="subject">
                  <option>New Web App Development</option>
                  <option>Web Scraping &amp; Data Pipeline</option>
                  <option>Consulting &amp; Code Review</option>
                  <option>General Strategic Inquiry</option>
                </select>
                <div className="input-laser-border" />
              </div>

              {/* Row 3: Message Textarea */}
              <div className="cyber-input-group">
                <label htmlFor="message">Project Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Outline your project scope, goals, or timeline..."
                  required
                />
                <div className="input-laser-border" />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary cyber-submit-btn"
                id="send-message-btn"
                disabled={sending}
              >
                {sending ? (
                  <>
                    <span className="submit-spinner" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="btn-send-icon" />
                    <span>Send Message</span>
                    <HiOutlineLightningBolt className="btn-bolt-icon" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}