"use client";

import { useEffect, useState } from "react";
import { Download, History } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { Product, StockHistoryEntry } from "@/lib/supabase/types";

export default function AdminStockHistoryPage() {
  const [history, setHistory] = useState<StockHistoryEntry[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productId, setProductId] = useState("all");
  const [changeType, setChangeType] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .catch(() => {});
  }, []);

  const buildQuery = () => {
    const qs = new URLSearchParams();
    if (productId !== "all") qs.set("productId", productId);
    if (changeType !== "all") qs.set("changeType", changeType);
    if (from) qs.set("from", from);
    if (to) qs.set("to", to);
    return qs.toString();
  };

  useEffect(() => {
    fetch(`/api/stock-history?${buildQuery()}`)
      .then((r) => r.json())
      .then((d) => setHistory(d.history ?? []))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, changeType, from, to]);

  const filtered = history.filter((h) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (h.product?.name || "").toLowerCase().includes(q) ||
      (h.reference_id || "").toLowerCase().includes(q) ||
      (h.note || "").toLowerCase().includes(q)
    );
  });

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <History className="w-6 h-6 text-[#C8105B]" />
            <div>
              <h1 className="text-2xl font-extrabold text-[#1E293B]">Stock History Ledger</h1>
              <p className="text-xs text-slate-500">
                Immutable audit trail of every purchase, sale, return, damage, and adjustment.
              </p>
            </div>
          </div>

          <a
            href={`/api/stock-history?${buildQuery()}&format=csv`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D8A8A] hover:bg-[#096d6d] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" /> Export CSV
          </a>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl border border-pink-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product, ref, note..."
            className="px-3.5 py-2 rounded-xl border border-slate-200"
          />
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white"
          >
            <option value="all">All Products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <select
            value={changeType}
            onChange={(e) => setChangeType(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white"
          >
            <option value="all">All Movement Types</option>
            <option value="opening">Opening</option>
            <option value="purchase">Purchase (Stock-In)</option>
            <option value="sale">Sale (Order)</option>
            <option value="return">Return / Cancel</option>
            <option value="damage">Damage / Loss</option>
            <option value="adjustment">Adjustment</option>
          </select>
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200"
          />
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200"
          />
        </div>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Date &amp; Time</th>
                <th className="p-3.5">Product</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">Qty Change</th>
                <th className="p-3.5">Prev → New</th>
                <th className="p-3.5">Unit Cost</th>
                <th className="p-3.5">Reference</th>
                <th className="p-3.5">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    No stock movements recorded yet.
                  </td>
                </tr>
              ) : (
                filtered.map((h) => (
                  <tr key={h.id} className="hover:bg-slate-50">
                    <td className="p-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {new Date(h.created_at).toLocaleString()}
                    </td>
                    <td className="p-3.5">
                      <p className="font-bold text-[#1E293B]">{h.product?.name}</p>
                      {h.variant && (
                        <p className="text-xs text-[#0D8A8A]">{h.variant.value}</p>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-slate-100 text-slate-700">
                        {h.change_type}
                      </span>
                    </td>
                    <td
                      className={`p-3.5 font-extrabold ${
                        h.quantity_change >= 0 ? "text-emerald-600" : "text-red-600"
                      }`}
                    >
                      {h.quantity_change >= 0 ? `+${h.quantity_change}` : h.quantity_change}
                    </td>
                    <td className="p-3.5 text-xs font-semibold text-slate-600">
                      {h.previous_stock} → <strong className="text-[#1E293B]">{h.new_stock}</strong>
                    </td>
                    <td className="p-3.5 text-xs">{formatBDT(h.unit_cost)}</td>
                    <td className="p-3.5 font-mono text-xs text-[#0D8A8A]">
                      {h.reference_id || "—"}
                    </td>
                    <td className="p-3.5 text-xs text-slate-500 max-w-xs truncate">
                      {h.note || "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
