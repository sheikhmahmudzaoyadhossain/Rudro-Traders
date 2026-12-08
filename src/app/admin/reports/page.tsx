"use client";

import { useEffect, useState } from "react";
import { BarChart3, Download, Printer } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";

export default function AdminReportsPage() {
  const [range, setRange] = useState("30 Days");
  const [tab, setTab] = useState("Sales");
  const [kpis, setKpis] = useState({ totalOrders: 0, totalSales: 0, stockValue: 0, lowStock: 0 });

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((r) => r.json())
      .then((d) => {
        if (d.kpis) setKpis(d.kpis);
      })
      .catch(() => {});
  }, []);

  const avgOrder = kpis.totalOrders > 0 ? kpis.totalSales / kpis.totalOrders : 0;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-[#0a0a0a]" />
            <div>
              <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Reports</h1>
              <p className="text-xs text-neutral-500">Comprehensive business analytics &amp; insights</p>
            </div>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
            <a
              href="/api/stock-history?format=csv"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </a>
          </div>
        </div>

        {/* Date Pills */}
        <div className="flex flex-wrap gap-2">
          {["Today", "This Week", "This Month", "30 Days", "90 Days", "6 Months"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                range === r
                  ? "bg-[#0a0a0a] text-white border-[#0a0a0a]"
                  : "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {["Sales", "Products", "Customers", "Inventory", "Profit & Loss"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                tab === t
                  ? "bg-[#0a0a0a] text-white"
                  : "bg-white text-neutral-600 border border-neutral-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-neutral-200">
            <p className="text-[11px] font-bold uppercase text-neutral-400">Total Orders</p>
            <p className="text-2xl font-extrabold text-[#0a0a0a] mt-1">{kpis.totalOrders}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200">
            <p className="text-[11px] font-bold uppercase text-neutral-400">Revenue</p>
            <p className="text-2xl font-extrabold text-[#0a0a0a] mt-1">
              {formatBDT(kpis.totalSales)}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200">
            <p className="text-[11px] font-bold uppercase text-neutral-400">Avg Order Value</p>
            <p className="text-2xl font-extrabold text-[#0a0a0a] mt-1">{formatBDT(avgOrder)}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-neutral-200">
            <p className="text-[11px] font-bold uppercase text-neutral-400">Stock Valuation</p>
            <p className="text-2xl font-extrabold text-[#0a0a0a] mt-1">
              {formatBDT(kpis.stockValue)}
            </p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
