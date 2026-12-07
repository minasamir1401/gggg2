import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import CopyText from "../ui/CopyText";
import { testimonialsList } from "../../data/portfolioContent";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = testimonialsList.length;
  const active = testimonialsList[activeIndex] ?? testimonialsList[0];

  const stepIndex = (direction) => {
    setActiveIndex((prev) =>
      direction === "next" ? (prev + 1) % total : (prev - 1 + total) % total
    );
  };

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#070707] text-white py-[9vw] px-[4vw] max-[1025px]:px-[5vw] max-md:py-16 overflow-x-clip"
    >
      <div className="text-center mb-[5vw] max-md:mb-10">
        <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
          Client Endorsements
        </p>
        <CopyText stagger={0.015}>
          <h2 className="text-[4.5vw] leading-[1.12] text-white max-[1025px]:text-[6.5vw] max-md:text-[8.5vw] font-normal">
            Don&apos;t Take It from Me,{" "}
            <br />
            Take It from My Clients
          </h2>
        </CopyText>
      </div>

      <div className="relative mx-auto w-full max-w-5xl rounded-3xl bg-[#121212] border border-white/15 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[380px] h-[380px] opacity-25"
          style={{
            background:
              "radial-gradient(circle at center, #F16B0D 0%, rgba(230, 20, 22, 0.3) 45%, transparent 72%)",
            filter: "blur(55px)",
          }}
        />

        <div className="relative z-[1] grid grid-cols-[0.38fr_0.62fr] max-md:grid-cols-1">
          <div className="p-8 bg-white/[0.02] border-r border-white/10 max-md:border-r-0 max-md:border-b flex flex-col justify-between gap-6">
            <div>
              <div className="size-24 rounded-2xl p-[2px] bg-linear-to-r from-[#F16B0D] to-[#E61416] overflow-hidden">
                <img
                  src={active.image}
                  alt={active.name}
                  className="w-full h-full object-cover object-top rounded-[14px]"
                />
              </div>

              <div className="flex items-center gap-1 mt-5 text-[#F16B0D]">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={15} fill="currentColor" strokeWidth={1.5} />
                ))}
              </div>

              <h3 className="text-2xl font-normal text-white mt-3">{active.name}</h3>
              <p className="text-sm text-white/65 mt-1">{active.role}</p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepIndex("prev")}
                  aria-label="Previous testimonial"
                  className="size-10 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-[#F16B0D] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => stepIndex("next")}
                  aria-label="Next testimonial"
                  className="size-10 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-[#F16B0D] transition-colors cursor-pointer"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
              <span className="text-xs font-mono tracking-widest text-white/45">
                {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="p-8 md:p-10 flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 80) stepIndex("prev");
                  else if (info.offset.x < -80) stepIndex("next");
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <span className="block text-5xl leading-none font-serif text-[#F16B0D]/40 select-none mb-2">
                  &ldquo;
                </span>
                <p className="text-lg md:text-2xl leading-[1.6] text-white/90 font-normal">
                  {active.quote}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
              {testimonialsList.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select testimonial from ${item.name}`}
                    className={`flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 border text-xs transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[#F16B0D] bg-[#F16B0D]/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/25"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-6 rounded-full object-cover object-top"
                    />
                    <span>{item.name.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
