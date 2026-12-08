"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminSettingsPage() {
  const [storeInfo, setStoreInfo] = useState({
    brandName: "Rudro Traders",
    tagline: "COSMETICS • SKINCARE • BABY CARE",
    phone: "+880 1700-000000",
    whatsapp: "8801700000000",
    email: "support@rudrotraders.com",
    address: "House 12, Road 4, Dhanmondi, Dhaka 1205, Bangladesh",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.store_info) {
          setStoreInfo((prev) => ({ ...prev, ...d.settings.store_info }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "store_info", value: storeInfo }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <AdminShell>
      <div className="max-w-2xl space-y-6">
        <h1 className="text-2xl font-extrabold text-[#1E293B]">Site Settings</h1>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Store settings saved to Supabase!
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl border border-pink-100 space-y-4 text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Brand Name</label>
            <input value={storeInfo.brandName} onChange={(e) => setStoreInfo({ ...storeInfo, brandName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Tagline</label>
            <input value={storeInfo.tagline} onChange={(e) => setStoreInfo({ ...storeInfo, tagline: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Phone</label>
              <input value={storeInfo.phone} onChange={(e) => setStoreInfo({ ...storeInfo, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">WhatsApp Number</label>
              <input value={storeInfo.whatsapp} onChange={(e) => setStoreInfo({ ...storeInfo, whatsapp: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Support Email</label>
            <input value={storeInfo.email} onChange={(e) => setStoreInfo({ ...storeInfo, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Store Address</label>
            <textarea rows={2} value={storeInfo.address} onChange={(e) => setStoreInfo({ ...storeInfo, address: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200" />
          </div>
          <button type="submit" className="px-6 py-3 rounded-xl bg-[#C8105B] text-white font-bold text-sm">
            Save Settings
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
