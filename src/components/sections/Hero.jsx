import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CopyText from "../ui/CopyText";
import { useLenis } from "../../context/LenisContext";
import { heroContent, marqueeColumnLeft, marqueeColumnRight } from "../../data/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const portraitParallaxRef = useRef(null);
  const textParallaxRef = useRef(null);
  const portraitMaskRef = useRef(null);
  const marqueeLayerRef = useRef(null);
  const introStartedRef = useRef(false);

  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [headlineReady, setHeadlineReady] = useState(false);
  const [captionsReady, setCaptionsReady] = useState(false);

  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1025px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pause Lenis briefly during hero intro reveal, with a strict safety fallback so scroll is never locked
  useEffect(() => {
    if (!lenis) return undefined;
    if (!introStartedRef.current) {
      lenis.stop();
    }
    const safetyTimer = window.setTimeout(() => {
      lenisRef.current?.start();
    }, 2200);
    return () => window.clearTimeout(safetyTimer);
  }, [lenis]);

  useEffect(() => {
    if (introStartedRef.current) return undefined;
    introStartedRef.current = true;

    const revealState = { reveal: -40 };
    const tl = gsap.timeline();

    tl.to(
      revealState,
      {
        reveal: 125,
        duration: 3.5,
        ease: "power2.out",
        onUpdate: () => {
          portraitMaskRef.current?.style.setProperty("--reveal", `${revealState.reveal}%`);
        },
      },
      0
    )
      .fromTo(
        portraitMaskRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: "power2.out" },
        0
      )
      .call(() => setHeadlineReady(true), undefined, 0.8)
      .call(() => setCaptionsReady(true), undefined, 1.3)
      .call(
        () => {
          const headerEl = document.getElementById("header");
          if (headerEl) {
            gsap.fromTo(
              headerEl,
              { yPercent: -50, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                onComplete: () => lenisRef.current?.start(),
              }
            );
          } else {
            lenisRef.current?.start();
          }
        },
        undefined,
        1.6
      );

    return () => {
      tl.kill();
      introStartedRef.current = false;
      setHeadlineReady(false);
      setCaptionsReady(false);
      lenisRef.current?.start();
    };
  }, []);

  useEffect(() => {
    if (!cardRef.current || !sectionRef.current) return undefined;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl.to(cardRef.current, { scale: 0.5, ease: "power2.inOut", duration: 1 }, 0);

    if (marqueeLayerRef.current) {
      gsap.set(marqueeLayerRef.current, { filter: "blur(24px)", opacity: 0.35 });
      tl.to(
        marqueeLayerRef.current,
        { filter: "blur(0px)", opacity: 1, ease: "power2.out", duration: 0.18 },
        0.32
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (
      window.innerWidth <= 1024 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let rafId = null;
    const state = {
      targetImgX: 0,
      currentImgX: 0,
      targetTextX: 0,
      currentTextX: 0,
      targetImgY: 0,
      currentImgY: 0,
      targetTextY: 0,
      currentTextY: 0,
    };

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      state.targetImgX = -(30 * nx);
      state.targetTextX = -(12 * nx);
      state.targetImgY = -(30 * ny);
      state.targetTextY = -(12 * ny);
    };

    const tick = () => {
      state.currentImgX += (state.targetImgX - state.currentImgX) * 0.08;
      state.currentTextX += (state.targetTextX - state.currentTextX) * 0.08;
      state.currentImgY += (state.targetImgY - state.currentImgY) * 0.08;
      state.currentTextY += (state.targetTextY - state.currentTextY) * 0.08;

      if (portraitParallaxRef.current) {
        gsap.set(portraitParallaxRef.current, { x: state.currentImgX, y: state.currentImgY });
      }
      if (textParallaxRef.current) {
        gsap.set(textParallaxRef.current, { x: state.currentTextX, y: state.currentTextY });
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  const leftItems = isCompactViewport
    ? [...marqueeColumnLeft, ...marqueeColumnLeft]
    : [...marqueeColumnLeft, ...marqueeColumnLeft];
  const rightItems = isCompactViewport
    ? [...marqueeColumnRight, ...marqueeColumnRight]
    : [...marqueeColumnRight, ...marqueeColumnRight];

  return (
    <section ref={sectionRef} id="hero" className="relative w-full h-[300vh]">
      <div
        ref={cardRef}
        className="w-full h-screen sticky top-0 flex justify-between items-center px-[4vw] z-[2] max-[1025px]:px-[5vw] max-[1025px]:items-start max-[1025px]:pt-[30vw] overflow-hidden will-change-transform"
        style={{
          backgroundColor: "#180d08",
          backgroundImage: `
            radial-gradient(65% 55% at 92% 6%, #F0640D 0%, rgba(240,100,13,0) 65%),
            radial-gradient(60% 55% at 4% 82%, #EC690F 0%, rgba(236,105,15,0) 65%),
            radial-gradient(75% 80% at 48% 42%, #B01205 0%, rgba(176,18,5,0) 70%),
            linear-gradient(180deg, #D8470A 0%, #C0300A 28%, #B01205 46%, #7A1C08 68%, #2A1108 88%, #180D08 100%)
          `,
        }}
      >
        <div
          ref={textParallaxRef}
          className="relative z-[3] w-full h-fit flex justify-between max-[1025px]:flex-col max-[1025px]:gap-8"
        >
          <div className="w-[45%] max-[1025px]:w-[68%] max-md:w-full">
            <CopyText animateOnScroll={false} stagger={0.015} start={headlineReady}>
              <h1 className="text-[7.5vw] text-white max-[1025px]:text-[12vw] max-md:text-[15vw] leading-[1.08] font-normal tracking-[-0.02em]">
                {heroContent.headline}
              </h1>
            </CopyText>
          </div>

          <div className="w-[14%] flex flex-col justify-between text-end text-[1.25vw] leading-[1.25] py-[2vw] max-[1025px]:w-[48%] max-[1025px]:text-[3.5vw] max-[1025px]:text-start max-[1025px]:flex-col-reverse max-md:text-[4.5vw] max-md:gap-[7vw] max-[1025px]:gap-20 max-md:py-0">
            <CopyText animateOnScroll={false} splitBy="lines" start={captionsReady}>
              <p className="text-white">{heroContent.topRightLabel}</p>
            </CopyText>

            <CopyText animateOnScroll={false} splitBy="lines" start={captionsReady}>
              <p className="text-white">
                {heroContent.bottomRightLine1}
                <br />
                {heroContent.bottomRightLine2}
              </p>
            </CopyText>
          </div>
        </div>

        <div
          ref={portraitMaskRef}
          className="absolute bottom-[-2%] left-1/2 -translate-x-1/2 w-[54vw] max-w-[820px] h-[92vh] z-[2] max-[1025px]:w-[78vw] max-[1025px]:h-[68vh] max-[1025px]:bottom-[-2%] max-[1025px]:translate-x-[-42%] max-md:w-[110vw] max-md:h-[60vh] max-md:bottom-[-4%] max-md:translate-x-[-45%] hero-mask-reveal opacity-0 pointer-events-none select-none"
        >
          <div ref={portraitParallaxRef} className="w-full h-full flex items-end justify-center">
            <img
              src={heroContent.portrait}
              alt="Mina Samir editorial portrait"
              className="w-full h-full object-contain object-bottom hero-portrait-blend select-none pointer-events-none"
              draggable={false}
              loading="eager"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>

      <div ref={marqueeLayerRef} className="absolute inset-0 w-full h-full bg-[#070707]">
        <div className="w-full h-screen sticky top-0 px-[4vw] flex gap-[2.5vw] overflow-hidden">
          <div className="w-[50%] h-fit flex flex-col gap-[2.5vw] marquee-1">
            {leftItems.map((item, idx) => (
              <div
                key={`left-${idx}`}
                className="w-full h-[27vw] max-[1025px]:h-[45vw] max-md:h-[55vw] overflow-hidden rounded-sm"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            ))}
          </div>

          <div className="w-[50%] h-fit flex flex-col gap-[2.5vw] marquee-2">
            {rightItems.map((item, idx) => (
              <div
                key={`right-${idx}`}
                className="w-full h-[27vw] max-[1025px]:h-[45vw] max-md:h-[55vw] overflow-hidden rounded-sm"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
