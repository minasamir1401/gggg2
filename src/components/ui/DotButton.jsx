import React, { useEffect, useRef, useState } from "react";

export default function DotButton({
  btnText = "",
  href = "#",
  className = "",
  textClassName = "",
  bgColor = "#ff6b00",
  textColor = "#ffffff",
  hoverTextColor = "#ff6b00",
  dotColor = "#ffffff",
  asButton = false,
  type = "button",
  disabled = false,
  ...rest
}) {
  const charsRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const tapTimerRef = useRef(null);

  useEffect(() => {
    const container = charsRef.current;
    if (!container) return;
    const text = btnText || "";
    container.innerHTML = "";
    [...text].forEach((char, idx) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.transitionDelay = reducedMotion ? "0s" : `${0.01 * idx}s`;
      if (char === " ") {
        span.style.whiteSpace = "pre";
      }
      span.style.display = "inline-block";
      span.style.position = "relative";
      span.style.textShadow = "0px 1.3em currentColor";
      span.style.transform = hovered
        ? "translateY(-1.3em) rotate(0.001deg)"
        : "translateY(0em) rotate(0.001deg)";
      span.style.transition = reducedMotion
        ? "none"
        : "transform 0.6s cubic-bezier(0.625, 0.05, 0, 1), color 0.6s cubic-bezier(0.625, 0.05, 0, 1)";
      span.style.willChange = "transform";
      container.appendChild(span);
    });
  }, [btnText, reducedMotion]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return undefined;
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => () => {
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
  }, []);

  const rollIn = () => {
    const container = charsRef.current;
    if (container) {
      Array.from(container.children).forEach((span) => {
        span.style.transform = "translateY(-1.3em) rotate(0.001deg)";
      });
    }
    setHovered(true);
  };

  const rollOut = () => {
    const container = charsRef.current;
    if (container) {
      Array.from(container.children).forEach((span) => {
        span.style.transform = "translateY(0em) rotate(0.001deg)";
      });
    }
    setHovered(false);
  };

  const sharedClassName = `group relative flex w-fit items-center justify-center gap-[0.9vw] h-[3.5vw] px-[2vw] rounded-full overflow-hidden whitespace-nowrap no-underline font-medium text-[1.5vw] transition-colors border border-white/20 duration-500 motion-reduce:transition-none cursor-pointer max-[1025px]:gap-[1.6vw] max-[1025px]:h-[8vw] max-[1025px]:px-[3.5vw] max-[1025px]:text-[3vw] max-[1025px]:font-normal max-md:gap-[2.4vw] max-md:h-[12vw] max-md:px-[5vw] max-md:text-[4.2vw] disabled:opacity-70 disabled:cursor-not-allowed ${className}`;

  const sharedProps = {
    ...rest,
    onMouseEnter: (e) => {
      rest.onMouseEnter?.(e);
      if (!isMobile) rollIn();
    },
    onMouseLeave: (e) => {
      rest.onMouseLeave?.(e);
      if (!isMobile) rollOut();
    },
    onPointerDown: (e) => {
      rest.onPointerDown?.(e);
      if (isMobile && e.pointerType !== "mouse") {
        if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
        rollIn();
        tapTimerRef.current = window.setTimeout(() => {
          rollOut();
          tapTimerRef.current = null;
        }, 1000);
      }
    },
    className: sharedClassName,
    style: {
      background: bgColor,
      color: hovered ? hoverTextColor : textColor,
      ...rest.style,
    },
  };

  const content = (
    <>
      <span
        aria-hidden="true"
        className="relative z-10 flex shrink-0 items-center justify-center w-[0.5vw] h-[0.5vw] max-[1025px]:w-[1.5vw] max-[1025px]:h-[1.5vw] max-md:w-[2.3vw] max-md:h-[2.3vw]"
        style={{ marginTop: "0.08em" }}
      >
        <span
          className="absolute inset-0 rounded-full transition-transform duration-400 ease-in-out motion-reduce:transition-none"
          style={{
            background: dotColor,
            transform: hovered ? "scale(120)" : "scale(1)",
            transitionTimingFunction: "cubic-bezier(0.785, 0.135, 0.15, 0.86)",
          }}
        />
      </span>
      <span aria-hidden="true" className={`invisible block h-[1.3em] leading-[1.3] ${textClassName}`}>
        {btnText}
      </span>
      <span
        className={`absolute left-1/2 top-1/2 z-20 block h-[1.3em] -translate-x-1/2 -translate-y-1/2 overflow-hidden ${textClassName}`}
        style={{ marginTop: "0.08em" }}
      >
        <span ref={charsRef} className="block leading-[1.3]" aria-hidden="false">
          {btnText}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="block shrink-0 w-[0.5vw] max-[1025px]:w-[1.5vw] max-md:w-[2.3vw]"
      />
    </>
  );

  if (asButton) {
    return (
      <button type={type} disabled={disabled} {...sharedProps}>
        {content}
      </button>
    );
  }

  return (
    <a href={href} {...sharedProps}>
      {content}
    </a>
  );
}
