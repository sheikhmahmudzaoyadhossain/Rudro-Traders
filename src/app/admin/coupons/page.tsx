"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { Coupon } from "@/lib/supabase/types";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [code, setCode] = useState("");
  const [type, setType] = useState<"percentage" | "fixed">("percentage");
  const [value, setValue] = useState("10");
  const [minOrder, setMinOrder] = useState("1000");

  const load = () => {
    fetch("/api/coupons")
      .then((r) => r.json())
      .then((d) => setCoupons(d.coupons ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        discount_type: type,
        discount_value: Number(value),
        min_order_amount: Number(minOrder),
      }),
    });
    if (res.ok) {
      setCode("");
      load();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#1E293B]">Coupons &amp; Discounts</h1>

        <form onSubmit={handleAdd} className="bg-white p-5 rounded-2xl border border-pink-100 grid grid-cols-1 sm:grid-cols-5 gap-3 text-sm">
          <input required placeholder="Code (e.g. EID20)" value={code} onChange={(e) => setCode(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-200 uppercase" />
          <select value={type} onChange={(e) => setType(e.target.value as typeof type)} className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed Amount (৳)</option>
          </select>
          <input required type="number" placeholder="Value" value={value} onChange={(e) => setValue(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input type="number" placeholder="Min Order ৳" value={minOrder} onChange={(e) => setMinOrder(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#C8105B] text-white font-bold text-xs">
            Create Coupon
          </button>
        </form>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Code</th>
                <th className="p-3.5">Discount</th>
                <th className="p-3.5">Min Order</th>
                <th className="p-3.5">Redemptions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td className="p-3.5 font-extrabold text-[#C8105B]">{c.code}</td>
                  <td className="p-3.5 font-bold">
                    {c.discount_type === "percentage" ? `${c.discount_value}%` : formatBDT(c.discount_value)}
                  </td>
                  <td className="p-3.5">{formatBDT(c.min_order_amount)}</td>
                  <td className="p-3.5">{c.used_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
