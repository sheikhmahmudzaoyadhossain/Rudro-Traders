"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { ShippingZone } from "@/lib/supabase/types";

export default function AdminShippingPage() {
  const [zones, setZones] = useState<ShippingZone[]>([]);
  const [name, setName] = useState("");
  const [charge, setCharge] = useState("100");
  const [days, setDays] = useState("2-3 Days");

  const load = () => {
    fetch("/api/shipping-zones")
      .then((r) => r.json())
      .then((d) => setZones(d.zones ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/shipping-zones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, charge: Number(charge), estimated_days: days }),
    });
    if (res.ok) {
      setName("");
      load();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#1E293B]">Shipping Zones</h1>

        <form onSubmit={handleAdd} className="bg-white p-5 rounded-2xl border border-pink-100 grid grid-cols-1 sm:grid-cols-4 gap-3 text-sm">
          <input required placeholder="Zone Name" value={name} onChange={(e) => setName(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input required type="number" placeholder="Charge ৳" value={charge} onChange={(e) => setCharge(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input placeholder="Est. Days" value={days} onChange={(e) => setDays(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#C8105B] text-white font-bold text-xs">
            Add Shipping Zone
          </button>
        </form>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Zone</th>
                <th className="p-3.5">Delivery Charge</th>
                <th className="p-3.5">Estimated Delivery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {zones.map((z) => (
                <tr key={z.id}>
                  <td className="p-3.5 font-bold">{z.name}</td>
                  <td className="p-3.5 font-extrabold text-[#C8105B]">{formatBDT(z.charge)}</td>
                  <td className="p-3.5 text-slate-500">{z.estimated_days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
