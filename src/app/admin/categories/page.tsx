"use client";

import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { Brand, Category } from "@/lib/supabase/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [brandName, setBrandName] = useState("");
  const [brandCountry, setBrandCountry] = useState("");

  const load = () => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => {
        setCategories(d.categories ?? []);
        setBrands(d.brands ?? []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, description: catDesc }),
    });
    if (res.ok) {
      setCatName("");
      setCatDesc("");
      load();
    }
  };

  const addBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "brand", name: brandName, country: brandCountry }),
    });
    if (res.ok) {
      setBrandName("");
      setBrandCountry("");
      load();
    }
  };

  const remove = async (id: string, type: "category" | "brand") => {
    await fetch(`/api/categories/${id}?type=${type}`, { method: "DELETE" });
    load();
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <h1 className="text-2xl font-extrabold text-[#1E293B]">Categories &amp; Brands</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-pink-100 space-y-4">
            <h2 className="font-bold text-base text-[#C8105B]">Categories</h2>
            <form onSubmit={addCategory} className="flex gap-2 text-sm">
              <input required placeholder="Category name" value={catName} onChange={(e) => setCatName(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border border-slate-200" />
              <input placeholder="Description" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border border-slate-200" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-[#C8105B] text-white text-xs font-bold">Add</button>
            </form>
            <div className="divide-y divide-slate-100">
              {categories.map((c) => (
                <div key={c.id} className="py-2.5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-xs text-slate-400">{c.description}</p>
                  </div>
                  <button onClick={() => remove(c.id, "category")} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-pink-100 space-y-4">
            <h2 className="font-bold text-base text-[#0D8A8A]">Brands</h2>
            <form onSubmit={addBrand} className="flex gap-2 text-sm">
              <input required placeholder="Brand name" value={brandName} onChange={(e) => setBrandName(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border border-slate-200" />
              <input placeholder="Country" value={brandCountry} onChange={(e) => setBrandCountry(e.target.value)} className="w-32 px-3 py-2 rounded-xl border border-slate-200" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-[#0D8A8A] text-white text-xs font-bold">Add</button>
            </form>
            <div className="divide-y divide-slate-100">
              {brands.map((b) => (
                <div key={b.id} className="py-2.5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-bold">{b.name}</p>
                    <p className="text-xs text-slate-400">{b.country || "International"}</p>
                  </div>
                  <button onClick={() => remove(b.id, "brand")} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
