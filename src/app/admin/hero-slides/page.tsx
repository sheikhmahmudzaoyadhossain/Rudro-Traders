"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DEFAULT_HERO_SLIDES, type HeroSlide } from "@/lib/theme-defaults";

export default function AdminHeroSlidesPage() {
  const [slides, setSlides] = useState<HeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.settings?.hero_slides) && d.settings.hero_slides.length > 0) {
          setSlides(d.settings.hero_slides);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "hero_slides", value: slides }),
    });
    if (res.ok) setSaved(true);
  };

  const addSlide = () => {
    setSlides([
      ...slides,
      {
        id: `slide-${Date.now()}`,
        title: "New Beauty Collection",
        subtitle: "Explore authentic cosmetics & skincare.",
        ctaText: "Shop Now",
        ctaLink: "/shop",
        bgColor: "#FFF7FA",
        textColor: "#1E293B",
        accentColor: "#C8105B",
        imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80",
      },
    ]);
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Slider Builder</h1>
            <p className="text-xs text-neutral-500">{slides.length} slides configured for homepage</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={addSlide}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-neutral-200 bg-white text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Add Slide
            </button>
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-bold"
            >
              <Save className="w-3.5 h-3.5" /> Save Changes
            </button>
          </div>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Hero slides saved to Supabase!
          </div>
        )}

        <div className="space-y-4">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={slide.imageUrl}
                    alt=""
                    className="w-16 h-12 rounded-xl object-cover border border-neutral-200"
                  />
                  <div>
                    <p className="font-bold text-sm text-[#0a0a0a]">
                      #{idx + 1} — {slide.title}
                    </p>
                    <p className="text-xs text-neutral-500 line-clamp-1">{slide.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSlides(slides.filter((_, i) => i !== idx))}
                  className="p-2 text-neutral-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <input
                  placeholder="Headline"
                  value={slide.title}
                  onChange={(e) => {
                    const next = [...slides];
                    next[idx].title = e.target.value;
                    setSlides(next);
                  }}
                  className="px-3 py-2 rounded-xl border border-neutral-200 font-semibold"
                />
                <input
                  placeholder="CTA Button Text"
                  value={slide.ctaText}
                  onChange={(e) => {
                    const next = [...slides];
                    next[idx].ctaText = e.target.value;
                    setSlides(next);
                  }}
                  className="px-3 py-2 rounded-xl border border-neutral-200"
                />
                <input
                  placeholder="CTA Link (/shop)"
                  value={slide.ctaLink}
                  onChange={(e) => {
                    const next = [...slides];
                    next[idx].ctaLink = e.target.value;
                    setSlides(next);
                  }}
                  className="px-3 py-2 rounded-xl border border-neutral-200"
                />
                <input
                  placeholder="Image URL"
                  value={slide.imageUrl}
                  onChange={(e) => {
                    const next = [...slides];
                    next[idx].imageUrl = e.target.value;
                    setSlides(next);
                  }}
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-neutral-200"
                />
                <div className="flex items-center gap-2">
                  <span className="font-bold text-neutral-500">BG:</span>
                  <input
                    type="color"
                    value={slide.bgColor}
                    onChange={(e) => {
                      const next = [...slides];
                      next[idx].bgColor = e.target.value;
                      setSlides(next);
                    }}
                    className="w-9 h-9 rounded-lg border border-neutral-200"
                  />
                  <span className="font-mono">{slide.bgColor}</span>
                </div>
              </div>
              <input
                placeholder="Subtitle"
                value={slide.subtitle}
                onChange={(e) => {
                  const next = [...slides];
                  next[idx].subtitle = e.target.value;
                  setSlides(next);
                }}
                className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
              />
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
