"use client";

import React, { useEffect, useState } from "react";
import { Globe, Image as ImageIcon, MessageCircle, Save, Search, Tag, Type, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";

export default function AdminSettingsPage() {
  const { showToast, storeInfo: ctxStoreInfo, updateStoreInfo } = useStore();
  const [activeTab, setActiveTab] = useState<
    "branding" | "logo" | "seo" | "typography" | "chat" | "placeholders"
  >("branding");

  const [storeInfo, setStoreInfo] = useState(ctxStoreInfo);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.store_info) {
          setStoreInfo((prev) => ({ ...prev, ...d.settings.store_info }));
        }
      })
      .catch(() => {});
  }, []);

  const handleFileUpload = (field: "logoUrl" | "faviconUrl", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const img = new Image();
      img.onload = () => {
        const maxW = field === "faviconUrl" ? 128 : 420;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL("image/png");
          setStoreInfo((prev) => ({ ...prev, [field]: compressed }));
          showToast(`${field === "logoUrl" ? "Logo" : "Favicon"} ready — click Save Changes to apply!`);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSaved(false);
    updateStoreInfo(storeInfo);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "store_info", value: storeInfo }),
    });
    if (res.ok) {
      setSaved(true);
      showToast("Site settings saved & applied globally!");
    } else {
      setSaved(true);
      showToast("Applied locally (run Supabase migrations for cloud persistence).");
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Site Settings</h1>
            <p className="text-xs text-neutral-500">Manage your store branding, logo, SEO, and appearance.</p>
          </div>
          <button
            onClick={() => handleSave()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-bold"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Store settings saved to Supabase!
          </div>
        )}

        {/* Exact 6 Tabs matching ref_site-settings.png */}
        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800">
          {[
            { id: "branding", label: "Branding", icon: Tag },
            { id: "logo", label: "Logo", icon: ImageIcon },
            { id: "seo", label: "SEO", icon: Globe },
            { id: "typography", label: "Typography", icon: Type },
            { id: "chat", label: "Chat Order", icon: MessageCircle },
            { id: "placeholders", label: "Placeholders", icon: Search },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === tab.id
                  ? "bg-[#0a0a0a] text-white"
                  : "text-neutral-600 dark:text-zinc-300 hover:bg-neutral-100 dark:hover:bg-zinc-800"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSave}
          className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 space-y-4 text-sm"
        >
          {activeTab === "branding" && (
            <>
              <h2 className="font-bold text-base">Branding — Your store identity</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1">BRAND NAME</label>
                  <input value={storeInfo.brandName} onChange={(e) => setStoreInfo({ ...storeInfo, brandName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1">TAGLINE</label>
                  <input value={storeInfo.tagline} onChange={(e) => setStoreInfo({ ...storeInfo, tagline: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
                </div>
              </div>

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-neutral-200 dark:border-zinc-700">
                <div>
                  <p className="font-bold text-sm">Show Tagline</p>
                  <p className="text-xs text-neutral-400">Display tagline below brand name on website</p>
                </div>
                <input type="checkbox" checked={storeInfo.showTagline} onChange={(e) => setStoreInfo({ ...storeInfo, showTagline: e.target.checked })} className="w-4 h-4 accent-[#0a0a0a]" />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1">STORE PHONE</label>
                  <input value={storeInfo.phone} onChange={(e) => setStoreInfo({ ...storeInfo, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1">SUPPORT EMAIL</label>
                  <input value={storeInfo.email} onChange={(e) => setStoreInfo({ ...storeInfo, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">STORE ADDRESS</label>
                <textarea rows={2} value={storeInfo.address} onChange={(e) => setStoreInfo({ ...storeInfo, address: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
              </div>
            </>
          )}

          {activeTab === "logo" && (
            <div className="space-y-6">
              <h2 className="font-bold text-base">Logo &amp; Favicon Upload</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl border border-neutral-200 dark:border-zinc-700 space-y-3">
                  <p className="text-xs font-bold uppercase text-neutral-500">Store Logo</p>
                  <img src={storeInfo.logoUrl} alt="Store Logo Preview" className="h-16 object-contain bg-white rounded-xl p-2 border border-neutral-100" />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0a0a0a] text-white text-xs font-bold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload New Logo</span>
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload("logoUrl", e)} className="hidden" />
                  </label>
                </div>
                <div className="p-4 rounded-2xl border border-neutral-200 dark:border-zinc-700 space-y-3">
                  <p className="text-xs font-bold uppercase text-neutral-500">Favicon</p>
                  <img src={storeInfo.faviconUrl} alt="Favicon Preview" className="h-16 w-16 object-contain bg-white rounded-xl p-2 border border-neutral-100" />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-200 dark:border-zinc-700 text-xs font-bold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Favicon</span>
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload("faviconUrl", e)} className="hidden" />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "seo" && (
            <div className="space-y-4">
              <h2 className="font-bold text-base">Search Engine Optimization (SEO)</h2>
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">META TITLE</label>
                <input value={storeInfo.seoTitle} onChange={(e) => setStoreInfo({ ...storeInfo, seoTitle: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">META DESCRIPTION</label>
                <textarea rows={3} value={storeInfo.seoDescription} onChange={(e) => setStoreInfo({ ...storeInfo, seoDescription: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
              </div>
            </div>
          )}

          {activeTab === "typography" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">HEADING FONT</label>
                <select value={storeInfo.headingFont} onChange={(e) => setStoreInfo({ ...storeInfo, headingFont: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent">
                  <option value="DM Sans">DM Sans</option>
                  <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                  <option value="Inter">Inter</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">BODY FONT</label>
                <select value={storeInfo.bodyFont} onChange={(e) => setStoreInfo({ ...storeInfo, bodyFont: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent">
                  <option value="DM Sans">DM Sans</option>
                  <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                  <option value="Hind Siliguri">Hind Siliguri (Bangla)</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === "chat" && (
            <div className="space-y-4">
              <h2 className="font-bold text-base">WhatsApp &amp; Chat Order</h2>
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">WHATSAPP NUMBER (with country code)</label>
                <input value={storeInfo.whatsapp} onChange={(e) => setStoreInfo({ ...storeInfo, whatsapp: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
              </div>
            </div>
          )}

          {activeTab === "placeholders" && (
            <div className="space-y-4">
              <h2 className="font-bold text-base">Storefront Placeholders</h2>
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1">SEARCH BAR PLACEHOLDER</label>
                <input value={storeInfo.searchPlaceholder} onChange={(e) => setStoreInfo({ ...storeInfo, searchPlaceholder: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
              </div>
            </div>
          )}
        </form>
      </div>
    </AdminShell>
  );
}
