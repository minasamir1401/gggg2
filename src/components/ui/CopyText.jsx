import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const DIRECTION_MAP = {
  top: { yPercent: -100, xPercent: 0, rotate: 0 },
  bottom: { yPercent: 100, xPercent: 0, rotate: 0 },
  left: { yPercent: 0, xPercent: -100, rotate: 0 },
  right: { yPercent: 0, xPercent: 100, rotate: 0 },
};

export default function CopyText({
  children,
  animateOnScroll = true,
  delay = 0,
  className = "",
  scrub = false,
  direction = "bottom",
  splitBy = "chars",
  stagger,
  duration = 0.5,
  onComplete,
  completeOverlap = 0,
  start = true,
}) {
  const containerRef = useRef(null);
  const splitInstancesRef = useRef([]);
  const targetsRef = useRef([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !start) return undefined;

    splitInstancesRef.current = [];
    targetsRef.current = [];

    const nodes = el.hasAttribute("data-copy-wrapper")
      ? Array.from(el.children)
      : [el];

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let ctx = null;
    let observer = null;
    let timeoutId = null;
    let isCancelled = false;

    const runAnimation = () => {
      if (isCancelled || !containerRef.current) return;

      ctx = gsap.context(() => {
        nodes.forEach((node) => {
          if (splitBy === "lines") {
            const split = SplitText.create(node, {
              type: "lines",
              mask: "lines",
              linesClass: "line++",
              reduceWhiteSpace: false,
            });
            splitInstancesRef.current.push(split);
            targetsRef.current.push(...split.lines);
            return;
          }

          const split = SplitText.create(node, {
            type: "lines,chars",
            mask: "chars",
            charsClass: "char++",
            reduceWhiteSpace: false,
          });
          split.masks?.forEach((mask) => {
            mask.style.paddingInline = "0.04em";
            mask.style.marginInline = "-0.04em";
            mask.style.boxSizing = "content-box";
          });
          splitInstancesRef.current.push(split);
          targetsRef.current.push(...split.chars);
        });

        if (prefersReducedMotion) {
          gsap.set(targetsRef.current, {
            yPercent: 0,
            xPercent: 0,
            rotate: 0,
            opacity: 1,
          });
          gsap.set(containerRef.current, { opacity: 0, y: 24 });
          const tweenConfig = {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            delay,
          };
          if (onComplete) {
            gsap.delayedCall(Math.max(delay + 0.8 - completeOverlap, 0), onComplete);
          }
          if (animateOnScroll) {
            gsap.to(containerRef.current, {
              ...tweenConfig,
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
                once: true,
              },
            });
          } else {
            gsap.to(containerRef.current, tweenConfig);
          }
          return;
        }

        const fromOffset = DIRECTION_MAP[direction] ?? DIRECTION_MAP.bottom;
        gsap.set(containerRef.current, { opacity: 1 });

        const fromVars = { ...fromOffset, willChange: "transform" };
        const effectiveStagger = stagger ?? (splitBy === "lines" ? 0.1 : 0.03);
        const toVars = {
          yPercent: 0,
          xPercent: 0,
          rotate: 0,
          opacity: 1,
          duration,
          stagger: effectiveStagger,
          ease: "power3.out",
          delay,
        };

        if (onComplete) {
          const totalDuration =
            delay + effectiveStagger * Math.max(targetsRef.current.length - 1, 0) + duration;
          gsap.delayedCall(Math.max(totalDuration - completeOverlap, 0), onComplete);
        }

        if (animateOnScroll) {
          gsap.fromTo(targetsRef.current, fromVars, {
            ...toVars,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              end: "bottom 68%",
              scrub,
            },
          });
        } else {
          gsap.fromTo(targetsRef.current, fromVars, toVars);
        }
      }, containerRef);
    };

    const waitForFontsAndRun = () => {
      let fired = false;
      const fire = () => {
        if (fired) return;
        fired = true;
        window.clearTimeout(timeoutId);
        runAnimation();
      };

      const fontSet = document.fonts;
      if (!fontSet) {
        runAnimation();
        return;
      }

      const { fontFamily, fontWeight, fontSize } = getComputedStyle(el);
      try {
        fontSet.load(`${fontWeight} ${fontSize} ${fontFamily}`).then(fire, fire);
      } catch {
        fontSet.ready.then(fire, fire);
      }
      timeoutId = window.setTimeout(fire, 300);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < 1.5 * window.innerHeight && rect.bottom > -window.innerHeight) {
      waitForFontsAndRun();
    } else {
      observer = new IntersectionObserver(
        ([entry], obs) => {
          if (entry.isIntersecting) {
            obs.disconnect();
            observer = null;
            waitForFontsAndRun();
          }
        },
        { rootMargin: "200% 0px" }
      );
      observer.observe(el);
    }

    return () => {
      isCancelled = true;
      window.clearTimeout(timeoutId);
      observer?.disconnect();
      ctx?.revert();
      splitInstancesRef.current.forEach((split) => split?.revert());
    };
  }, [animateOnScroll, delay, scrub, direction, splitBy, stagger, duration, onComplete, completeOverlap, start]);

  return (
    <div ref={containerRef} data-copy-wrapper="true" className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
}
