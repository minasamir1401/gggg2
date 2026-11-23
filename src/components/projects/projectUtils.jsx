import React, { useState, useEffect } from "react";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaPython, FaShoppingBag } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiFirebase, SiFramer, SiMongodb, SiRedux } from "react-icons/si";
import { FiCpu, FiLayout, FiSmartphone, FiGlobe, FiCode, FiBookOpen, FiHome } from "react-icons/fi";

export const GithubIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export const ExternalLinkIcon = ({ size = 14 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export const StarIcon = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
  </svg>
);

export const CodeTagIcon = ({ size = 16 }) => (
  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

export function useViewportWidth() {
  const [width, setWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    let rafId = null;
    const handleResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setWidth(window.innerWidth);
      });
    };
    window.addEventListener("resize", handleResize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return width;
}

export function getProjectDomainLabel(project) {
  if (project.demo && project.demo !== "#") {
    try {
      return new URL(project.demo).hostname.replace(/^www\./, "");
    } catch {
      // Fall back to slug when URL parsing fails
    }
  }
  return `${project.title.toLowerCase().replace(/\s+/g, "-")}.app`;
}

export function getTechIcon(tech) {
  const key = tech.toLowerCase();
  if (key.includes("react")) return <FaReact style={{ color: "#38bdf8" }} />;
  if (key.includes("next")) return <SiNextdotjs style={{ color: "#e2e8f0" }} />;
  if (key.includes("tailwind")) return <SiTailwindcss style={{ color: "#38bdf8" }} />;
  if (key.includes("node")) return <FaNodeJs style={{ color: "#34d399" }} />;
  if (key.includes("firebase")) return <SiFirebase style={{ color: "#f59e0b" }} />;
  if (key.includes("framer")) return <SiFramer style={{ color: "#a78bfa" }} />;
  if (key.includes("redux")) return <SiRedux style={{ color: "#a78bfa" }} />;
  if (key.includes("mongo")) return <SiMongodb style={{ color: "#34d399" }} />;
  if (key.includes("python")) return <FaPython style={{ color: "#ec4899" }} />;
  if (key.includes("javascript")) return <FaJs style={{ color: "#facc15" }} />;
  if (key.includes("html")) return <FaHtml5 style={{ color: "#fb923c" }} />;
  if (key.includes("css")) return <FaCss3Alt style={{ color: "#38bdf8" }} />;
  if (key.includes("ai")) return <FiCpu style={{ color: "#818cf8" }} />;
  if (key.includes("dashboard")) return <FiLayout style={{ color: "#38bdf8" }} />;
  if (key.includes("commerce")) return <FaShoppingBag style={{ color: "#c084fc" }} />;
  if (key.includes("pwa")) return <FiSmartphone style={{ color: "#22d3ee" }} />;
  if (key.includes("edtech")) return <FiBookOpen style={{ color: "#38bdf8" }} />;
  if (key.includes("real estate")) return <FiHome style={{ color: "#38bdf8" }} />;
  if (key.includes("api")) return <FiGlobe style={{ color: "#22d3ee" }} />;
  return <FiCode style={{ color: "#a78bfa" }} />;
}
