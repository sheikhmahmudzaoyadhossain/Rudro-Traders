"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Boxes, History, Sliders, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { InventoryStock } from "@/lib/supabase/types";

export default function AdminInventoryPage() {
  const [inventory, setInventory] = useState<InventoryStock[]>([]);
  const [search, setSearch] = useState("");
  const [adjustItem, setAdjustItem] = useState<InventoryStock | null>(null);
  const [changeType, setChangeType] = useState<"adjustment" | "damage" | "return" | "purchase">(
    "adjustment"
  );
  const [qtyChange, setQtyChange] = useState("");
  const [note, setNote] = useState("");
  const [threshold, setThreshold] = useState("");
  const [error, setError] = useState("");

  const loadInventory = () => {
    fetch("/api/inventory")
      .then((r) => r.json())
      .then((d) => setInventory(d.inventory ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const filtered = inventory.filter((i) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (i.product?.name || "").toLowerCase().includes(q) ||
      (i.product?.sku || "").toLowerCase().includes(q) ||
      (i.variant?.sku || "").toLowerCase().includes(q)
    );
  });

  const totalUnits = inventory.reduce((s, i) => s + i.current_stock, 0);
  const totalValue = inventory.reduce(
    (s, i) => s + i.current_stock * Number(i.product?.cost_price ?? 0),
    0
  );
  const lowCount = inventory.filter((i) => i.current_stock <= i.low_stock_threshold).length;

  const handleAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustItem) return;
    setError("");

    const rawQty = Number(qtyChange);
    const signedQty = changeType === "damage" ? -Math.abs(rawQty) : rawQty;

    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product_id: adjustItem.product_id,
        variant_id: adjustItem.variant_id,
        change_type: changeType,
        quantity_change: signedQty,
        unit_cost: adjustItem.product?.cost_price ?? 0,
        note: note || `Manual ${changeType}`,
        low_stock_threshold: threshold ? Number(threshold) : undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Adjustment failed");
      return;
    }
    setAdjustItem(null);
    setQtyChange("");
    setNote("");
    loadInventory();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1E293B]">Inventory Management</h1>
            <p className="text-xs text-slate-500">
              Real-time stock levels, low-stock thresholds, and instant audit-logged adjustments.
            </p>
          </div>
          <Link
            href="/admin/stock-history"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D8A8A] text-white text-xs font-bold"
          >
            <History className="w-4 h-4" /> View Stock History Ledger
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-pink-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Total Units in Stock</p>
              <p className="text-2xl font-extrabold text-[#1E293B] mt-1">{totalUnits}</p>
            </div>
            <Boxes className="w-7 h-7 text-[#0D8A8A]" />
          </div>
          <div className="bg-white p-4 rounded-2xl border border-pink-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Inventory Cost Value</p>
              <p className="text-2xl font-extrabold text-[#C8105B] mt-1">
                {formatBDT(totalValue)}
              </p>
            </div>
            <Boxes className="w-7 h-7 text-[#C8105B]" />
          </div>
          <div className="bg-white p-4 rounded-2xl border border-pink-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Low / Out of Stock</p>
              <p className="text-2xl font-extrabold text-amber-600 mt-1">{lowCount}</p>
            </div>
            <AlertTriangle className="w-7 h-7 text-amber-500" />
          </div>
        </div>

        <div className="flex justify-between items-center">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full max-w-sm px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Product / Variant</th>
                <th className="p-3.5">SKU</th>
                <th className="p-3.5">Warehouse</th>
                <th className="p-3.5">Stock</th>
                <th className="p-3.5">Threshold</th>
                <th className="p-3.5">Valuation</th>
                <th className="p-3.5 text-right">Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="p-3.5">
                    <p className="font-bold text-[#1E293B]">{item.product?.name}</p>
                    {item.variant && (
                      <p className="text-xs text-[#0D8A8A] font-medium">
                        {item.variant.name}: {item.variant.value}
                      </p>
                    )}
                  </td>
                  <td className="p-3.5 font-mono text-xs">
                    {item.variant?.sku || item.product?.sku}
                  </td>
                  <td className="p-3.5 text-xs text-slate-500">{item.warehouse_location}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.current_stock === 0
                          ? "bg-red-50 text-red-700"
                          : item.current_stock <= item.low_stock_threshold
                          ? "bg-amber-50 text-amber-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {item.current_stock}
                    </span>
                  </td>
                  <td className="p-3.5 text-xs text-slate-500">{item.low_stock_threshold}</td>
                  <td className="p-3.5 font-bold">
                    {formatBDT(item.current_stock * Number(item.product?.cost_price ?? 0))}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => {
                        setAdjustItem(item);
                        setThreshold(String(item.low_stock_threshold));
                        setError("");
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF7FA] text-[#C8105B] text-xs font-bold hover:bg-pink-100"
                    >
                      <Sliders className="w-3.5 h-3.5" /> Adjust
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {adjustItem && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <form
              onSubmit={handleAdjust}
              className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-extrabold text-lg text-[#1E293B]">Adjust Stock</h2>
                  <p className="text-xs text-slate-500">{adjustItem.product?.name}</p>
                </div>
                <button type="button" onClick={() => setAdjustItem(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">
                  {error}
                </div>
              )}

              <div className="text-xs font-semibold text-slate-600">
                Current Stock: <strong className="text-[#C8105B]">{adjustItem.current_stock}</strong>
              </div>

              <div className="space-y-3 text-sm">
                <select
                  value={changeType}
                  onChange={(e) => setChangeType(e.target.value as typeof changeType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                >
                  <option value="adjustment">Manual Adjustment (+/-)</option>
                  <option value="purchase">Stock-In / Purchase (+)</option>
                  <option value="return">Customer Return (+)</option>
                  <option value="damage">Damaged / Expired (-)</option>
                </select>
                <input
                  required
                  type="number"
                  placeholder="Quantity change (e.g. 10 or -5)"
                  value={qtyChange}
                  onChange={(e) => setQtyChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  type="number"
                  placeholder="Low stock alert threshold"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  placeholder="Reason / Note (logged to immutable ledger)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#C8105B] text-white font-bold text-sm"
              >
                Save &amp; Log to Stock History
              </button>
            </form>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
