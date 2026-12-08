"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  ShieldCheck,
  User,
} from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/format";
import type { Order } from "@/lib/supabase/types";

export default function AccountPage() {
  const { customer, saveCustomer, logoutCustomer, wishlist } = useStore();
  const [fullName, setFullName] = useState(customer?.fullName || "");
  const [phone, setPhone] = useState(customer?.phone || "");
  const [email, setEmail] = useState(customer?.email || "");
  const [address, setAddress] = useState(customer?.address || "");

  const [lookupOrderNo, setLookupOrderNo] = useState("");
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [lookupErr, setLookupErr] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveCustomer({ fullName, phone, email, address });
  };

  const handleOrderLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupErr("");
    setFoundOrder(null);
    const res = await fetch(
      `/api/orders/track?orderNumber=${encodeURIComponent(lookupOrderNo.trim())}`
    );
    const data = await res.json();
    if (!res.ok) setLookupErr(data.error || "Order not found");
    else setFoundOrder(data.order);
  };

  return (
    <StoreShell>
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF7FA] border border-pink-200 flex items-center justify-center text-[#C8105B]">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#0a0a0a] dark:text-white">
                {customer ? `Welcome, ${customer.fullName}` : "My Account"}
              </h1>
              <p className="text-xs text-neutral-500 dark:text-zinc-400">
                Manage your Rudro Traders profile, saved delivery address &amp; order history
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-neutral-200 dark:border-zinc-700 text-xs font-bold"
            >
              <Heart className="w-3.5 h-3.5 text-[#C8105B]" /> Wishlist ({wishlist.length})
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a0a0a] dark:bg-[#C8105B] text-white text-xs font-bold"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Panel
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Customer Profile / Login Form */}
          <form
            onSubmit={handleSave}
            className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0D8A8A]" /> Profile &amp; Saved Address
              </h2>
              {customer && (
                <button
                  type="button"
                  onClick={logoutCustomer}
                  className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              )}
            </div>

            <div className="space-y-3 text-sm">
              <input
                required
                placeholder="Full Name *"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
              <input
                required
                placeholder="Phone Number * (017XXXXXXXX)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
              <input
                type="email"
                placeholder="Email (Optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
              <textarea
                rows={2}
                placeholder="Default Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-sm transition"
            >
              Save Profile
            </button>
          </form>

          {/* Order History Lookup */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 space-y-4">
            <h2 className="font-bold text-base flex items-center gap-2">
              <Package className="w-4 h-4 text-[#C8105B]" /> Order History Lookup
            </h2>
            <p className="text-xs text-neutral-500 dark:text-zinc-400">
              Enter your order number (e.g. RT-123456-789) to view status &amp; items.
            </p>
            <form onSubmit={handleOrderLookup} className="flex gap-2">
              <input
                required
                value={lookupOrderNo}
                onChange={(e) => setLookupOrderNo(e.target.value)}
                placeholder="Order # (RT-...)"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-zinc-700 bg-transparent text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#0a0a0a] dark:bg-[#0D8A8A] text-white text-xs font-bold"
              >
                Check
              </button>
            </form>

            {lookupErr && <p className="text-xs font-semibold text-red-600">{lookupErr}</p>}

            {foundOrder && (
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 text-sm space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>{foundOrder.order_number}</span>
                  <span className="uppercase text-xs text-[#0D8A8A]">
                    {foundOrder.order_status}
                  </span>
                </div>
                <p className="text-xs text-neutral-500">{foundOrder.shipping_address}</p>
                <p className="font-extrabold text-[#C8105B]">
                  {formatBDT(foundOrder.total_amount)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </StoreShell>
  );
}
