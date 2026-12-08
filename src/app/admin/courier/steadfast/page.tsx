"use client";

import React, { useEffect, useState } from "react";
import { Save, Truck } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";

export default function SteadfastConfigPage() {
  const { showToast } = useStore();
  const [config, setConfig] = useState({ enabled: true, apiKey: "", secretKey: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.courier_config?.steadfast) {
          setConfig(d.settings.courier_config.steadfast);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const cur = await fetch("/api/settings").then((r) => r.json()).catch(() => ({ settings: {} }));
    const nextCourier = { ...(cur.settings?.courier_config || {}), steadfast: config };
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "courier_config", value: nextCourier }),
    });
    if (res.ok) {
      setSaved(true);
      showToast("Steadfast settings saved!");
    }
  };

  return (
    <AdminShell>
      <div className="max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-indigo-600" />
          <div>
            <h1 className="text-2xl font-extrabold">Steadfast Courier Configuration</h1>
            <p className="text-xs text-neutral-500">Connect your Steadfast API credentials for 1-click parcel booking.</p>
          </div>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Steadfast credentials saved!
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 space-y-4 text-sm">
          <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-200 dark:border-zinc-700">
            <span className="font-bold">Enable Steadfast Integration</span>
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
              className="w-4 h-4 accent-indigo-600"
            />
          </label>
          <div>
            <label className="block text-xs font-bold text-neutral-500 mb-1">API Key</label>
            <input
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              placeholder="Enter Steadfast Api-Key"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-500 mb-1">Secret Key</label>
            <input
              type="password"
              value={config.secretKey}
              onChange={(e) => setConfig({ ...config, secretKey: e.target.value })}
              placeholder="Enter Steadfast Secret-Key"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
            />
          </div>
          <button type="submit" className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0a0a0a] text-white font-bold text-xs">
            <Save className="w-3.5 h-3.5" /> Save Steadfast Settings
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
