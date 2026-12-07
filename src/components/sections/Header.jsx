import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import DotButton from "../ui/DotButton";
import BrandWordmark from "../ui/BrandWordmark";
import { useGetInTouchModal } from "../../context/GetInTouchContext";

export default function Header() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const { openModal } = useGetInTouchModal();
  const headerRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const hiddenRef = useRef(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastHero(y > 0.4 * window.innerHeight);

      if (!reducedMotionRef.current && headerRef.current) {
        const delta = y - lastScrollYRef.current;
        if (delta > 0 && y > 0 && !hiddenRef.current) {
          hiddenRef.current = true;
          gsap.to(headerRef.current, { yPercent: -100, duration: 0.5, ease: "power3.out" });
        } else if (delta < 0 && hiddenRef.current) {
          hiddenRef.current = false;
          gsap.to(headerRef.current, { yPercent: 0, duration: 0.5, ease: "power3.out" });
        }
      }
      lastScrollYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      id="header"
      className={`w-full h-fit py-[1.5vw] flex items-center justify-between px-[4vw] fixed top-0 left-0 right-0 z-[99] opacity-0 transition-[backdrop-filter] duration-500 ease-out max-[1025px]:py-[3vw] max-[1025px]:px-[5vw] max-md:py-4 ${
        scrolledPastHero ? "backdrop-blur-lg" : "backdrop-blur-none"
      }`}
    >
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        aria-label="Back to top"
      >
        <BrandWordmark className="w-[12vw] max-[1025px]:w-[25vw] max-md:w-[34vw]" />
      </a>

      <DotButton
        btnText="Get in Touch"
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          openModal();
        }}
        className="border border-white/20"
        textClassName="font-normal text-[1.15vw] max-[1025px]:text-[3vw] max-md:text-[4.2vw]"
        bgColor="#ffffff"
        dotColor="#070707"
        hoverTextColor="#ffffff"
        textColor="#111111"
      />
    </header>
  );
}
