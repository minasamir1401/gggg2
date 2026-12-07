import React from "react";

export default function BrandWordmark({ className = "w-[12vw]" }) {
  return (
    <svg
      viewBox="0 0 360 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`block h-auto select-none ${className}`}
      role="img"
      aria-label="Mina Samir"
    >
      <text
        x="0"
        y="46"
        fontFamily="Host Grotesk, sans-serif"
        fontSize="48"
        fontWeight="400"
        letterSpacing="-0.03em"
      >
        <tspan fill="#FFFFFF">MINA</tspan>
        <tspan fill="#9A9A9A">SAMIR</tspan>
      </text>
    </svg>
  );
}
