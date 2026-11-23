import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './nav.css';
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { BiBook, BiMessageSquareDetail } from "react-icons/bi";
import { RiServiceLine } from "react-icons/ri";
import { VscFolderLibrary } from "react-icons/vsc";

const navItems = [
  { id: '#',         icon: <IoHomeOutline />,       label: 'Home' },
  { id: '#about',    icon: <LuUserRound />,         label: 'About' },
  { id: '#skills',   icon: <BiBook />,              label: 'Skills' },
  { id: '#services', icon: <RiServiceLine />,       label: 'Services' },
  { id: '#projects', icon: <VscFolderLibrary />,    label: 'Projects' },
  { id: '#contact',  icon: <BiMessageSquareDetail />, label: 'Contact' },
];

export default function Nav() {
  const [activeNav, setActiveNav] = useState('#');
  const activeRef = useRef('#');

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      const scrollY = window.scrollY;
      if (scrollY <= 120) {
        if (activeRef.current !== '#') {
          activeRef.current = '#';
          setActiveNav('#');
        }
        return;
      }

      const sections = document.querySelectorAll('section[id]');
      let matched = activeRef.current;
      sections.forEach((current) => {
        const sectionTop = current.offsetTop - 160;
        const sectionHeight = current.offsetHeight;
        const id = '#' + current.getAttribute('id');
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          matched = id;
        }
      });

      const validMatch = navItems.some((item) => item.id === matched) ? matched : activeRef.current;
      if (validMatch !== activeRef.current) {
        activeRef.current = validMatch;
        setActiveNav(validMatch);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className="laser-dock-nav"
      initial={{ y: 80, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      role="navigation"
      aria-label="Primary Navigation"
    >
      <div className="dock-glass-capsule">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={item.id}
              onClick={() => {
                activeRef.current = item.id;
                setActiveNav(item.id);
              }}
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
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
}
