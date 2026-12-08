"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  DollarSign,
  Package,
  RefreshCw,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import { clearAppCache } from "@/lib/cache-utils";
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
  const { showToast } = useStore();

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
            <h1 className="text-2xl font-extrabold text-[#0a0a0a]">Dashboard</h1>
            <p className="text-xs text-neutral-500">Overview of your store performance</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => clearAppCache(showToast)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-xs font-semibold hover:bg-neutral-50"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Clear Cache
            </button>
          </div>
        </div>

        {data && !data.isLiveDb && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
            Demo Mode Active: Run <code>supabase/migrations/001_initial_schema.sql</code>,{" "}
            <code>002_kothakoli_parity.sql</code>, and <code>seed.sql</code> in Supabase SQL
            Editor for live persistence.
          </div>
        )}

        {/* Exact 4 Pastel KPI Cards matching admin-dashboard.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#eef7f4] p-5 rounded-2xl border border-emerald-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                <TrendingUp className="w-3 h-3" /> All Time
              </span>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0a0a0a]">
                {formatBDT(kpis?.totalSales ?? 0)}
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">Total Sales</p>
            </div>
          </div>

          <div className="bg-[#eef5fa] p-5 rounded-2xl border border-sky-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold text-sky-700 border border-sky-200">
                <TrendingUp className="w-3 h-3" /> All Time
              </span>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0a0a0a]">{kpis?.totalOrders ?? 0}</p>
              <p className="text-xs text-neutral-500 mt-0.5">Total Orders</p>
            </div>
          </div>

          <div className="bg-[#f4f1fa] p-5 rounded-2xl border border-purple-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                3 categories
              </span>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0a0a0a]">{kpis?.totalProducts ?? 0}</p>
              <p className="text-xs text-neutral-500 mt-0.5">Products</p>
            </div>
          </div>

          <div className="bg-[#f7f4ee] p-5 rounded-2xl border border-amber-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Boxes className="w-4 h-4" />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                {kpis?.pendingOrders ? `${kpis.pendingOrders} pending` : "All clear"}
              </span>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#0a0a0a]">{kpis?.pendingOrders ?? 0}</p>
              <p className="text-xs text-neutral-500 mt-0.5">Pending Orders</p>
            </div>
          </div>
        </div>

        {/* Stock Alerts & Recent Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h2 className="font-bold text-base text-[#0a0a0a]">Stock Alerts</h2>
              </div>
              <Link
                href="/admin/inventory"
                className="text-xs font-semibold text-[#C8105B] hover:underline flex items-center gap-1"
              >
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-red-50/70 border border-red-100">
                <p className="text-lg font-extrabold text-red-600">{kpis?.outOfStock ?? 0}</p>
                <p className="text-[11px] text-neutral-600">Out of Stock</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100">
                <p className="text-lg font-extrabold text-amber-600">{kpis?.lowStock ?? 0}</p>
                <p className="text-[11px] text-neutral-600">Low Stock</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <p className="text-lg font-extrabold text-emerald-700">
                  {formatBDT(kpis?.stockValue ?? 0)}
                </p>
                <p className="text-[11px] text-neutral-600">Stock Value</p>
              </div>
            </div>

            {data?.lowStockItems?.length ? (
              <div className="divide-y divide-neutral-100">
                {data.lowStockItems.map((item) => (
                  <div key={item.id} className="py-2 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0a0a0a]">{item.product?.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                      {item.current_stock} left
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-neutral-400 text-center py-4">
                All items well stocked!
              </p>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base text-[#0a0a0a]">Recent Orders</h2>
              <Link
                href="/admin/orders"
                className="text-xs font-semibold text-[#0D8A8A] hover:underline flex items-center gap-1"
              >
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {!data?.recentOrders?.length ? (
              <p className="text-xs text-neutral-400 text-center py-10">No orders yet</p>
            ) : (
              <div className="divide-y divide-neutral-100">
                {data.recentOrders.map((ord) => (
                  <div key={ord.id} className="py-2.5 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-bold">{ord.order_number}</p>
                      <p className="text-xs text-neutral-500">{ord.customer_name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatBDT(ord.total_amount)}</p>
                      <span className="text-[11px] uppercase font-bold text-[#0D8A8A]">
                        {ord.order_status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
