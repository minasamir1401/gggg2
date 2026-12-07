import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CopyText from "../ui/CopyText";
import DotButton from "../ui/DotButton";
import { useGetInTouchModal } from "../../context/GetInTouchContext";
import { faqItems } from "../../data/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

function FAQCard({ item, index, isOpen, onToggle, innerRef }) {
  const contentOuterRef = useRef(null);
  const prevHeightRef = useRef(0);
  const reducedMotionRef = useRef(
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return undefined;
    const onChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useLayoutEffect(() => {
    const outer = contentOuterRef.current;
    if (!outer) return;

    gsap.killTweensOf(outer);
    const dur = reducedMotionRef.current ? 0 : 0.45;

    if (isOpen) {
      gsap.set(outer, { overflow: "hidden", height: "auto" });
      const targetHeight = outer.scrollHeight;
      prevHeightRef.current = targetHeight;
      gsap.set(outer, { height: 0 });
      gsap.fromTo(
        outer,
        { height: 0 },
        {
          height: targetHeight,
          duration: dur,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(outer, { height: "auto", overflow: "visible" });
          },
        }
      );
    } else {
      gsap.set(outer, { overflow: "hidden" });
      gsap.fromTo(
        outer,
        { height: prevHeightRef.current || outer.scrollHeight },
        { height: 0, duration: dur, ease: "power3.out" }
      );
    }
  }, [isOpen]);

  return (
    <div ref={innerRef} className="opacity-0">
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={(e) => {
          if (!e.target.closest("a, button, input, textarea, select")) {
            onToggle();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        className={`cursor-pointer rounded-2xl bg-[#121212] border px-6 py-5 group transition-all duration-300 ${
          isOpen
            ? "border-[#F16B0D]/60 shadow-[0_12px_36px_rgba(241,107,13,0.12)]"
            : "border-white/12 hover:border-white/25"
        }`}
      >
        <div className="flex items-center justify-between gap-5 w-full">
          <div className="flex items-baseline gap-4 min-w-0">
            <span className="text-xs font-mono tracking-widest text-[#F16B0D] shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[1.3vw] font-normal text-white max-[1025px]:text-lg">
              {item.question}
            </span>
          </div>

          <div className="relative shrink-0 size-11 rounded-full overflow-hidden flex items-center justify-center border border-white/20">
            <span className="absolute h-[2px] z-[2] w-3.5 rounded-full bg-white" />
            <span
              className={`absolute h-[2px] z-[2] w-3.5 rounded-full bg-white transition-transform duration-300 ease-out ${
                isOpen ? "rotate-0" : "rotate-90"
              }`}
            />
            <div
              className={`absolute inset-0 w-full h-full bg-linear-to-r from-[#F16B0D] to-[#E61416] group-hover:scale-100 ease-in-out origin-center rounded-full duration-300 ${
                isOpen ? "scale-100" : "scale-0"
              }`}
            />
          </div>
        </div>

        <div
          ref={contentOuterRef}
          style={{ height: isOpen ? "auto" : 0, overflow: isOpen ? "visible" : "hidden" }}
        >
          <div className="pt-4 pl-8 flex gap-4">
            <div className="w-[2px] shrink-0 rounded-full bg-linear-to-b from-[#F16B0D] to-transparent" />
            <p className="text-sm md:text-base leading-[1.65] text-white/75">{item.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const itemRefs = useRef([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { openModal } = useGetInTouchModal();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = window.requestAnimationFrame(() => setReducedMotion(mq.matches));
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      window.cancelAnimationFrame(frame);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean);
    if (reducedMotion) {
      gsap.set(nodes, { opacity: 1, y: 0 });
      return undefined;
    }

    const tweens = nodes.map((node) =>
      gsap.fromTo(
        node,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      )
    );

    return () => {
      tweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, [reducedMotion]);

  return (
    <section
      id="faq"
      className="relative w-full py-[9vw] px-[4vw] bg-[#070707] text-white max-[1025px]:px-[5vw] max-md:py-16 overflow-x-clip"
    >
      <div className="grid grid-cols-[0.42fr_0.58fr] gap-[4vw] max-[1025px]:grid-cols-1 max-[1025px]:gap-10 items-start">
        <div className="sticky top-[14vh] max-[1025px]:static">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
            Clarity &amp; Process
          </p>
          <CopyText stagger={0.015}>
            <h2 className="text-[4vw] max-[1025px]:text-[6.2vw] max-md:text-[8.5vw] leading-[1.1] font-normal">
              Frequently Asked Questions
            </h2>
          </CopyText>
          <p className="text-sm md:text-base text-white/65 mt-4 leading-relaxed max-w-md">
            Everything you need to know about architecture, delivery timelines, custom automation,
            and starting a project together.
          </p>

          <div className="mt-8 rounded-2xl bg-[#121212] border border-white/15 p-6 max-w-md">
            <p className="text-base text-white font-normal mb-4">
              Have a specific architecture or automation project in mind?
            </p>
            <DotButton
              btnText="Get in Touch"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                openModal();
              }}
              bgColor="#F16B0D"
              dotColor="#ffffff"
              textColor="#ffffff"
              hoverTextColor="#111111"
              textClassName="font-normal text-[1.05vw] max-[1025px]:text-sm"
            />
          </div>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, idx) => (
            <FAQCard
              key={item.question}
              item={item}
              index={idx}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
              innerRef={(el) => {
                itemRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
