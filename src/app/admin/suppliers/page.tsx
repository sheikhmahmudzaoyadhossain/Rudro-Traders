"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { Supplier } from "@/lib/supabase/types";

export default function AdminSuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [form, setForm] = useState({ name: "", contact_person: "", phone: "", email: "", address: "" });

  const load = () => {
    fetch("/api/suppliers")
      .then((r) => r.json())
      .then((d) => setSuppliers(d.suppliers ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/suppliers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ name: "", contact_person: "", phone: "", email: "", address: "" });
      load();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#1E293B]">Suppliers</h1>

        <form onSubmit={handleAdd} className="bg-white p-5 rounded-2xl border border-pink-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <input required placeholder="Supplier Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input placeholder="Contact Person" value={form.contact_person} onChange={(e) => setForm({ ...form, contact_person: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-200" />
          <button type="submit" className="px-4 py-2 rounded-xl bg-[#C8105B] text-white font-bold text-xs">
            Add Supplier
          </button>
        </form>

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Supplier</th>
                <th className="p-3.5">Contact</th>
                <th className="p-3.5">Phone</th>
                <th className="p-3.5">Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {suppliers.map((s) => (
                <tr key={s.id}>
                  <td className="p-3.5 font-bold">{s.name}</td>
                  <td className="p-3.5">{s.contact_person || "—"}</td>
                  <td className="p-3.5">{s.phone || "—"}</td>
                  <td className="p-3.5 text-slate-500">{s.address || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
