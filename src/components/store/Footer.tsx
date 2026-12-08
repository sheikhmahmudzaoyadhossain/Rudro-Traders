"use client";

import Link from "next/link";
import { MapPin, Phone, RefreshCw } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { clearAppCache } from "@/lib/cache-utils";

export function Footer() {
  const { t, showToast, storeInfo } = useStore();

  return (
    <footer className="border-t border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-[#0a0a0a] dark:text-zinc-100 mt-auto pb-20 md:pb-0 no-print">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-5 space-y-6">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-10">
          {/* Left 40% */}
          <div className="w-full md:w-[40%] shrink-0 space-y-3">
            <img
              src={storeInfo.logoUrl || "/logo.png"}
              alt={storeInfo.brandName || "Rudro Traders"}
              className="w-40 h-auto object-contain rounded-lg"
            />
            <p className="text-xs leading-relaxed text-neutral-500 dark:text-zinc-400">
              {storeInfo.brandName || "Rudro Traders"} — {storeInfo.seoDescription ||
                "Your trusted destination for 100% authentic Cosmetics, dermatologist-tested Skincare, and gentle Baby Care essentials across Bangladesh."}
            </p>
          </div>

          {/* Right 60% */}
          <div className="w-full md:w-[60%] grid grid-cols-2 gap-8">
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#C8105B]">
                {t.menu}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="hover:text-[#C8105B] transition">
                    {t.home}
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-[#C8105B] transition">
                    {t.shop}
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="hover:text-[#C8105B] transition">
                    {t.categories}
                  </Link>
                </li>
                <li>
                  <Link href="/track-order" className="hover:text-[#C8105B] transition">
                    {t.trackOrder}
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-[#C8105B] transition">
                    {t.wishlist}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0D8A8A]">
                {t.contactUs}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0D8A8A] shrink-0" />
                  <span>{storeInfo.phone || "+880 1700-000000"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C8105B] shrink-0 mt-0.5" />
                  <span>{storeInfo.address || "House 12, Road 4, Dhanmondi, Dhaka 1205"}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Bar */}
        <div className="border-y border-neutral-200 dark:border-zinc-800 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => clearAppCache(showToast)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-200 dark:border-zinc-700 text-xs font-medium text-neutral-600 dark:text-zinc-300 hover:bg-neutral-50 dark:hover:bg-zinc-900 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.clearCache}</span>
          </button>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                {t.weAccept}
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 dark:border-zinc-700 text-xs font-bold text-emerald-700 bg-emerald-50">
                ৳ COD
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 dark:border-zinc-700 text-xs font-bold text-[#C8105B]">
                bKash
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 dark:border-zinc-700 text-xs font-bold text-[#0D8A8A]">
                Nagad
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                {t.deliveryPartner}
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 dark:border-zinc-700 text-xs font-bold text-emerald-700">
                Steadfast
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 dark:border-zinc-700 text-xs font-bold text-red-600">
                Pathao
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 dark:border-zinc-700 text-xs font-bold text-rose-700">
                REDX
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-2">
          <p>{new Date().getFullYear()} {storeInfo.brandName || "Rudro Traders"}. All rights reserved</p>
          <p className="font-semibold text-[#0D8A8A]">{storeInfo.tagline || "COSMETICS • SKINCARE • BABY CARE"}</p>
        </div>
      </div>
    </footer>
  );
}
