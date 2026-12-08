"use client";

import React, { useEffect, useState } from "react";
import { Save, Truck } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";

export default function PathaoConfigPage() {
  const { showToast } = useStore();
  const [config, setConfig] = useState({
    enabled: true,
    clientId: "",
    clientSecret: "",
    username: "",
    password: "",
    storeId: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.courier_config?.pathao) {
          setConfig(d.settings.courier_config.pathao);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const cur = await fetch("/api/settings").then((r) => r.json()).catch(() => ({ settings: {} }));
    const nextCourier = { ...(cur.settings?.courier_config || {}), pathao: config };
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "courier_config", value: nextCourier }),
    });
    if (res.ok) {
      setSaved(true);
      showToast("Pathao settings saved!");
    }
  };

  return (
    <AdminShell>
      <div className="max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Truck className="w-6 h-6 text-red-600" />
          <div>
            <h1 className="text-2xl font-extrabold">Pathao Courier Configuration</h1>
            <p className="text-xs text-neutral-500">Configure Pathao Merchant API credentials and Store ID.</p>
          </div>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            Pathao credentials saved!
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 space-y-4 text-sm">
          <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-200 dark:border-zinc-700">
            <span className="font-bold">Enable Pathao Integration</span>
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
              className="w-4 h-4 accent-red-600"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input placeholder="Client ID" value={config.clientId} onChange={(e) => setConfig({ ...config, clientId: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
            <input type="password" placeholder="Client Secret" value={config.clientSecret} onChange={(e) => setConfig({ ...config, clientSecret: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
            <input placeholder="Merchant Username" value={config.username} onChange={(e) => setConfig({ ...config, username: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
            <input type="password" placeholder="Merchant Password" value={config.password} onChange={(e) => setConfig({ ...config, password: e.target.value })} className="px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
          </div>
          <input placeholder="Pathao Store ID" value={config.storeId} onChange={(e) => setConfig({ ...config, storeId: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent" />
          <button type="submit" className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0a0a0a] text-white font-bold text-xs">
            <Save className="w-3.5 h-3.5" /> Save Pathao Settings
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
