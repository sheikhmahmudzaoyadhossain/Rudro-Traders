"use client";

import React, { useEffect, useState } from "react";
import { Package, RefreshCw, Search, Send, Truck } from "lucide-react";
import { formatBDT } from "@/lib/format";
import type { Order } from "@/lib/supabase/types";

interface Shipment {
  id: string;
  order_number: string;
  provider: string;
  consignment_id: string;
  recipient_name: string;
  recipient_phone: string;
  recipient_address: string;
  cod_amount: number;
  status: string;
  created_at: string;
}

export function CourierOrdersView({
  provider,
  title,
}: {
  provider: "steadfast" | "pathao";
  title: string;
}) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [booking, setBooking] = useState(false);
  const [message, setMessage] = useState("");

  const loadData = () => {
    fetch(`/api/courier?provider=${provider}`)
      .then((r) => r.json())
      .then((d) => setShipments(d.shipments ?? []))
      .catch(() => {});
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    const ord = orders.find((o) => o.id === selectedOrderId);
    if (!ord) return;
    setBooking(true);
    setMessage("");
    try {
      const res = await fetch("/api/courier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: ord.id,
          order_number: ord.order_number,
          provider,
          recipient_name: ord.customer_name,
          recipient_phone: ord.customer_phone,
          recipient_address: ord.shipping_address,
          cod_amount: ord.payment_method === "cod" ? ord.total_amount : 0,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(`Booked! Consignment ID: ${data.shipment?.consignment_id}`);
        setSelectedOrderId("");
        loadData();
      } else {
        setMessage(data.error || "Booking failed");
      }
    } finally {
      setBooking(false);
    }
  };

  const filtered = shipments.filter((s) => {
    if (statusFilter !== "all" && s.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      s.order_number.toLowerCase().includes(q) ||
      s.recipient_name.toLowerCase().includes(q) ||
      s.recipient_phone.toLowerCase().includes(q) ||
      s.consignment_id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold">{title}</h1>
            <p className="text-xs text-neutral-500">
              Total {filtered.length} orders sent to {provider.toUpperCase()}
            </p>
          </div>
        </div>
        <button
          onClick={loadData}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] text-white text-xs font-bold"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {/* Quick Send Order to Courier */}
      <form
        onSubmit={handleBook}
        className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-neutral-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center gap-3 text-sm"
      >
        <select
          value={selectedOrderId}
          onChange={(e) => setSelectedOrderId(e.target.value)}
          className="flex-1 w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
        >
          <option value="">Select an order to dispatch via {provider.toUpperCase()}...</option>
          {orders
            .filter((o) => o.order_status !== "cancelled" && o.order_status !== "returned")
            .map((o) => (
              <option key={o.id} value={o.id}>
                {o.order_number} — {o.customer_name} ({formatBDT(o.total_amount)})
              </option>
            ))}
        </select>
        <button
          type="submit"
          disabled={!selectedOrderId || booking}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold disabled:opacity-40 shrink-0"
        >
          <Send className="w-3.5 h-3.5" /> {booking ? "Booking..." : `Send to ${provider.toUpperCase()}`}
        </button>
      </form>

      {message && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          {message}
        </div>
      )}

      {/* Search & Status Filter */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, Name, Phone, CN..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-medium"
        >
          <option value="all">All Status</option>
          <option value="in_review">In Review</option>
          <option value="pending">Pending</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Shipments List / Empty State */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="py-16 text-center space-y-2 text-neutral-400">
            <Package className="w-10 h-10 mx-auto opacity-50" />
            <p className="text-sm font-semibold">No courier orders found</p>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 dark:bg-zinc-800 text-xs uppercase text-neutral-500 border-b border-neutral-200 dark:border-zinc-700">
              <tr>
                <th className="p-3.5">Consignment ID</th>
                <th className="p-3.5">Order #</th>
                <th className="p-3.5">Recipient</th>
                <th className="p-3.5">COD Amount</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-zinc-800">
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td className="p-3.5 font-mono font-bold text-indigo-600">{s.consignment_id}</td>
                  <td className="p-3.5 font-bold">{s.order_number}</td>
                  <td className="p-3.5">
                    <p className="font-semibold">{s.recipient_name}</p>
                    <p className="text-xs text-neutral-400">{s.recipient_phone}</p>
                  </td>
                  <td className="p-3.5 font-bold">{formatBDT(s.cod_amount)}</td>
                  <td className="p-3.5 uppercase text-xs font-bold text-emerald-600">{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
