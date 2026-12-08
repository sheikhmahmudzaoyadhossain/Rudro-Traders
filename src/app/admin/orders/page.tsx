"use client";

import { useEffect, useState } from "react";
import { Eye, Printer, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/supabase/types";

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

export default function AdminOrdersPage() {
  const { storeInfo } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [message, setMessage] = useState("");

  const loadOrders = () => {
    fetch(`/api/orders?status=${filterStatus}`)
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus]);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    setMessage("");
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_status: newStatus }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage(
        data.stock_restored
          ? `Order updated to ${newStatus} & stock automatically restored to inventory!`
          : `Order status updated to ${newStatus}.`
      );
      loadOrders();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1E293B]">Orders Management</h1>
            <p className="text-xs text-slate-500">
              Cancelling or returning an order automatically restores stock &amp; logs to Stock History.
            </p>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {message && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            {message}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-pink-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FFF7FA] text-xs uppercase text-slate-500 border-b border-pink-100">
              <tr>
                <th className="p-3.5">Order #</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Zone</th>
                <th className="p-3.5">Total</th>
                <th className="p-3.5">Payment</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50">
                    <td className="p-3.5 font-bold text-[#1E293B]">{ord.order_number}</td>
                    <td className="p-3.5">
                      <p className="font-semibold">{ord.customer_name}</p>
                      <p className="text-xs text-slate-400">{ord.customer_phone}</p>
                    </td>
                    <td className="p-3.5 text-xs text-slate-600">{ord.shipping_zone_name}</td>
                    <td className="p-3.5 font-extrabold text-[#C8105B]">
                      {formatBDT(ord.total_amount)}
                    </td>
                    <td className="p-3.5 uppercase text-xs font-bold text-[#0D8A8A]">
                      {ord.payment_method}
                    </td>
                    <td className="p-3.5">
                      <select
                        value={ord.order_status}
                        onChange={(e) =>
                          handleStatusChange(ord.id, e.target.value as OrderStatus)
                        }
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold uppercase bg-white"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF7FA] text-[#C8105B] text-xs font-bold hover:bg-pink-100"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Invoice Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <img
                  src={storeInfo.logoUrl || "/logo.png"}
                  alt={storeInfo.brandName || "Rudro Traders"}
                  className="h-10 object-contain rounded"
                />
                <div className="flex items-center gap-2 no-print">
                  <button
                    onClick={() => window.print()}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <div>
                  <p className="font-bold text-[#1E293B]">{selectedOrder.customer_name}</p>
                  <p className="text-slate-500">{selectedOrder.customer_phone}</p>
                  <p className="text-slate-500">{selectedOrder.shipping_address}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-[#C8105B]">{selectedOrder.order_number}</p>
                  <p className="text-xs uppercase font-bold text-[#0D8A8A]">
                    {selectedOrder.order_status}
                  </p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3 space-y-2 text-sm">
                {(selectedOrder.items ?? []).map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.product_name} × {it.quantity}
                    </span>
                    <span className="font-bold">{formatBDT(it.total_price)}</span>
                  </div>
                ))}
                <div className="flex justify-between font-extrabold text-base pt-2 border-t border-slate-200 text-[#C8105B]">
                  <span>Total</span>
                  <span>{formatBDT(selectedOrder.total_amount)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
