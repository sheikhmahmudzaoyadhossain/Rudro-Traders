"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Printer, ShoppingBag, Tag } from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/format";
import type { Order, ShippingZone } from "@/lib/supabase/types";
import { DEMO_SHIPPING_ZONES } from "@/lib/supabase/demo-data";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, showToast, storeInfo, t } = useStore();
  const [zones, setZones] = useState<ShippingZone[]>(DEMO_SHIPPING_ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState<string>(DEMO_SHIPPING_ZONES[0].id);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bkash" | "nagad">("cod");
  const [notes, setNotes] = useState("");

  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetch("/api/shipping-zones")
      .then((r) => r.json())
      .then((d) => {
        if (d.zones?.length) {
          setZones(d.zones);
          setSelectedZoneId(d.zones[0].id);
        }
      })
      .catch(() => {});
  }, []);

  const activeZone = zones.find((z) => z.id === selectedZoneId) || zones[0];
  const shippingCharge = Number(activeZone?.charge ?? 60);
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingCharge);

  const handleApplyCoupon = async () => {
    setError("");
    const res = await fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponCode, subtotal: cartSubtotal }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Invalid coupon");
      return;
    }
    setDiscountAmount(Number(data.discount));
    setAppliedCoupon(data.coupon.code);
    showToast(`Coupon ${data.coupon.code} applied!`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: fullName,
          customer_phone: phone,
          customer_email: email,
          shipping_address: address,
          shipping_zone_id: activeZone?.id,
          shipping_zone_name: activeZone?.name,
          shipping_charge: shippingCharge,
          discount_amount: discountAmount,
          coupon_code: appliedCoupon,
          payment_method: paymentMethod,
          notes,
          items: cart.map((c) => ({
            product_id: c.product_id,
            variant_id: c.variant_id,
            product_name: c.product_name,
            variant_label: c.variant_label,
            sku: c.sku,
            quantity: c.quantity,
            unit_price: c.unit_price,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to place order");
        setSubmitting(false);
        return;
      }
      setPlacedOrder(data.order);
      clearCart();
    } catch {
      setError("Network error while placing order");
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <StoreShell>
        <div className="max-w-3xl mx-auto px-4 py-12">
          <div className="bg-white rounded-3xl border border-pink-100 shadow-lg p-6 md:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
              <img
                src={storeInfo.logoUrl || "/logo.png"}
                alt={storeInfo.brandName || "Rudro Traders"}
                className="h-12 w-auto object-contain rounded-lg"
              />
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> Order Confirmed
                </span>
                <p className="text-sm font-extrabold text-[#1E293B] mt-1">
                  {placedOrder.order_number}
                </p>
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-[#1E293B]">
                Thank you, {placedOrder.customer_name}!
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Your order has been received and inventory has been reserved.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFF7FA] p-4 rounded-2xl text-sm">
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Delivery To</p>
                <p className="font-bold text-[#1E293B]">{placedOrder.customer_name}</p>
                <p className="text-slate-600">{placedOrder.customer_phone}</p>
                <p className="text-slate-600">{placedOrder.shipping_address}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Payment &amp; Zone</p>
                <p className="font-semibold text-[#0D8A8A] uppercase">
                  {placedOrder.payment_method}
                </p>
                <p className="text-slate-600">{placedOrder.shipping_zone_name}</p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 text-sm">
              {(placedOrder.items ?? []).map((it, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>
                    {it.product_name} {it.variant_label ? `(${it.variant_label})` : ""} × {it.quantity}
                  </span>
                  <span className="font-bold">{formatBDT(it.total_price)}</span>
                </div>
              ))}
              <div className="flex justify-between text-slate-500 pt-2 border-t border-slate-100">
                <span>Delivery Charge</span>
                <span>{formatBDT(placedOrder.shipping_charge)}</span>
              </div>
              {placedOrder.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount ({placedOrder.coupon_code})</span>
                  <span>-{formatBDT(placedOrder.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-extrabold text-[#C8105B] pt-2 border-t border-slate-200">
                <span>Total Payable</span>
                <span>{formatBDT(placedOrder.total_amount)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 no-print">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold hover:bg-slate-50"
              >
                <Printer className="w-4 h-4" /> Print Invoice
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C8105B] text-white text-sm font-bold"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </StoreShell>
    );
  }

  return (
    <StoreShell>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] mb-8">{t.checkout}</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-[#FFF7FA] rounded-3xl border border-pink-100 space-y-4">
            <ShoppingBag className="w-12 h-12 text-pink-300 mx-auto" />
            <h2 className="text-lg font-bold text-[#1E293B]">{t.emptyCart}</h2>
            <p className="text-sm text-slate-500">Add some products before checking out.</p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 rounded-full bg-[#C8105B] text-white font-bold text-sm"
            >
              {t.continueShopping}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6 bg-white p-6 rounded-2xl border border-pink-100 shadow-2xs">
              <h2 className="text-lg font-bold text-[#1E293B] border-b border-slate-100 pb-3">
                {t.deliveryInfo}
              </h2>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm font-medium">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Nusrat Jahan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Phone Number *
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Full Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Area, District"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">
                  Delivery Zone *
                </label>
                <div className="space-y-2">
                  {zones.map((z) => (
                    <label
                      key={z.id}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                        selectedZoneId === z.id
                          ? "border-[#C8105B] bg-[#FFF7FA]"
                          : "border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="zone"
                          checked={selectedZoneId === z.id}
                          onChange={() => setSelectedZoneId(z.id)}
                          className="accent-[#C8105B]"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#1E293B]">{z.name}</p>
                          <p className="text-xs text-slate-500">Est. {z.estimated_days}</p>
                        </div>
                      </div>
                      <span className="font-extrabold text-[#C8105B] text-sm">
                        {formatBDT(z.charge)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "cod", label: "Cash on Delivery" },
                    { id: "bkash", label: "bKash" },
                    { id: "nagad", label: "Nagad" },
                  ].map((pm) => (
                    <button
                      type="button"
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id as typeof paymentMethod)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition ${
                        paymentMethod === pm.id
                          ? "border-[#0D8A8A] bg-[#0D8A8A]/10 text-[#0D8A8A]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Order Note (Optional)
                </label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special delivery instructions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#FFF7FA] p-6 rounded-2xl border border-pink-100 space-y-4">
                <h2 className="text-lg font-bold text-[#1E293B]">Order Summary</h2>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={`${item.product_id}-${item.variant_id || "base"}`}
                      className="flex items-center justify-between text-sm bg-white p-2.5 rounded-xl border border-pink-100"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="font-bold text-[#1E293B] truncate">{item.product_name}</p>
                        <p className="text-xs text-slate-500">
                          {item.variant_label ? `${item.variant_label} • ` : ""}Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold text-[#C8105B] shrink-0">
                        {formatBDT(item.unit_price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Coupon */}
                <div className="flex gap-2 pt-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code (e.g. RUDRO10)"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 rounded-xl bg-[#0D8A8A] text-white text-xs font-bold hover:bg-[#096d6d]"
                  >
                    Apply
                  </button>
                </div>

                <div className="space-y-2 text-sm pt-3 border-t border-pink-200">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-bold">{formatBDT(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Delivery ({activeZone?.name})</span>
                    <span className="font-bold">{formatBDT(shippingCharge)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Discount ({appliedCoupon})</span>
                      <span>-{formatBDT(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-extrabold text-[#C8105B] pt-2 border-t border-pink-200">
                    <span>Total</span>
                    <span>{formatBDT(grandTotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-sm shadow-lg shadow-pink-200 transition disabled:opacity-50"
                >
                  {submitting ? "Placing Order..." : `Confirm Order — ${formatBDT(grandTotal)}`}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </StoreShell>
  );
}
