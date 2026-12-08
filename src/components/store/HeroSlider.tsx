"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/lib/theme-defaults";

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[index] || slides[0];
  if (!current) return null;

  return (
    <section
      className="relative overflow-hidden w-full transition-colors duration-500"
      style={{ backgroundColor: current.bgColor || "#FFF7FA" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-12 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[400px] md:min-h-[460px]">
        <div className="md:col-span-7 space-y-5">
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08]"
            style={{ color: current.textColor || "#1E293B" }}
          >
            {current.title}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-neutral-700 max-w-lg leading-relaxed">
            {current.subtitle}
          </p>
          <div className="pt-2">
            <Link
              href={current.ctaLink || "/shop"}
              className="inline-flex items-center justify-center px-6 py-3 text-white text-sm font-bold shadow-md transition"
              style={{
                backgroundColor: "var(--brand-primary, #0f172a)",
                borderRadius: "var(--btn-radius, 12px)",
              }}
            >
              {current.ctaText || "Shop Now"}
            </Link>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 bg-white">
            <img
              src={current.imageUrl}
              alt={current.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Left / Right Circular Arrows (matching kothakoli.com.bd) */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-[#0a0a0a] transition"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-[#0a0a0a] transition"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Pill Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id || idx}
                onClick={() => setIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === index ? "w-6 bg-[#0a0a0a]" : "w-1.5 bg-[#0a0a0a]/30"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
