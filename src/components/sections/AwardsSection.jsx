import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CopyText from "../ui/CopyText";
import PluckStringLine from "../ui/PluckStringLine";
import { recognitionItems } from "../../data/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

export default function AwardsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lineRefs = useRef([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const lines = lineRefs.current.filter(Boolean);
    if (reducedMotion) {
      gsap.set(lines, { scaleX: 1 });
      return undefined;
    }

    const tweens = lines.map((line) =>
      gsap.to(line, {
        scaleX: 1,
        duration: 0.8,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: line,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      })
    );

    return () => {
      tweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, [reducedMotion]);

  const activeItem = recognitionItems[activeIndex] ?? recognitionItems[0];

  return (
    <section
      id="awards"
      className="relative w-full bg-[#070707] text-white py-[9vw] px-[4vw] max-[1025px]:px-[5vw] max-md:py-16 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[4vw] left-1/2 -translate-x-1/2 w-[65vw] h-[260px] opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, #F16B0D 0%, rgba(230, 20, 22, 0.35) 45%, rgba(7, 7, 7, 0) 75%)",
          filter: "blur(65px)",
        }}
      />

      <div className="relative z-[1] grid grid-cols-[1.15fr_0.85fr] gap-[4vw] max-[1025px]:grid-cols-1 max-[1025px]:gap-10 items-start">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
            Shipped Impact &amp; Milestones
          </p>
          <CopyText stagger={0.015}>
            <h2 className="text-[4.5vw] leading-[1.1] mb-[3.5vw] max-[1025px]:text-[6.5vw] max-md:text-[8.5vw] font-normal">
              Milestones &amp; Production{" "}
              <br />
              Recognition
            </h2>
          </CopyText>

          <div>
            {recognitionItems.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <React.Fragment key={item.title}>
                  {idx !== 0 && (
                    <div
                      ref={(el) => {
                        lineRefs.current[idx - 1] = el;
                      }}
                      className="relative h-px w-full origin-left scale-x-0"
                    >
                      <PluckStringLine strokeColor="rgba(255, 255, 255, 0.25)" />
                    </div>
                  )}

                  <div
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    className={`relative px-5 py-6 rounded-xl flex items-center justify-between gap-4 cursor-pointer transition-colors duration-300 ${
                      isActive ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-5 min-w-0">
                      <span
                        className={`text-sm font-mono tracking-widest transition-colors duration-300 ${
                          isActive ? "text-[#F16B0D]" : "text-white/35"
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[1.75vw] font-normal text-white max-[1025px]:text-2xl truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs tracking-wider uppercase text-white/45 mt-1">
                          {item.meta}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`shrink-0 size-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-linear-to-r from-[#F16B0D] to-[#E61416] border-transparent text-white"
                          : "border-white/15 text-white/50"
                      }`}
                    >
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </React.Fragment>
              );
            })}

            <div
              ref={(el) => {
                lineRefs.current[recognitionItems.length - 1] = el;
              }}
              className="relative h-px w-full origin-left scale-x-0"
            >
              <PluckStringLine strokeColor="rgba(255, 255, 255, 0.25)" />
            </div>
          </div>
        </div>

        <div className="sticky top-[14vh] self-start max-[1025px]:static">
          <div className="rounded-2xl bg-[#121212] border border-white/15 p-3 shadow-2xl overflow-hidden">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0a0a0a]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.title}
                  src={activeItem.imgSrc}
                  alt={activeItem.title}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-5 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[11px] font-mono tracking-widest text-[#F16B0D] uppercase">
                    {activeItem.num} // {activeItem.meta}
                  </span>
                  <h4 className="text-xl font-normal text-white mt-0.5 truncate">
                    {activeItem.title}
                  </h4>
                </div>

                {activeItem.liveUrl ? (
                  <a
                    href={activeItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-[#F16B0D] to-[#E61416] px-4 py-2 text-xs font-medium text-white hover:brightness-110 transition-all"
                  >
                    <span>Open Live</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
