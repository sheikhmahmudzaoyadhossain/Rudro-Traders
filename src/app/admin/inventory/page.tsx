"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, Boxes, Download, Search, Sliders, TrendingUp, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { InventoryStock, StockHistoryEntry } from "@/lib/supabase/types";

export default function AdminInventoryPage() {
  const [inventory, setInventory] = useState<InventoryStock[]>([]);
  const [history, setHistory] = useState<StockHistoryEntry[]>([]);
  const [activeTab, setActiveTab] = useState<"current" | "report" | "movements" | "returns">("current");
  const [search, setSearch] = useState("");
  const [adjustItem, setAdjustItem] = useState<InventoryStock | null>(null);
  const [changeType, setChangeType] = useState<"adjustment" | "damage" | "return" | "purchase">("adjustment");
  const [qtyChange, setQtyChange] = useState("");
  const [note, setNote] = useState("");
  const [threshold, setThreshold] = useState("");
  const [error, setError] = useState("");

  const loadAll = () => {
    fetch("/api/inventory")
      .then((r) => r.json())
      .then((d) => setInventory(d.inventory ?? []))
      .catch(() => {});
    fetch("/api/stock-history")
      .then((r) => r.json())
      .then((d) => setHistory(d.history ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    loadAll();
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
    loadAll();
  };

  const displayedHistory =
    activeTab === "returns"
      ? history.filter((h) => h.change_type === "return")
      : history;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Stock Management</h1>
            <p className="text-xs text-neutral-500">Track inventory and returns</p>
          </div>
          <a
            href="/api/stock-history?format=csv"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" /> Export Movements CSV
          </a>
        </div>

        {/* Exact 4 KPI Cards matching admin-stock.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-neutral-200 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-700">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-500">Total Products</p>
              <p className="text-xl font-extrabold text-[#0a0a0a]">{inventory.length}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-neutral-200 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-500">Total Stock</p>
              <p className="text-xl font-extrabold text-[#0a0a0a]">{totalUnits}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-neutral-200 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-500">Stock Value</p>
              <p className="text-xl font-extrabold text-[#0a0a0a]">{formatBDT(totalValue)}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-neutral-200 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-500">Low Stock</p>
              <p className="text-xl font-extrabold text-[#0a0a0a]">{lowCount}</p>
            </div>
          </div>
        </div>

        {/* Segmented Tabs matching admin-stock.png */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-neutral-100 border border-neutral-200">
          {[
            { id: "current", label: "Current Stock" },
            { id: "report", label: "Stock Report" },
            { id: "movements", label: "Movements" },
            { id: "returns", label: "Order Returns" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as typeof activeTab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === t.id
                  ? "bg-white text-[#0a0a0a] shadow-2xs"
                  : "text-neutral-600 hover:text-[#0a0a0a]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 bg-white text-sm"
          />
        </div>

        {(activeTab === "current" || activeTab === "report") && (
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-neutral-50 text-xs text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="p-3.5 font-semibold">Product</th>
                  <th className="p-3.5 font-semibold">Balance</th>
                  <th className="p-3.5 font-semibold">Purchase</th>
                  <th className="p-3.5 font-semibold">Selling</th>
                  <th className="p-3.5 font-semibold">Margin</th>
                  <th className="p-3.5 font-semibold">Value</th>
                  <th className="p-3.5 font-semibold">Status</th>
                  <th className="p-3.5 text-right font-semibold">Adjust</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((item) => {
                  const cost = Number(item.product?.cost_price ?? 0);
                  const sell = Number(item.product?.sale_price ?? item.product?.regular_price ?? 0);
                  const margin = sell - cost;
                  return (
                    <tr key={item.id} className="hover:bg-neutral-50">
                      <td className="p-3.5">
                        <p className="font-bold text-[#0a0a0a]">{item.product?.name}</p>
                        <p className="text-xs text-neutral-400">
                          {item.variant ? `${item.variant.value} • ` : ""}
                          {item.variant?.sku || item.product?.sku}
                        </p>
                      </td>
                      <td className="p-3.5 font-extrabold">{item.current_stock}</td>
                      <td className="p-3.5">{formatBDT(cost)}</td>
                      <td className="p-3.5 font-semibold">{formatBDT(sell)}</td>
                      <td className="p-3.5 text-emerald-600 font-semibold">{formatBDT(margin)}</td>
                      <td className="p-3.5 font-bold">{formatBDT(item.current_stock * cost)}</td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            item.current_stock === 0
                              ? "bg-red-50 text-red-700"
                              : item.current_stock <= item.low_stock_threshold
                              ? "bg-amber-50 text-amber-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {item.current_stock === 0
                            ? "Out of Stock"
                            : item.current_stock <= item.low_stock_threshold
                            ? "Low Stock"
                            : "In Stock"}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => {
                            setAdjustItem(item);
                            setThreshold(String(item.low_stock_threshold));
                            setError("");
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-[#0a0a0a] hover:text-white text-xs font-bold transition"
                        >
                          <Sliders className="w-3.5 h-3.5" /> Adjust
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {(activeTab === "movements" || activeTab === "returns") && (
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-neutral-50 text-xs text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Product</th>
                  <th className="p-3.5">Type</th>
                  <th className="p-3.5">Change</th>
                  <th className="p-3.5">Prev → New</th>
                  <th className="p-3.5">Reference</th>
                  <th className="p-3.5">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {displayedHistory.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-neutral-400">
                      No movements recorded yet.
                    </td>
                  </tr>
                ) : (
                  displayedHistory.map((h) => (
                    <tr key={h.id}>
                      <td className="p-3.5 text-xs text-neutral-500">
                        {new Date(h.created_at).toLocaleString()}
                      </td>
                      <td className="p-3.5 font-bold">{h.product?.name}</td>
                      <td className="p-3.5 uppercase text-xs font-bold">{h.change_type}</td>
                      <td
                        className={`p-3.5 font-extrabold ${
                          h.quantity_change >= 0 ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {h.quantity_change >= 0 ? `+${h.quantity_change}` : h.quantity_change}
                      </td>
                      <td className="p-3.5 text-xs">
                        {h.previous_stock} → <strong>{h.new_stock}</strong>
                      </td>
                      <td className="p-3.5 font-mono text-xs">{h.reference_id || "—"}</td>
                      <td className="p-3.5 text-xs text-neutral-500">{h.note || "—"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {adjustItem && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <form
              onSubmit={handleAdjust}
              className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <div>
                  <h2 className="font-extrabold text-lg text-[#0a0a0a]">Adjust Stock</h2>
                  <p className="text-xs text-neutral-500">{adjustItem.product?.name}</p>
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
              <div className="space-y-3 text-sm">
                <select
                  value={changeType}
                  onChange={(e) => setChangeType(e.target.value as typeof changeType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
                >
                  <option value="adjustment">Manual Adjustment (+/-)</option>
                  <option value="purchase">Stock-In / Purchase (+)</option>
                  <option value="return">Customer Return (+)</option>
                  <option value="damage">Damaged / Expired (-)</option>
                </select>
                <input
                  required
                  type="number"
                  placeholder="Quantity change"
                  value={qtyChange}
                  onChange={(e) => setQtyChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
                />
                <input
                  type="number"
                  placeholder="Low stock threshold"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
                />
                <input
                  placeholder="Reason / Note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#0a0a0a] text-white font-bold text-sm"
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
