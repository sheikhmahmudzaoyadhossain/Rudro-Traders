"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    t,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs no-print">
      <div className="w-full max-w-md bg-white dark:bg-zinc-950 h-full flex flex-col shadow-2xl border-l dark:border-zinc-800">
        <div className="px-5 py-4 border-b border-pink-100 dark:border-zinc-800 flex items-center justify-between bg-[#FFF7FA] dark:bg-zinc-900">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C8105B]" />
            <h3 className="font-bold text-lg text-[#1E293B] dark:text-white">{t.yourBag}</h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-pink-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-pink-200 mx-auto" />
              <p className="text-slate-500 dark:text-zinc-400 font-medium">{t.emptyCart}</p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="inline-block px-5 py-2.5 rounded-full bg-[#C8105B] text-white text-sm font-semibold hover:bg-[#a50c4a] transition"
              >
                {t.exploreProducts}
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product_id}-${item.variant_id || "base"}`}
                className="flex gap-3.5 p-3 rounded-xl border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs"
              >
                <img
                  src={item.image || "/logo.png"}
                  alt={item.product_name}
                  className="w-20 h-20 rounded-lg object-cover bg-[#FFF7FA] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="font-semibold text-sm text-[#1E293B] dark:text-white hover:text-[#C8105B] line-clamp-2"
                  >
                    {item.product_name}
                  </Link>
                  {item.variant_label && (
                    <p className="text-xs text-[#0D8A8A] font-medium mt-0.5">
                      {item.variant_label}
                    </p>
                  )}
                  <p className="text-sm font-bold text-[#C8105B] mt-1">
                    {formatBDT(item.unit_price)}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-slate-200 dark:border-zinc-700 rounded-lg overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.product_id, item.variant_id, item.quantity - 1)
                        }
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product_id, item.variant_id, item.quantity + 1)
                        }
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product_id, item.variant_id)}
                      className="text-slate-400 hover:text-red-500 p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-pink-100 dark:border-zinc-800 bg-[#FFF7FA] dark:bg-zinc-900 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-zinc-400 font-medium">{t.subtotal}</span>
              <span className="text-lg font-extrabold text-[#1E293B] dark:text-white">
                {formatBDT(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-zinc-400">{t.checkoutNote}</p>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="block w-full py-3 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-center text-sm shadow-md transition"
            >
              {t.proceedCheckout}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
