"use client";

import { useEffect, useState } from "react";
import { Eye, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminHeaderBuilderPage() {
  const [config, setConfig] = useState({
    rowHeight: 64,
    horizontalPadding: 16,
    showSearch: true,
    showWishlist: true,
    showCart: true,
    showThemeToggle: true,
    sticky: true,
    searchPlaceholder: "Search cosmetics, skincare, baby care...",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.header_config) {
          setConfig((prev) => ({ ...prev, ...d.settings.header_config }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "header_config", value: config }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Header Builder</h1>
            <p className="text-xs text-neutral-500">Customize storefront header appearance and behavior.</p>
          </div>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-bold"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Header configuration saved!
          </div>
        )}

        {/* Live Preview */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs text-neutral-500 font-semibold">
            <Eye className="w-4 h-4" /> Live Preview — Real-time header preview
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
            <div
              className="flex items-center justify-between border-b border-neutral-100"
              style={{ height: `${config.rowHeight}px`, padding: `0 ${config.horizontalPadding}px` }}
            >
              <img src="/logo.png" alt="Rudro Traders" className="h-8 object-contain" />
              {config.showSearch && (
                <div className="w-64 h-9 rounded-xl bg-neutral-100 px-3 flex items-center text-xs text-neutral-400">
                  {config.searchPlaceholder}
                </div>
              )}
              <div className="flex items-center gap-2">
                {config.showWishlist && <div className="w-8 h-8 rounded-xl bg-neutral-100" />}
                {config.showCart && <div className="w-8 h-8 rounded-xl bg-neutral-100" />}
              </div>
            </div>
            <div className="h-10 flex items-center justify-center gap-6 text-xs font-semibold text-neutral-600">
              <span className="px-3 py-1 rounded-full bg-[#0a0a0a] text-white">Home</span>
              <span>Shop</span>
              <span>Categories</span>
              <span>Track Order</span>
              <span>Wishlist</span>
            </div>
          </div>
        </div>

        {/* Sliders & Toggles matching wm-header-builder.png */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-5">
          <h2 className="font-bold text-sm text-[#0a0a0a]">Row 1 Layout &amp; Style</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-neutral-600 mb-1">
                <span>ROW HEIGHT</span>
                <span>{config.rowHeight}px</span>
              </div>
              <input
                type="range"
                min={48}
                max={96}
                value={config.rowHeight}
                onChange={(e) => setConfig({ ...config, rowHeight: Number(e.target.value) })}
                className="w-full accent-[#0a0a0a]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-neutral-600 mb-1">
                <span>HORIZONTAL PADDING</span>
                <span>{config.horizontalPadding}px</span>
              </div>
              <input
                type="range"
                min={8}
                max={40}
                value={config.horizontalPadding}
                onChange={(e) => setConfig({ ...config, horizontalPadding: Number(e.target.value) })}
                className="w-full accent-[#0a0a0a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1">
                Search Placeholder
              </label>
              <input
                value={config.searchPlaceholder}
                onChange={(e) => setConfig({ ...config, searchPlaceholder: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
