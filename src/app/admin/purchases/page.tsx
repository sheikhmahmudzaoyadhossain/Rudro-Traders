"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { Product, PurchaseOrder, Supplier } from "@/lib/supabase/types";

export default function AdminPurchasesPage() {
  const [purchases, setPurchases] = useState<PurchaseOrder[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [supplierId, setSupplierId] = useState("");
  const [note, setNote] = useState("");
  const [lines, setLines] = useState([{ product_id: "", quantity: "10", unit_cost: "500" }]);
  const [message, setMessage] = useState("");

  const loadAll = () => {
    fetch("/api/purchases")
      .then((r) => r.json())
      .then((d) => setPurchases(d.purchases ?? []))
      .catch(() => {});
    fetch("/api/suppliers")
      .then((r) => r.json())
      .then((d) => setSuppliers(d.suppliers ?? []))
      .catch(() => {});
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    const validLines = lines.filter((l) => l.product_id && Number(l.quantity) > 0);
    if (!validLines.length) return;

    const res = await fetch("/api/purchases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        supplier_id: supplierId || null,
        note,
        items: validLines.map((l) => ({
          product_id: l.product_id,
          quantity: Number(l.quantity),
          unit_cost: Number(l.unit_cost),
        })),
      }),
    });
    if (res.ok) {
      setMessage("Stock-In recorded! Inventory updated and logged to Stock History.");
      setNote("");
      setLines([{ product_id: "", quantity: "10", unit_cost: "500" }]);
      loadAll();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1E293B]">Purchases &amp; Stock-In</h1>
          <p className="text-xs text-slate-500">
            Receive supplier shipments and automatically increment stock + log into Stock History.
          </p>
        </div>

        {message && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl border border-pink-100 space-y-4"
        >
          <h2 className="font-bold text-base text-[#1E293B]">New Stock-In Entry</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <select
              value={supplierId}
              onChange={(e) => setSupplierId(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              <option value="">Select Supplier (Optional)</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Invoice / Chalan Note"
              className="px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>

          <div className="space-y-2.5">
            {lines.map((line, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center text-sm">
                <select
                  required
                  value={line.product_id}
                  onChange={(e) => {
                    const next = [...lines];
                    next[idx].product_id = e.target.value;
                    setLines(next);
                  }}
                  className="sm:col-span-6 px-3 py-2 rounded-xl border border-slate-200 bg-white"
                >
                  <option value="">Select Product *</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku})
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="number"
                  min={1}
                  placeholder="Qty"
                  value={line.quantity}
                  onChange={(e) => {
                    const next = [...lines];
                    next[idx].quantity = e.target.value;
                    setLines(next);
                  }}
                  className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                />
                <input
                  required
                  type="number"
                  min={0}
                  placeholder="Unit Cost ৳"
                  value={line.unit_cost}
                  onChange={(e) => {
                    const next = [...lines];
                    next[idx].unit_cost = e.target.value;
                    setLines(next);
                  }}
                  className="sm:col-span-3 px-3 py-2 rounded-xl border border-slate-200"
                />
                <button
                  type="button"
                  onClick={() => setLines(lines.filter((_, i) => i !== idx))}
                  className="sm:col-span-1 p-2 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                setLines([...lines, { product_id: "", quantity: "10", unit_cost: "500" }])
              }
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Add Line
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#C8105B] text-white text-xs font-bold"
            >
              Receive Stock &amp; Update Inventory
            </button>
          </div>
        </form>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">PO #</th>
                <th className="p-3.5">Supplier</th>
                <th className="p-3.5">Total Cost</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {purchases.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No purchase orders yet.
                  </td>
                </tr>
              ) : (
                purchases.map((po) => (
                  <tr key={po.id}>
                    <td className="p-3.5 font-bold text-[#1E293B]">{po.po_number}</td>
                    <td className="p-3.5">{po.supplier?.name || "Direct Stock-In"}</td>
                    <td className="p-3.5 font-bold text-[#C8105B]">{formatBDT(po.total_amount)}</td>
                    <td className="p-3.5 uppercase text-xs font-bold text-[#0D8A8A]">{po.status}</td>
                    <td className="p-3.5 text-xs text-slate-500">
                      {new Date(po.created_at).toLocaleDateString()}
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
