"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  Clock,
  DollarSign,
  Package,
  ShoppingCart,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatBDT } from "@/lib/format";
import type { InventoryStock, Order, StockHistoryEntry } from "@/lib/supabase/types";

interface DashboardData {
  isLiveDb: boolean;
  kpis: {
    totalSales: number;
    totalOrders: number;
    pendingOrders: number;
    totalProducts: number;
    outOfStock: number;
    lowStock: number;
    stockValue: number;
  };
  recentOrders: Order[];
  lowStockItems: InventoryStock[];
  recentStockHistory: StockHistoryEntry[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  const kpis = data?.kpis;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1E293B]">Dashboard</h1>
            <p className="text-xs text-slate-500">
              Overview of Rudro Traders sales, orders, and inventory health
            </p>
          </div>
          {data && !data.isLiveDb && (
            <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              Demo Mode: Run <code>supabase/migrations/001_initial_schema.sql</code> &amp;{" "}
              <code>seed.sql</code> in Supabase SQL Editor for live persistence.
            </div>
          )}
        </div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Total Sales",
              value: formatBDT(kpis?.totalSales ?? 0),
              sub: "All confirmed orders",
              icon: DollarSign,
              color: "text-[#C8105B] bg-pink-50",
            },
            {
              label: "Total Orders",
              value: String(kpis?.totalOrders ?? 0),
              sub: `${kpis?.pendingOrders ?? 0} pending`,
              icon: ShoppingCart,
              color: "text-[#0D8A8A] bg-teal-50",
            },
            {
              label: "Active Products",
              value: String(kpis?.totalProducts ?? 0),
              sub: "Cosmetics, Skincare & Baby Care",
              icon: Package,
              color: "text-[#D4AF37] bg-amber-50",
            },
            {
              label: "Total Stock Value",
              value: formatBDT(kpis?.stockValue ?? 0),
              sub: `${kpis?.lowStock ?? 0} low stock • ${kpis?.outOfStock ?? 0} out`,
              icon: Boxes,
              color: "text-[#1E293B] bg-slate-100",
            },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white p-5 rounded-2xl border border-pink-100 shadow-2xs flex items-start justify-between"
            >
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="text-2xl font-extrabold text-[#1E293B] mt-1">{card.value}</p>
                <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
              </div>
              <div className={`p-2.5 rounded-xl ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Low Stock Alerts */}
          <div className="bg-white rounded-2xl border border-pink-100 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h2 className="font-bold text-base text-[#1E293B]">Low &amp; Out of Stock Alerts</h2>
              </div>
              <Link
                href="/admin/inventory"
                className="text-xs font-bold text-[#C8105B] hover:underline flex items-center gap-1"
              >
                Manage Inventory <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {!data?.lowStockItems?.length ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                All items are well stocked!
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {data.lowStockItems.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-bold text-[#1E293B]">{item.product?.name}</p>
                      <p className="text-xs text-slate-400">
                        {item.variant ? `${item.variant.name}: ${item.variant.value} • ` : ""}
                        SKU: {item.variant?.sku || item.product?.sku}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.current_stock === 0
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.current_stock} left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-2xl border border-pink-100 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#0D8A8A]" />
                <h2 className="font-bold text-base text-[#1E293B]">Recent Orders</h2>
              </div>
              <Link
                href="/admin/orders"
                className="text-xs font-bold text-[#0D8A8A] hover:underline flex items-center gap-1"
              >
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {!data?.recentOrders?.length ? (
              <p className="text-sm text-slate-500 py-6 text-center">No orders placed yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {data.recentOrders.map((ord) => (
                  <div key={ord.id} className="py-2.5 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-bold text-[#1E293B]">
                        {ord.order_number} — {ord.customer_name}
                      </p>
                      <p className="text-xs text-slate-400">{ord.customer_phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#C8105B]">{formatBDT(ord.total_amount)}</p>
                      <span className="text-[11px] font-bold uppercase text-[#0D8A8A]">
                        {ord.order_status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Stock History */}
        <div className="bg-white rounded-2xl border border-pink-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-[#1E293B]">Recent Stock Movements</h2>
            <Link
              href="/admin/stock-history"
              className="text-xs font-bold text-[#C8105B] hover:underline flex items-center gap-1"
            >
              Full Audit Ledger <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {!data?.recentStockHistory?.length ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              Stock movements will appear here as orders, purchases, and adjustments occur.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs text-slate-400 uppercase">
                    <th className="py-2">Product</th>
                    <th className="py-2">Type</th>
                    <th className="py-2">Change</th>
                    <th className="py-2">Stock</th>
                    <th className="py-2">Reference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.recentStockHistory.map((h) => (
                    <tr key={h.id}>
                      <td className="py-2.5 font-semibold">{h.product?.name}</td>
                      <td className="py-2.5 uppercase text-xs font-bold text-[#0D8A8A]">
                        {h.change_type}
                      </td>
                      <td
                        className={`py-2.5 font-bold ${
                          h.quantity_change >= 0 ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {h.quantity_change >= 0 ? `+${h.quantity_change}` : h.quantity_change}
                      </td>
                      <td className="py-2.5 text-slate-600">
                        {h.previous_stock} → <strong>{h.new_stock}</strong>
                      </td>
                      <td className="py-2.5 text-xs text-slate-500">{h.reference_id || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
