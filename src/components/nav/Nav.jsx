import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './nav.css';
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { BiBook } from "react-icons/bi";
import { RiServiceLine } from "react-icons/ri";
import { VscFolderLibrary } from "react-icons/vsc";
import { BiMessageSquareDetail } from "react-icons/bi";

const navItems = [
  { id: '#',         icon: <IoHomeOutline />,       label: 'Home' },
  { id: '#about',    icon: <LuUserRound />,          label: 'About' },
  { id: '#skills',   icon: <BiBook />,               label: 'Skills' },
  { id: '#services', icon: <RiServiceLine />,         label: 'Services' },
  { id: '#projects', icon: <VscFolderLibrary />,     label: 'Projects' },
  { id: '#contact',  icon: <BiMessageSquareDetail />, label: 'Contact' },
];

export default function Nav() {
  const [activeNav, setActiveNav] = useState('#');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveNav('#' + sectionId);
        } else if (scrollY <= 100) {
          setActiveNav('#');
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className="laser-dock-nav"
      initial={{ y: 100, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      role="navigation"
      aria-label="Floating Cyber Dock"
    >
      <div className="dock-glass-capsule">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`dock-link-item ${isActive ? 'active' : ''}`}
              title={item.label}
              aria-label={item.label}
            >
              <span className="dock-link-icon">{item.icon}</span>
              <span className="dock-link-label">{item.label}</span>

              {isActive && (
                <motion.div
                  layoutId="activeDockIndicator"
                  className="dock-active-laser-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
}
