import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Rocket, Sparkles, Zap } from "lucide-react";
import CopyText from "../ui/CopyText";
import { whyWorkItems } from "../../data/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  rocket: Rocket,
  sparkles: Sparkles,
  zap: Zap,
};

export default function WhyWorkWithMe() {
  const sectionRef = useRef(null);
  const headerLineRef = useRef(null);
  const cardRefs = useRef([]);
  const barRefs = useRef([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    gsap.set(barRefs.current, { scaleX: 0, transformOrigin: "left center" });
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const cards = cardRefs.current.filter(Boolean);
    const headerLine = headerLineRef.current;

    if (reducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
      if (headerLine) gsap.set(headerLine, { scaleX: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (headerLine) {
        gsap.fromTo(
          headerLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 85%",
              end: "top 48%",
              scrub: 0.6,
            },
          }
        );
      }

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            opacity: 0.15,
            y: 80 + idx * 45,
            scale: 0.94,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 88%",
              end: "center 52%",
              scrub: 0.7,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e, idx) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleMouseEnter = (idx) => {
    const bar = barRefs.current[idx];
    if (!bar) return;
    gsap.killTweensOf(bar);
    gsap.set(bar, { transformOrigin: "left center" });
    gsap.to(bar, { scaleX: 1, duration: 0.5, ease: "power2.out" });
  };

  const handleMouseLeave = (idx) => {
    const bar = barRefs.current[idx];
    if (!bar) return;
    gsap.killTweensOf(bar);
    gsap.set(bar, { transformOrigin: "right center" });
    gsap.to(bar, { scaleX: 0, duration: 0.5, ease: "power2.out" });
  };

  return (
    <section
      ref={sectionRef}
      id="work-with-me"
      className="relative w-full bg-[#070707] text-white pt-[12vw] pb-[10vw] max-[1025px]:pt-[18vw] overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[6vw] left-1/2 -translate-x-1/2 w-[65vw] h-[300px] opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, #F16B0D 0%, rgba(230, 20, 22, 0.38) 45%, rgba(7, 7, 7, 0) 75%)",
          filter: "blur(65px)",
        }}
      />

      <div className="relative z-[1] text-center mb-[5vw] max-md:mb-12 px-[4vw]">
        <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
          The Engineering Edge
        </p>
        <CopyText stagger={0.015}>
          <h2 className="text-[5.5vw] max-[1025px]:text-[7vw] max-md:text-[9vw] leading-[1.1] font-normal">
            Why Work With Me?
          </h2>
        </CopyText>
        <CopyText splitBy="lines">
          <p className="text-[1.25vw] text-white/75 mt-[1.5vw] max-[1025px]:text-[2.5vw] max-md:text-[4.2vw] max-md:mt-3">
            Fast-track your Digital Products
          </p>
        </CopyText>

        <div className="mx-auto mt-8 h-px w-full max-w-4xl bg-white/10 overflow-hidden">
          <div
            ref={headerLineRef}
            className="h-full w-full origin-left bg-linear-to-r from-[#F16B0D] via-[#E61416] to-transparent"
          />
        </div>
      </div>

      <div className="relative z-[1] grid grid-cols-3 gap-[1.8vw] px-[4vw] max-[1025px]:grid-cols-1 max-[1025px]:gap-6 max-[1025px]:px-[5vw]">
        {whyWorkItems.map((item, idx) => {
          const IconComponent = ICONS[item.icon] || Rocket;
          return (
            <div
              key={item.title}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className="relative rounded-2xl bg-[#121212] border border-white/15 p-[2.6vw] min-h-[27vw] flex flex-col justify-between overflow-hidden group transition-colors duration-500 hover:border-[#F16B0D]/60 max-[1025px]:min-h-0 max-[1025px]:p-8 max-md:p-6 will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(360px circle at var(--mx, 50%) var(--my, 0%), rgba(241, 107, 13, 0.22), rgba(230, 20, 22, 0.08) 45%, transparent 75%)",
                }}
              />

              <div className="relative z-[1] flex items-center justify-between">
                <div className="size-14 rounded-full bg-white/[0.04] border border-white/15 flex items-center justify-center text-[#F16B0D] transition-all duration-500 group-hover:bg-linear-to-r group-hover:from-[#F16B0D] group-hover:to-[#E61416] group-hover:text-white group-hover:border-transparent group-hover:scale-105">
                  <IconComponent size={26} strokeWidth={1.5} />
                </div>
                <span className="text-sm font-mono tracking-widest text-white/35 group-hover:text-[#F16B0D] transition-colors duration-300">
                  {item.num}
                </span>
              </div>

              <div className="relative z-[1] my-8 max-md:my-6">
                <h3 className="text-[2vw] font-normal mb-[1.1vw] text-white max-[1025px]:text-[4vw] max-md:text-[5.8vw] max-[1025px]:mb-3">
                  {item.title}
                </h3>
                <p className="text-[1.15vw] leading-[1.6] text-white/75 max-[1025px]:text-[2.5vw] max-md:text-[3.9vw]">
                  {item.description}
                </p>
              </div>

              <div className="relative z-[1] pt-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs uppercase tracking-wider text-white/75">
                  <span className="size-1.5 rounded-full bg-[#F16B0D]" />
                  <span>{item.highlight}</span>
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/5">
                <span
                  ref={(el) => {
                    barRefs.current[idx] = el;
                  }}
                  className="block h-full w-full bg-linear-to-r from-[#F16B0D] to-[#E61416] will-change-transform"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
