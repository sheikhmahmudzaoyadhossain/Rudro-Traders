"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminFooterBuilderPage() {
  const [config, setConfig] = useState({
    description:
      "Rudro Traders is your trusted destination for 100% authentic Cosmetics, dermatologist-tested Skincare, and gentle Baby Care essentials delivered across Bangladesh.",
    phone: "+880 1700-000000",
    address: "House 12, Road 4, Dhanmondi, Dhaka 1205, Bangladesh",
    copyright: "2026 Rudro Traders. All rights reserved",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.footer_config) {
          setConfig((prev) => ({ ...prev, ...d.settings.footer_config }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "footer_config", value: config }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Footer Builder</h1>
            <p className="text-xs text-neutral-500">Customize your storefront footer layout, style, and content.</p>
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
            Footer settings saved!
          </div>
        )}

        <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-4 text-sm">
          <div>
            <label className="block text-xs font-bold text-neutral-600 mb-1">
              Brand Description
            </label>
            <textarea
              rows={3}
              value={config.description}
              onChange={(e) => setConfig({ ...config, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1">Contact Phone</label>
              <input
                value={config.phone}
                onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-1">Copyright Text</label>
              <input
                value={config.copyright}
                onChange={(e) => setConfig({ ...config, copyright: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-600 mb-1">Store Address</label>
            <input
              value={config.address}
              onChange={(e) => setConfig({ ...config, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
            />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
