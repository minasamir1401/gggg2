import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

const ROTATE_STEP = 6;
const Y_STEP = 18;
const OVERLAP = 0.58;
const HOVER_SCALE = 1.08;
const HOVER_LIFT = 16;

export function ArchGallery({
  items = [],
  cardWidth = 210,
  cardHeight = 275,
  cornerRadius = 18,
  activeIndex,
  onSelect,
  className = "",
}) {
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const total = items.length;
  if (total === 0) return null;

  const mid = (total - 1) / 2;
  const naturalStageWidth = cardWidth + Math.abs(mid) * 2 * cardWidth * OVERLAP + cardWidth * 0.25;
  const scaleFactor =
    containerWidth > 0 && naturalStageWidth > containerWidth
      ? Math.max(0.42, (containerWidth - 16) / naturalStageWidth)
      : 1;

  const effectiveWidth = Math.round(cardWidth * scaleFactor);
  const effectiveHeight = Math.round(cardHeight * scaleFactor);
  const effectiveYStep = Y_STEP * scaleFactor;
  const stageWidth =
    effectiveWidth + Math.abs(mid) * 2 * effectiveWidth * OVERLAP + effectiveWidth * 0.2;
  const stageHeight = effectiveHeight + Math.abs(mid) * effectiveYStep + 54;

  const highlighted = hovered ?? activeIndex ?? Math.floor(total / 2);

  return (
    <div
      ref={containerRef}
      className={cn("flex w-full items-center justify-center py-8", className)}
      role="group"
      aria-label="Project archive gallery"
    >
      <div className="relative" style={{ width: stageWidth, height: stageHeight }}>
        {items.map((entry, index) => {
          const offset = index - mid;
          const rotate = offset * ROTATE_STEP;
          const translateY = Math.abs(offset) * effectiveYStep;
          const translateX = offset * effectiveWidth * OVERLAP;
          const baseZ = total - Math.abs(offset);
          const isActive = hovered === index || (hovered === null && activeIndex === index);

          const cardStyle = {
            position: "absolute",
            left: "50%",
            top: "50%",
            width: effectiveWidth,
            height: effectiveHeight,
            marginLeft: -effectiveWidth / 2,
            marginTop: -effectiveHeight / 2,
            borderRadius: Math.round(cornerRadius * scaleFactor),
            overflow: "hidden",
            transformOrigin: "center center",
            transform: isActive
              ? `translate(${translateX}px, ${translateY - HOVER_LIFT}px) rotate(0deg) scale(${HOVER_SCALE})`
              : `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(1)`,
            zIndex: isActive ? total + 2 : baseZ,
            transition:
              "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), border-color 280ms ease, box-shadow 280ms ease",
            boxShadow: isActive
              ? "0 22px 48px rgba(241, 107, 13, 0.30), 0 8px 20px rgba(0, 0, 0, 0.65)"
              : "0 14px 30px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.35)",
            border: isActive
              ? "1px solid #F16B0D"
              : "1px solid rgba(255, 255, 255, 0.16)",
            cursor: "pointer",
            backgroundColor: "#161616",
          };

          return (
            <div
              key={`${entry.title || entry.image.src}-${index}`}
              style={cardStyle}
              onMouseEnter={() => {
                setHovered(index);
                onSelect?.(index);
              }}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => {
                setHovered(index);
                onSelect?.(index);
              }}
              onBlur={() => setHovered(null)}
              onClick={() => {
                onSelect?.(index);
                if (entry.liveUrl && hovered === index && activeIndex === index) {
                  window.open(entry.liveUrl, "_blank", "noopener,noreferrer");
                }
              }}
              tabIndex={0}
              aria-label={entry.title || entry.image.alt || `Project ${index + 1}`}
            >
              <img
                src={entry.image.src}
                alt={entry.image.alt || entry.title || ""}
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent transition-opacity duration-300 ${
                  highlighted === index ? "opacity-100" : "opacity-65"
                }`}
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                <div className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-wider text-[#F16B0D]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="truncate text-sm font-medium leading-tight">{entry.title}</p>
                </div>
                {entry.liveUrl ? (
                  <a
                    href={entry.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${entry.title}`}
                    className={`shrink-0 size-7 rounded-full flex items-center justify-center border transition-colors ${
                      isActive
                        ? "bg-linear-to-r from-[#F16B0D] to-[#E61416] border-transparent text-white"
                        : "bg-black/50 border-white/25 text-white/80 hover:text-white"
                    }`}
                  >
                    <ArrowUpRight size={13} />
                  </a>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ArchGallery;
