"use client";

import React, { useState } from "react";
import { PackageCheck, Search } from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/format";
import type { Order } from "@/lib/supabase/types";

export default function TrackOrderPage() {
  const { t } = useStore();
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setOrder(null);
    setLoading(true);
    try {
      const qs = new URLSearchParams({ orderNumber: orderNumber.trim() });
      if (phone.trim()) qs.set("phone", phone.trim());
      const res = await fetch(`/api/orders/track?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Order not found");
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("Failed to look up order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <StoreShell>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <PackageCheck className="w-10 h-10 text-[#C8105B] mx-auto mb-2" />
          <h1 className="text-3xl font-extrabold text-[#1E293B]">{t.trackYourOrder}</h1>
          <p className="text-sm text-slate-500 mt-1">
            Enter your Rudro Traders order number (e.g. RT-123456-789)
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-[#FFF7FA] p-6 rounded-2xl border border-pink-100 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Order Number *</label>
            <input
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="RT-XXXXXX-XXX"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Phone Number (Optional)
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-sm flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>{loading ? "Searching..." : "Track Order"}</span>
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 rounded-xl bg-red-50 text-red-700 text-sm font-semibold text-center">
            {error}
          </div>
        )}

        {order && (
          <div className="mt-8 bg-white p-6 rounded-2xl border border-pink-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-xs text-slate-400">Order Number</p>
                <p className="font-extrabold text-lg text-[#1E293B]">{order.order_number}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-[#0D8A8A]/10 text-[#0D8A8A]">
                {order.order_status}
              </span>
            </div>
            <div className="text-sm text-slate-600 space-y-1">
              <p><strong>Customer:</strong> {order.customer_name}</p>
              <p><strong>Delivery Address:</strong> {order.shipping_address}</p>
              {order.courier_partner && (
                <p><strong>Courier:</strong> {order.courier_partner} ({order.tracking_code || "Pending"})</p>
              )}
              <p><strong>Total:</strong> <span className="text-[#C8105B] font-bold">{formatBDT(order.total_amount)}</span></p>
            </div>
          </div>
        )}
      </div>
    </StoreShell>
  );
}
