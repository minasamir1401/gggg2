import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaDocker, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiFirebase,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiRedis,
  SiSelenium,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import CopyText from "../ui/CopyText";

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  { name: "React 18", focus: "UI Architecture", Icon: FaReact },
  { name: "Next.js", focus: "SSR & App Router", Icon: SiNextdotjs },
  { name: "TypeScript", focus: "Type-Safe Systems", Icon: SiTypescript },
  { name: "Tailwind CSS", focus: "Design Tokens", Icon: SiTailwindcss },
  { name: "Node.js", focus: "Async Services", Icon: FaNodeJs },
  { name: "Python", focus: "Automation & AI", Icon: FaPython },
];

const ROW_TWO = [
  { name: "Selenium", focus: "Headless Crawlers", Icon: SiSelenium },
  { name: "PostgreSQL", focus: "Relational Schemas", Icon: SiPostgresql },
  { name: "MongoDB", focus: "Document Stores", Icon: SiMongodb },
  { name: "Redis", focus: "Cache & Queues", Icon: SiRedis },
  { name: "Docker", focus: "Containers & CI", Icon: FaDocker },
  { name: "Firebase", focus: "Auth & Realtime", Icon: SiFirebase },
];

const PROOF_METRICS = [
  { value: "12+", label: "Shipped Production Apps" },
  { value: "99.9%", label: "System & Scraper Reliability" },
  { value: "100%", label: "On-Time Milestone Delivery" },
];

export default function ClientBlurSection() {
  const sectionRef = useRef(null);
  const rowOneRef = useRef(null);
  const rowTwoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rowOneRef.current,
        { xPercent: 0 },
        {
          xPercent: -16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        rowTwoRef.current,
        { xPercent: -16 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rowOneItems = [...ROW_ONE, ...ROW_ONE];
  const rowTwoItems = [...ROW_TWO, ...ROW_TWO];

  return (
    <section
      ref={sectionRef}
      id="clientblur"
      className="relative w-full bg-[#070707] text-white py-[9vw] max-md:py-16 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[5vw] left-1/2 -translate-x-1/2 w-[65vw] h-[280px] opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, #F16B0D 0%, rgba(230, 20, 22, 0.35) 45%, rgba(7, 7, 7, 0) 75%)",
          filter: "blur(65px)",
        }}
      />

      <div className="relative z-[1] px-[4vw] max-w-4xl mx-auto text-center mb-[5vw] max-md:mb-10">
        <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
          Production Tech Stack
        </p>
        <CopyText stagger={0.015}>
          <h2 className="text-[4.4vw] text-white leading-[1.12] max-[1025px]:text-[6.2vw] max-md:text-[8.2vw] font-normal">
            Trusted by Founders and Teams, Built for Ambitious Products.
          </h2>
        </CopyText>
      </div>

      <div className="relative z-[1] space-y-5 overflow-hidden py-2">
        <div ref={rowOneRef} className="flex gap-5 px-[4vw] w-max will-change-transform">
          {rowOneItems.map(({ name, focus, Icon }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="rounded-2xl bg-[#121212] border border-white/15 px-6 py-4 flex items-center gap-4 shrink-0 hover:border-[#F16B0D]/60 transition-colors duration-300"
            >
              <div className="size-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#F16B0D] text-xl">
                <Icon />
              </div>
              <div>
                <p className="text-base font-medium text-white leading-tight">{name}</p>
                <p className="text-xs text-white/55 mt-0.5">{focus}</p>
              </div>
            </div>
          ))}
        </div>

        <div ref={rowTwoRef} className="flex gap-5 px-[4vw] w-max will-change-transform">
          {rowTwoItems.map(({ name, focus, Icon }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="rounded-2xl bg-[#121212] border border-white/15 px-6 py-4 flex items-center gap-4 shrink-0 hover:border-[#F16B0D]/60 transition-colors duration-300"
            >
              <div className="size-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#F16B0D] text-xl">
                <Icon />
              </div>
              <div>
                <p className="text-base font-medium text-white leading-tight">{name}</p>
                <p className="text-xs text-white/55 mt-0.5">{focus}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-[1] max-w-4xl mx-auto px-[4vw] mt-[5vw] max-md:mt-10 grid grid-cols-3 max-md:grid-cols-1 gap-5">
        {PROOF_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl bg-[#121212] border border-white/15 px-6 py-6 text-center"
          >
            <p className="text-3xl md:text-4xl font-normal text-[#F16B0D]">{metric.value}</p>
            <p className="text-sm text-white/70 mt-1.5">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
