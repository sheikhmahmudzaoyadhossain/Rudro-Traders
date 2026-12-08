"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
      setMobileMenu(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-pink-100 shadow-sm no-print">
      {/* Top Announcement Bar */}
      <div className="bg-[#C8105B] text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide">
        100% Authentic Cosmetics, Skincare &amp; Baby Care • Use Code{" "}
        <span className="font-bold text-[#FFE8A3]">RUDRO10</span> for 10% Off • Cash on Delivery Nationwide
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2 rounded-lg text-[#1E293B] hover:bg-[#FFF7FA]"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/logo.png"
              alt="Rudro Traders"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search lipsticks, serums, baby lotion..."
            className="w-full pl-4 pr-11 py-2.5 rounded-full border border-slate-200 bg-[#FFF7FA]/60 text-sm focus:outline-none focus:border-[#C8105B] transition"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 p-1.5 rounded-full bg-[#C8105B] text-white hover:bg-[#a50c4a] transition"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Action Icons */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/track-order"
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#0D8A8A] hover:text-[#C8105B] transition"
          >
            <Truck className="w-4 h-4" />
            <span>Track Order</span>
          </Link>

          <Link
            href="/wishlist"
            className="relative p-2 rounded-full hover:bg-[#FFF7FA] text-[#1E293B] transition"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#0D8A8A] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-[#FFF7FA] border border-pink-200 text-[#C8105B] hover:bg-[#C8105B] hover:text-white transition font-semibold text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="bg-[#C8105B] text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          </button>

          <Link
            href="/admin"
            className="hidden lg:flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded-full border border-slate-200 text-slate-600 hover:border-[#0D8A8A] hover:text-[#0D8A8A] transition"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 h-11 flex items-center justify-between text-sm font-semibold">
          <div className="flex items-center gap-7">
            <Link href="/" className="text-[#1E293B] hover:text-[#C8105B] transition">
              Home
            </Link>
            <Link href="/shop" className="text-[#1E293B] hover:text-[#C8105B] transition">
              Shop All
            </Link>
            <Link
              href="/shop?category=cosmetics"
              className="text-[#1E293B] hover:text-[#C8105B] transition"
            >
              Cosmetics
            </Link>
            <Link
              href="/shop?category=skincare"
              className="text-[#1E293B] hover:text-[#C8105B] transition"
            >
              Skincare
            </Link>
            <Link
              href="/shop?category=baby-care"
              className="text-[#1E293B] hover:text-[#C8105B] transition"
            >
              Baby Care
            </Link>
            <Link href="/categories" className="text-[#0D8A8A] hover:text-[#C8105B] transition">
              All Categories
            </Link>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Need help? Hotline: <strong className="text-[#0D8A8A]">+880 1700-000000</strong>
          </span>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenu && (
        <div className="md:hidden border-t border-pink-100 bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-4 pr-10 py-2 rounded-full border border-slate-200 text-sm"
            />
            <button type="submit" className="absolute right-2.5 top-2 text-[#C8105B]">
              <Search className="w-4 h-4" />
            </button>
          </form>
          <div className="flex flex-col gap-2 text-sm font-semibold">
            <Link href="/" onClick={() => setMobileMenu(false)} className="py-1.5">
              Home
            </Link>
            <Link href="/shop" onClick={() => setMobileMenu(false)} className="py-1.5">
              Shop All
            </Link>
            <Link href="/shop?category=cosmetics" onClick={() => setMobileMenu(false)} className="py-1.5">
              Cosmetics
            </Link>
            <Link href="/shop?category=skincare" onClick={() => setMobileMenu(false)} className="py-1.5">
              Skincare
            </Link>
            <Link href="/shop?category=baby-care" onClick={() => setMobileMenu(false)} className="py-1.5">
              Baby Care
            </Link>
            <Link href="/track-order" onClick={() => setMobileMenu(false)} className="py-1.5 text-[#0D8A8A]">
              Track Order
            </Link>
            <Link href="/admin" onClick={() => setMobileMenu(false)} className="py-1.5 text-[#C8105B]">
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
