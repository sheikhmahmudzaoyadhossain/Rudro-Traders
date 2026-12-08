"use client";

import { useEffect, useState } from "react";
import { Check, Layout, Moon, Palette, Save, Sparkles, Sun, Type } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import { DEFAULT_APPEARANCE, type AppearanceConfig } from "@/lib/theme-defaults";

const THEME_PRESETS = [
  { id: "rudro-signature", name: "Rudro Signature", colors: ["#C8105B", "#0D8A8A", "#FFFFFF", "#D4AF37"] },
  { id: "black-white", name: "Black & White", colors: ["#0a0a0a", "#262626", "#FFFFFF", "#0a0a0a"] },
  { id: "warm-earth", name: "Warm Earth", colors: ["#8B5E1A", "#B4833E", "#FFFFFF", "#2C1E0F"] },
  { id: "ocean-blue", name: "Ocean Blue", colors: ["#0369A1", "#0EA5E9", "#FFFFFF", "#0C2D48"] },
  { id: "forest", name: "Forest", colors: ["#15803D", "#22C55E", "#FFFFFF", "#052E16"] },
  { id: "sunset", name: "Sunset", colors: ["#EA580C", "#F97316", "#FFFFFF", "#431407"] },
  { id: "royal-purple", name: "Royal Purple", colors: ["#7E22CE", "#A855F7", "#FFFFFF", "#2E1065"] },
  { id: "rose-gold", name: "Rose Gold", colors: ["#BE5B72", "#D98296", "#FFFFFF", "#3B131E"] },
  { id: "slate-modern", name: "Slate Modern", colors: ["#334155", "#64748B", "#FFFFFF", "#0F172A"] },
];

export default function AdminAppearancePage() {
  const { appearance: ctxAppearance, updateAppearance, showToast } = useStore();
  const [config, setConfig] = useState<AppearanceConfig>(ctxAppearance || DEFAULT_APPEARANCE);
  const [activeTab, setActiveTab] = useState<"light" | "dark" | "buttons" | "typography" | "layout">("light");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.appearance) {
          setConfig((prev) => ({ ...prev, ...d.settings.appearance }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaved(false);
    updateAppearance(config);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "appearance", value: config }),
    });
    setSaved(true);
    showToast(res.ok ? "Theme & Appearance applied globally!" : "Theme applied locally!");
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Appearance</h1>
            <p className="text-xs text-neutral-500">Customize your store&apos;s look and feel.</p>
          </div>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-bold shadow-sm transition"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Appearance settings saved to Supabase!
          </div>
        )}

        {/* Quick Theme Presets matching wm-appearance.png */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C8105B]" />
            <div>
              <h2 className="font-bold text-sm text-[#0a0a0a]">Quick Theme Presets</h2>
              <p className="text-xs text-neutral-500">
                Pick a preset to instantly apply a complete color palette for both light &amp; dark modes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {THEME_PRESETS.map((preset) => {
              const selected = config.preset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      preset: preset.id,
                      primaryColor: preset.colors[0],
                      brandAccent: preset.colors[0],
                      secondaryAccent: preset.colors[1],
                      backgroundColor: preset.colors[2],
                    }))
                  }
                  className={`relative p-3.5 rounded-2xl border text-left transition ${
                    selected
                      ? "border-[#0a0a0a] ring-1 ring-[#0a0a0a] bg-neutral-50"
                      : "border-neutral-200 hover:border-neutral-300 bg-white"
                  }`}
                >
                  {selected && (
                    <span className="absolute top-2.5 right-2.5 text-[#0a0a0a]">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <div className="flex items-center gap-1.5 mb-2.5">
                    {preset.colors.map((c, idx) => (
                      <span
                        key={idx}
                        className="w-6 h-6 rounded-lg border border-neutral-200"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-bold text-[#0a0a0a]">{preset.name}</p>
                  <div className="mt-2 h-1 w-full rounded-full overflow-hidden flex">
                    {preset.colors.map((c, idx) => (
                      <span key={idx} className="flex-1" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fine-Tune Tabs matching wm-appearance.png */}
        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-neutral-100 border border-neutral-200">
          {[
            { id: "light", label: "Light", icon: Sun },
            { id: "dark", label: "Dark", icon: Moon },
            { id: "buttons", label: "Buttons", icon: Palette },
            { id: "typography", label: "Typography", icon: Type },
            { id: "layout", label: "Layout", icon: Layout },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeTab === tab.id
                  ? "bg-white text-[#0a0a0a] shadow-xs"
                  : "text-neutral-600 hover:text-[#0a0a0a]"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Fine-Tune Panel */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-5">
          <div>
            <h3 className="font-bold text-sm text-[#0a0a0a]">
              Fine-Tune {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Settings
            </h3>
            <p className="text-xs text-neutral-500">
              Manually adjust individual tokens for Rudro Traders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1.5">
                Primary Action Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="w-10 h-10 rounded-lg border border-neutral-200 cursor-pointer"
                />
                <input
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-neutral-200 font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1.5">
                Brand Accent (Pink)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.brandAccent}
                  onChange={(e) => setConfig({ ...config, brandAccent: e.target.value })}
                  className="w-10 h-10 rounded-lg border border-neutral-200 cursor-pointer"
                />
                <input
                  value={config.brandAccent}
                  onChange={(e) => setConfig({ ...config, brandAccent: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-neutral-200 font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1.5">
                Secondary Accent (Teal)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.secondaryAccent}
                  onChange={(e) => setConfig({ ...config, secondaryAccent: e.target.value })}
                  className="w-10 h-10 rounded-lg border border-neutral-200 cursor-pointer"
                />
                <input
                  value={config.secondaryAccent}
                  onChange={(e) => setConfig({ ...config, secondaryAccent: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-xl border border-neutral-200 font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1.5">
                Card Border Radius
              </label>
              <select
                value={config.cardRadius}
                onChange={(e) => setConfig({ ...config, cardRadius: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold"
              >
                <option value="8px">8px (Sharp)</option>
                <option value="12px">12px (Modern)</option>
                <option value="16px">16px (Kothakoli Default)</option>
                <option value="24px">24px (Rounded)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
