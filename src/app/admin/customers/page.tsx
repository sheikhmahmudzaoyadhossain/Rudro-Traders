"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { Customer } from "@/lib/supabase/types";

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    fetch("/api/customers")
      .then((r) => r.json())
      .then((d) => setCustomers(d.customers ?? []))
      .catch(() => {});
  }, []);

  return (
    <AdminShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-[#1E293B]">Customers</h1>
        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Phone</th>
                <th className="p-3.5">Address</th>
                <th className="p-3.5">Orders</th>
                <th className="p-3.5">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Customers appear automatically when orders are placed.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.id}>
                    <td className="p-3.5 font-bold">{c.full_name}</td>
                    <td className="p-3.5">{c.phone}</td>
                    <td className="p-3.5 text-slate-500">{c.address || "—"}</td>
                    <td className="p-3.5 font-bold text-[#0D8A8A]">{c.total_orders}</td>
                    <td className="p-3.5 font-extrabold text-[#C8105B]">{formatBDT(c.total_spent)}</td>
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
