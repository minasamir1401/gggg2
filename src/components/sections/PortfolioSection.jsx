import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import CopyText from "../ui/CopyText";
import DotButton from "../ui/DotButton";
import TiltedGridHero from "../ui/TiltedGridHero";
import ArchGallery from "../ui/ArchGallery";
import { allProjects } from "../../data/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const cylinderSectionRef = useRef(null);
  const clipRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [archIndex, setArchIndex] = useState(3);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = cylinderSectionRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      if (!reducedMotion && clipRef.current) {
        gsap.to(".circle-clip", {
          yPercent: window.innerWidth > 1024 ? -70 : -50,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "30% bottom",
            scrub: true,
          },
        });

        gsap.set(clipRef.current, { clipPath: "ellipse(150% 100% at 50% 100%)" });
        gsap.to(clipRef.current, {
          clipPath: "ellipse(60% 100% at 50% 100%)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "30% bottom",
            scrub: true,
          },
        });
      }
    }, cylinderSectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const cylinderImages = useMemo(
    () =>
      allProjects.map((p) => ({
        src: p.imgSrc,
        alt: p.title,
        title: p.title,
        liveUrl: p.liveUrl,
      })),
    []
  );

  const archItems = useMemo(
    () =>
      allProjects.slice(0, 7).map((p) => ({
        image: { src: p.imgSrc, alt: p.title },
        title: p.title,
        tags: p.tags,
        brief: p.brief,
        liveUrl: p.liveUrl,
      })),
    []
  );

  const currentProject = allProjects[activeIndex] ?? allProjects[0];
  const currentArchProject = archItems[archIndex] ?? archItems[3];

  const jumpToCylinderProject = (index) => {
    const el = cylinderSectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    const target = top + (span * index) / Math.max(allProjects.length - 1, 1);
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <>
      <section
        ref={cylinderSectionRef}
        id="portfolio"
        className="relative w-full h-[300vh] text-white bg-[#070707] pt-[8vw] max-[1025px]:pt-[20vw]"
      >
        <div
          ref={clipRef}
          className="w-full h-[50vh] absolute top-0 left-0 z-[2] bg-linear-to-r from-[#F16B0D] to-[#E61416] circle-clip will-change-[clip-path]"
        />

        <div className="w-full h-screen sticky top-0 z-[3] bg-[#070707] overflow-hidden flex flex-col justify-between">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[45%] opacity-45"
            style={{
              background:
                "radial-gradient(65% 70% at 50% 0%, rgba(241, 107, 13, 0.55) 0%, rgba(230, 20, 22, 0.22) 45%, rgba(7, 7, 7, 0) 100%)",
            }}
          />

          <TiltedGridHero
            images={cylinderImages}
            scrollProgressRef={scrollProgressRef}
            onActiveIndexChange={setActiveIndex}
            tileHeight={32}
            aspectRatio={16 / 10}
            gap={7}
            axis={52}
            curve={78}
            fade={14}
            className="w-full h-full flex flex-col justify-between pt-[4.5vw] pb-[2.8vw] max-[1025px]:py-[8vw] max-md:py-10 px-[4vw]"
          >
            <div className="relative z-10 text-center">
              <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-2">
                Selected Production Work
              </p>
              <CopyText stagger={0.015}>
                <h2 className="text-[4.8vw] max-[1025px]:text-[6.5vw] max-md:text-[9vw] leading-[1.08] font-normal text-white">
                  Featured Client Work
                </h2>
              </CopyText>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-4xl flex flex-col items-center gap-4">
              <div className="w-full rounded-2xl bg-black/55 backdrop-blur-xl border border-white/15 px-6 py-4 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-white/60">
                    <span className="text-[#F16B0D] font-medium">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(allProjects.length).padStart(2, "0")}
                    </span>
                    <span>{currentProject.tags.join("  •  ")}</span>
                  </div>
                  <h3 className="text-[1.8vw] max-[1025px]:text-[3.4vw] max-md:text-xl font-normal text-white mt-0.5 truncate">
                    {currentProject.title}
                  </h3>
                </div>

                {currentProject.liveUrl ? (
                  <DotButton
                    btnText="View Live"
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    bgColor="#F16B0D"
                    dotColor="#ffffff"
                    textColor="#ffffff"
                    hoverTextColor="#111111"
                    className="shrink-0"
                    textClassName="font-normal text-[1.05vw] max-[1025px]:text-[2.4vw] max-md:text-sm"
                  />
                ) : null}
              </div>

              <div className="w-full flex items-center gap-3">
                <div className="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-linear-to-r from-[#F16B0D] to-[#E61416] will-change-transform"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  {allProjects.map((p, idx) => (
                    <button
                      key={p.title}
                      type="button"
                      onClick={() => jumpToCylinderProject(idx)}
                      aria-label={`Jump to ${p.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? "w-5 bg-[#F16B0D]"
                          : "w-1.5 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </TiltedGridHero>
        </div>
      </section>

      <section
        id="project-deck"
        className="relative w-full bg-[#070707] text-white py-[8vw] px-[4vw] max-[1025px]:px-[5vw] max-md:py-16 overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[260px] opacity-25"
          style={{
            background:
              "radial-gradient(ellipse at center, #F16B0D 0%, rgba(230, 20, 22, 0.35) 45%, rgba(7, 7, 7, 0) 75%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative z-[1] text-center max-w-3xl mx-auto mb-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-2">
            Interactive Project Archive
          </p>
          <CopyText stagger={0.015}>
            <h2 className="text-[4.2vw] max-[1025px]:text-[6vw] max-md:text-[8.5vw] leading-[1.12] font-normal">
              Explore the Stack
            </h2>
          </CopyText>
          <CopyText splitBy="lines">
            <p className="text-[1.15vw] max-[1025px]:text-[2.4vw] max-md:text-[4vw] text-white/70 mt-3">
              Hover or select any card in the arched deck to inspect project details and open the
              live deployment.
            </p>
          </CopyText>
        </div>

        <ArchGallery
          items={archItems}
          cardWidth={210}
          cardHeight={275}
          cornerRadius={18}
          activeIndex={archIndex}
          onSelect={setArchIndex}
        />

        {currentArchProject ? (
          <div className="relative z-[1] mx-auto max-w-3xl mt-4 rounded-2xl bg-[#141414] border border-white/10 px-6 py-5 flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
            <div className="min-w-0">
              <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-[#F16B0D]">
                <span>{currentArchProject.tags.join("  •  ")}</span>
              </div>
              <h3 className="text-xl font-normal text-white mt-1">{currentArchProject.title}</h3>
              <p className="text-sm text-white/70 mt-1 leading-relaxed">
                {currentArchProject.brief}
              </p>
            </div>

            {currentArchProject.liveUrl ? (
              <a
                href={currentArchProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-linear-to-r from-[#F16B0D] to-[#E61416] text-white text-sm font-medium hover:brightness-110 transition-all"
              >
                <span>Open Live Site</span>
                <ArrowUpRight size={16} />
              </a>
            ) : null}
          </div>
        ) : null}
      </section>
    </>
  );
}
