import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "../../lib/utils";

const SLICES = 16;
const CAMERA = 1.6;
const MAX_WIDTH = 55;

function arc(bend) {
  return (CAMERA - 1 + Math.cos(bend)) / (2 * CAMERA * Math.sin(bend));
}

function measure(width, height, tile, aspect, gap, bend) {
  const h = Math.min((tile / 100) * height, ((MAX_WIDTH / 100) * width) / aspect);
  const radius = width * arc(bend);
  if (!(h > 0) || !(radius > 0)) {
    return { columns: 2, sweep: 0, unit: 0, limit: 0, pitch: 0 };
  }
  const deg = (rad) => (rad * 180) / Math.PI;
  const unit = deg(h / radius);
  const pitch = (aspect + gap / 100) * unit;
  const limit = deg(bend) + (aspect * unit) / 2;
  const columns = Math.min(60, Math.max(2, Math.ceil((2 * limit) / pitch)));
  const round = (n) => +n.toFixed(4);
  const sweep = round((columns * pitch) / 2);
  return {
    columns,
    sweep,
    unit: round(unit),
    limit: round(Math.min(sweep, limit)),
    pitch: round(pitch),
  };
}

export function TiltedGridHero({
  images = [],
  scrollProgressRef,
  onActiveIndexChange,
  speed = 4,
  tileHeight = 34,
  aspectRatio = 16 / 10,
  gap = 7,
  axis = 54,
  curve = 78,
  fade = 14,
  children,
  className,
  style,
  ...props
}) {
  const ref = useRef(null);
  const tileRefs = useRef([]);
  const tileVirtualIdxRef = useRef([]);
  const activeIdxRef = useRef(0);
  const currentPosRef = useRef(0);

  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const orbit = `tgh-o-${id}`;
  const tileClass = `tgh-t-${id}`;
  const bend = (Math.min(85, Math.max(5, curve)) * Math.PI) / 180;

  const [layout, setLayout] = useState(null);
  const [shown, setShown] = useState({});

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const next = measure(width, height, tileHeight, aspectRatio, gap, bend);
      setLayout((prev) =>
        prev?.columns === next.columns &&
        prev.sweep === next.sweep &&
        prev.unit === next.unit
          ? prev
          : next
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tileHeight, aspectRatio, gap, bend]);

  useEffect(() => {
    for (const item of images) {
      if (item?.src) {
        const pre = new Image();
        pre.src = item.src;
      }
    }
  }, [images]);

  const { columns, sweep, unit, limit, pitch } = useMemo(
    () => layout ?? measure(1200, 560, tileHeight, aspectRatio, gap, bend),
    [layout, tileHeight, aspectRatio, gap, bend]
  );

  const r = 100 * arc(bend);
  const radius = `${+r.toFixed(3)}cqw`;
  const turn = (deg) =>
    `translateZ(${radius}) rotateY(${+deg.toFixed(4)}deg) translateZ(-${radius})`;

  const isScrollDriven = Boolean(scrollProgressRef);

  // Scroll-driven RAF loop updates 3D cylinder transforms directly on tile DOM nodes
  useEffect(() => {
    if (!isScrollDriven || !layout || images.length === 0 || pitch === 0) return undefined;

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const maxIndex = Math.max(images.length - 1, 1);
    let rafId = null;

    tileVirtualIdxRef.current = new Array(columns).fill(null);

    const syncTiles = (pos) => {
      const n = images.length;
      for (let t = 0; t < columns; t += 1) {
        const tileEl = tileRefs.current[t];
        if (!tileEl) continue;

        const k = Math.round((pos - t) / columns);
        const virtualIdx = t + k * columns;
        const rel = virtualIdx - pos;
        const angle = -rel * pitch;
        const isVisible = Math.abs(angle) <= limit;

        tileEl.style.transform = turn(angle);
        tileEl.style.visibility = isVisible ? "visible" : "hidden";

        if (tileVirtualIdxRef.current[t] !== virtualIdx) {
          tileVirtualIdxRef.current[t] = virtualIdx;
          const imgIdx = ((virtualIdx % n) + n) % n;
          const item = images[imgIdx];
          if (item?.src) {
            const imgs = tileEl.querySelectorAll("img");
            for (let s = 0; s < imgs.length; s += 1) {
              if (imgs[s].getAttribute("src") !== item.src) {
                imgs[s].setAttribute("src", item.src);
              }
            }
          }
        }
      }

      const centered = Math.max(0, Math.min(n - 1, Math.round(pos)));
      if (centered !== activeIdxRef.current) {
        activeIdxRef.current = centered;
        onActiveIndexChange?.(centered);
      }
    };

    const tick = () => {
      const targetPos = Math.max(0, Math.min(1, scrollProgressRef.current ?? 0)) * maxIndex;
      if (prefersReducedMotion) {
        currentPosRef.current = targetPos;
      } else {
        currentPosRef.current += (targetPos - currentPosRef.current) * 0.14;
      }
      syncTiles(currentPosRef.current);
      rafId = requestAnimationFrame(tick);
    };

    syncTiles(currentPosRef.current);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, [isScrollDriven, layout, columns, pitch, limit, radius, images, scrollProgressRef, onActiveIndexChange]);

  const u = (n) =>
    `calc(${+n.toFixed(4)} * min(${tileHeight}cqh, ${+(
      MAX_WIDTH / aspectRatio
    ).toFixed(4)}cqw))`;

  const hide = +(((sweep - limit) / (2 * sweep || 1)) * 100).toFixed(4);
  const css = isScrollDriven
    ? ""
    : `@keyframes ${orbit}{` +
      `from{transform:${turn(-sweep)}}to{transform:${turn(sweep)}}` +
      `0%,${hide}%,${100 - hide}%,100%{visibility:hidden}` +
      `${hide + 0.001}%,${100 - hide - 0.001}%{visibility:visible}}` +
      `@media(prefers-reduced-motion:reduce){.${tileClass}{animation-play-state:paused}}`;

  const share = aspectRatio / SLICES;
  const duration = columns * speed;
  const mask = `linear-gradient(90deg,transparent,#000 ${fade}%,#000 ${100 - fade}%,transparent)`;

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      {...props}
      style={{ containerType: "size", ...style }}
    >
      {css ? <style>{css}</style> : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: layout ? 1 : 0,
          perspective: `${+(r * CAMERA).toFixed(3)}cqw`,
          perspectiveOrigin: `50% ${axis}%`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {Array.from({ length: columns }, (_, t) => {
          const first = columns - 1 - t;
          const img = images[(shown[t] ?? (isScrollDriven ? t : first)) % Math.max(images.length, 1)];
          return (
            <div
              key={t}
              ref={(el) => {
                tileRefs.current[t] = el;
              }}
              className={cn(tileClass, "absolute will-change-transform")}
              style={{
                left: `calc(50% - ${u(aspectRatio / 2)})`,
                top: `calc(${axis}% - ${u(0.5)})`,
                width: u(aspectRatio),
                height: u(1),
                transformStyle: "preserve-3d",
                ...(isScrollDriven
                  ? {}
                  : { animation: `${orbit} ${duration}s linear ${-t * speed}s infinite` }),
              }}
              onAnimationIteration={
                isScrollDriven
                  ? undefined
                  : (e) => {
                      const lap = Math.round(e.elapsedTime / duration);
                      setShown((prev) => {
                        const next = lap * columns + first;
                        return prev[t] === next ? prev : { ...prev, [t]: next };
                      });
                    }
              }
            >
              {Array.from({ length: SLICES }, (_, k) => (
                <div
                  key={k}
                  className={cn(
                    "absolute top-0 overflow-hidden bg-[#161616]",
                    k === 0 && "rounded-l-lg",
                    k === SLICES - 1 && "rounded-r-lg"
                  )}
                  style={{
                    left: u((aspectRatio - share) / 2),
                    width: k === SLICES - 1 ? u(share) : `calc(${u(share)} + 1px)`,
                    height: u(1),
                    transform: turn((aspectRatio / 2 - (k + 0.5) * share) * unit),
                  }}
                >
                  {img ? (
                    <img
                      src={img.src}
                      alt={k === 0 ? img.alt ?? "" : ""}
                      draggable={false}
                      className="absolute top-0 max-w-none object-cover"
                      style={{
                        left: u(-k * share),
                        width: u(aspectRatio),
                        height: u(1),
                      }}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {children}
    </div>
  );
}

export default TiltedGridHero;
