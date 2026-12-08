"use client";

import Link from "next/link";
import { MapPin, Phone, RefreshCw } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white text-[#0a0a0a] mt-auto pb-20 md:pb-0 no-print">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-5 space-y-6">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-10">
          {/* Left 40%: Brand Logo & Description */}
          <div className="w-full md:w-[40%] shrink-0 space-y-3">
            <img
              src="/logo.png"
              alt="Rudro Traders"
              className="w-40 h-auto object-contain"
            />
            <p className="text-xs leading-relaxed text-neutral-500">
              Rudro Traders is your trusted destination for 100% authentic Cosmetics,
              dermatologist-tested Skincare, and gentle Baby Care essentials. Our goal is to bring
              safe, genuine beauty and care to every family across Bangladesh.
            </p>
          </div>

          {/* Right 60%: Menu & Contact Us */}
          <div className="w-full md:w-[60%] grid grid-cols-2 gap-8">
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#C8105B]">
                Menu
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-neutral-800 hover:text-[#C8105B] transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-neutral-800 hover:text-[#C8105B] transition">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="text-neutral-800 hover:text-[#C8105B] transition">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="/track-order" className="text-neutral-800 hover:text-[#C8105B] transition">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="text-neutral-800 hover:text-[#C8105B] transition">
                    Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0D8A8A]">
                Contact Us
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-800">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0D8A8A] shrink-0" />
                  <span>+880 1700-000000</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C8105B] shrink-0 mt-0.5" />
                  <span>House 12, Road 4, Dhanmondi, Dhaka 1205</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Bar: Clear Cache, We Accept, Delivery Partner */}
        <div className="border-y border-neutral-200 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-200 text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Clear Cache</span>
          </button>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                We Accept
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 text-xs font-bold text-emerald-700 bg-emerald-50">
                ৳ COD
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 text-xs font-bold text-[#C8105B]">
                bKash
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 text-xs font-bold text-[#0D8A8A]">
                Nagad
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                Delivery Partner
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 text-xs font-bold text-emerald-700">
                Steadfast
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 text-xs font-bold text-red-600">
                Pathao
              </span>
              <span className="px-2.5 py-1 rounded border border-neutral-200 text-xs font-bold text-rose-700">
                REDX
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-2">
          <p>{new Date().getFullYear()} Rudro Traders. All rights reserved</p>
          <p className="font-semibold text-[#0D8A8A]">COSMETICS • SKINCARE • BABY CARE</p>
        </div>
      </div>
    </footer>
  );
}
