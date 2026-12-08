"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { Brand, Category, Product } from "@/lib/supabase/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    sku: "",
    barcode: "",
    category_id: "",
    brand_id: "",
    regular_price: "",
    sale_price: "",
    cost_price: "",
    initial_stock: "20",
    low_stock_threshold: "10",
    skin_type: "",
    ingredients: "",
    usage_instructions: "",
    short_description: "",
    image_url: "",
    is_featured: true,
  });

  const loadAll = () => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .catch(() => {});
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => {
        setCategories(d.categories ?? []);
        setBrands(d.brands ?? []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        images: form.image_url ? [form.image_url] : [],
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to create product");
      return;
    }
    setShowModal(false);
    setForm({
      name: "",
      sku: "",
      barcode: "",
      category_id: "",
      brand_id: "",
      regular_price: "",
      sale_price: "",
      cost_price: "",
      initial_stock: "20",
      low_stock_threshold: "10",
      skin_type: "",
      ingredients: "",
      usage_instructions: "",
      short_description: "",
      image_url: "",
      is_featured: true,
    });
    loadAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    loadAll();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1E293B]">Products Catalog</h1>
            <p className="text-xs text-slate-500">
              Manage Cosmetics, Skincare &amp; Baby Care products, pricing, and opening stock.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white text-xs font-bold"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Product</th>
                <th className="p-3.5">SKU</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Price</th>
                <th className="p-3.5">Cost</th>
                <th className="p-3.5">Stock</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => {
                const stock = (p.inventory_stocks ?? []).reduce(
                  (s, i) => s + (i.current_stock ?? 0),
                  0
                );
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="p-3.5 flex items-center gap-3">
                      <img
                        src={p.images?.[0] || "/logo.png"}
                        alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover bg-[#FFF7FA]"
                      />
                      <div>
                        <p className="font-bold text-[#1E293B]">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.brand?.name || "—"}</p>
                      </div>
                    </td>
                    <td className="p-3.5 font-mono text-xs">{p.sku}</td>
                    <td className="p-3.5 text-xs font-semibold text-[#0D8A8A]">
                      {p.category?.name || "—"}
                    </td>
                    <td className="p-3.5 font-bold text-[#C8105B]">
                      {formatBDT(p.sale_price ?? p.regular_price)}
                    </td>
                    <td className="p-3.5 text-slate-500">{formatBDT(p.cost_price)}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          stock <= 10
                            ? "bg-amber-50 text-amber-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {stock}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
            <form
              onSubmit={handleCreate}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-4 my-8"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="font-extrabold text-lg text-[#1E293B]">Add New Product</h2>
                <button type="button" onClick={() => setShowModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <input
                  required
                  placeholder="Product Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <input
                  required
                  placeholder="SKU * (e.g. RT-SKN-010)"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <select
                  value={form.category_id}
                  onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={form.brand_id}
                  onChange={(e) => setForm({ ...form, brand_id: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                >
                  <option value="">Select Brand</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="number"
                  placeholder="Regular Price (৳) *"
                  value={form.regular_price}
                  onChange={(e) => setForm({ ...form, regular_price: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <input
                  type="number"
                  placeholder="Sale Price (৳)"
                  value={form.sale_price}
                  onChange={(e) => setForm({ ...form, sale_price: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <input
                  required
                  type="number"
                  placeholder="Cost Price (৳) *"
                  value={form.cost_price}
                  onChange={(e) => setForm({ ...form, cost_price: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <input
                  type="number"
                  placeholder="Opening Stock Qty"
                  value={form.initial_stock}
                  onChange={(e) => setForm({ ...form, initial_stock: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <input
                  placeholder="Skin / Care Type"
                  value={form.skin_type}
                  onChange={(e) => setForm({ ...form, skin_type: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
                <input
                  placeholder="Image URL"
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="px-3.5 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <textarea
                placeholder="Short description..."
                value={form.short_description}
                onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                rows={2}
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#C8105B] text-white font-bold text-sm"
              >
                Create Product &amp; Log Opening Stock
              </button>
            </form>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
