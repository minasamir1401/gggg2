import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Bot, Code2, Server, ShoppingBag, Sparkles } from "lucide-react";
import CopyText from "../ui/CopyText";
import { servicesList } from "../../data/portfolioContent";
import { useGetInTouchModal } from "../../context/GetInTouchContext";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  code: Code2,
  server: Server,
  bot: Bot,
  sparkles: Sparkles,
  bag: ShoppingBag,
};

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const rowRef = useRef(null);
  const progressBarRef = useRef(null);
  const fillRefs = useRef([]);
  const revealValuesRef = useRef(servicesList.map((_, i) => ({ value: i === 0 ? 100 : -40 })));
  const activeIdxRef = useRef(0);
  const isHoveringRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { openModal } = useGetInTouchModal();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const activateCard = useCallback(
    (nextIndex) => {
      const prevIndex = activeIdxRef.current;
      if (nextIndex === prevIndex) return;
      activeIdxRef.current = nextIndex;
      setActiveIndex(nextIndex);

      const duration = reducedMotion ? 0 : 0.45;

      gsap.to(revealValuesRef.current[prevIndex], {
        value: -40,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          fillRefs.current[prevIndex]?.style.setProperty(
            "--reveal",
            `${revealValuesRef.current[prevIndex].value}%`
          );
        },
      });

      gsap.to(revealValuesRef.current[nextIndex], {
        value: 100,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          fillRefs.current[nextIndex]?.style.setProperty(
            "--reveal",
            `${revealValuesRef.current[nextIndex].value}%`
          );
        },
      });
    },
    [reducedMotion]
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const rowEl = rowRef.current;
    if (!sectionEl || !rowEl) return undefined;

    if (reducedMotion) {
      gsap.set(rowEl, { clearProps: "transform" });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(rowEl, {
        x: () => -Math.max(0, rowEl.scrollWidth - window.innerWidth + 32),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (!isHoveringRef.current) {
              const targetIdx = Math.min(
                servicesList.length - 1,
                Math.max(0, Math.round(self.progress * (servicesList.length - 1)))
              );
              if (targetIdx !== activeIdxRef.current) {
                activateCard(targetIdx);
              }
            }
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, activateCard]);

  const handleMouseMove = (e, idx) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    isHoveringRef.current = true;
    activateCard(idx);
  };

  const jumpToService = (idx) => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;
    const rect = sectionEl.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const span = sectionEl.offsetHeight - window.innerHeight;
    const targetY = top + (span * idx) / Math.max(servicesList.length - 1, 1);
    activateCard(idx);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`services-section relative w-full bg-[#070707] text-white ${
        reducedMotion ? "py-20" : "h-[260vh]"
      }`}
    >
      <div
        className={`services-sticky ${
          reducedMotion
            ? "w-full"
            : "w-full h-screen sticky top-0 overflow-hidden flex flex-col justify-between py-[4.5vw] max-[1025px]:py-12 max-md:py-10"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[280px] opacity-25"
          style={{
            background:
              "radial-gradient(ellipse at center, #F16B0D 0%, rgba(230, 20, 22, 0.35) 45%, rgba(7, 7, 7, 0) 75%)",
            filter: "blur(65px)",
          }}
        />

        <div className="relative z-[1] px-[4vw] max-[1025px]:px-[5vw] flex items-end justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-2">
              Core Capabilities
            </p>
            <CopyText stagger={0.015}>
              <h2 className="text-[4.2vw] leading-[1.08] max-[1025px]:text-[6vw] max-md:text-[8.5vw] font-normal">
                Engineering That Scales With You
              </h2>
            </CopyText>
          </div>

          <div className="max-[1025px]:hidden w-[36%] text-right shrink-0">
            <p className="text-[1.05vw] text-white/70 leading-relaxed">
              From fluid React interfaces to resilient APIs, AI assistants, and automated data
              pipelines built to scale.
            </p>
            <p className="mt-2 text-xs font-mono tracking-widest text-[#F16B0D]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(servicesList.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div
          className={
            reducedMotion ? "pt-8" : "relative z-[1] flex-1 flex items-center overflow-hidden"
          }
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
        >
          <div
            ref={rowRef}
            className={`services-row ${
              reducedMotion
                ? "grid grid-cols-3 gap-6 px-[4vw] max-[1025px]:grid-cols-2 max-md:grid-cols-1"
                : "flex gap-[1.8vw] px-[4vw] max-[1025px]:px-[5vw] max-[1025px]:gap-5 will-change-transform"
            }`}
          >
            {servicesList.map((service, idx) => {
              const IconComponent = SERVICE_ICONS[service.icon] || Code2;
              const isActive = activeIndex === idx;
              return (
                <a
                  key={service.title}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    openModal();
                  }}
                  onMouseMove={(e) => handleMouseMove(e, idx)}
                  onMouseEnter={() => {
                    isHoveringRef.current = true;
                    activateCard(idx);
                  }}
                  className={`services-card ${
                    reducedMotion
                      ? "relative rounded-2xl p-7 flex flex-col justify-between bg-[#121212] overflow-hidden min-h-[340px] border border-white/15 group"
                      : "relative w-[29vw] min-w-[330px] h-[24vw] min-h-[330px] max-[1025px]:w-[58vw] max-[1025px]:h-[380px] max-md:w-[82vw] max-md:min-w-[270px] max-md:h-[360px] shrink-0 rounded-2xl p-[2.2vw] max-[1025px]:p-6 flex flex-col justify-between bg-[#121212] overflow-hidden border border-white/15 group transition-colors duration-500 hover:border-[#F16B0D]/60"
                  }`}
                >
                  <div
                    ref={(el) => {
                      fillRefs.current[idx] = el;
                      el?.style.setProperty("--reveal", `${revealValuesRef.current[idx].value}%`);
                    }}
                    className="absolute inset-0 bg-linear-to-r from-[#F16B0D] to-[#E61416] radial-mask-bg-fill"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), rgba(241, 107, 13, 0.25), transparent 70%)",
                    }}
                  />

                  <div className="relative z-[1] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`size-11 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                          isActive
                            ? "bg-white/15 border-white/30 text-white"
                            : "bg-white/[0.04] border-white/15 text-[#F16B0D]"
                        }`}
                      >
                        <IconComponent size={20} strokeWidth={1.6} />
                      </div>
                      <span
                        className={`text-xs font-mono tracking-widest ${
                          isActive ? "text-white/90" : "text-white/40"
                        }`}
                      >
                        {service.num}
                      </span>
                    </div>

                    <div
                      className={`size-11 rounded-full flex items-center justify-center border duration-300 ease-out overflow-hidden relative ${
                        isActive
                          ? "bg-white text-black border-white"
                          : "border-white/30 text-white"
                      }`}
                    >
                      <div className="group-hover:translate-x-[150%] group-hover:translate-y-[-150%] duration-300 ease-out">
                        <ArrowUpRight size={18} />
                      </div>
                      <div className="absolute translate-x-[-150%] translate-y-[150%] group-hover:translate-x-0 group-hover:translate-y-0 duration-300 ease-out">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </div>

                  <div className="relative z-[1] my-4">
                    <h3 className="text-[2vw] font-normal leading-tight mb-2 max-[1025px]:text-2xl">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? "text-white/90" : "text-white/70"
                      }`}
                    >
                      {service.tagline}
                    </p>
                  </div>

                  <div className="relative z-[1] flex flex-wrap gap-2">
                    {service.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 bg-black/25 backdrop-blur-sm px-3 py-1 text-xs text-white/95"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {!reducedMotion ? (
          <div className="relative z-[1] px-[4vw] max-[1025px]:px-[5vw] flex items-center gap-4">
            <div className="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-linear-to-r from-[#F16B0D] to-[#E61416] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <div className="flex items-center gap-2">
              {servicesList.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => jumpToService(idx)}
                  aria-label={`Jump to ${s.title}`}
                  className={`text-xs font-mono px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? "bg-[#F16B0D] text-white"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  {s.num}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
