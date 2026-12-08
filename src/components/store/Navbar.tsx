"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Globe,
  Heart,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/track-order", label: "Track Order" },
  { href: "/wishlist", label: "Wishlist" },
];

export function Navbar() {
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [lang, setLang] = useState<"EN" | "BN">("EN");
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
      setMobileMenu(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-xl border-b border-neutral-200/70 transition-all no-print">
      {/* Row 1: Brand, Search, Actions (64px) */}
      <div className="mx-auto max-w-7xl h-16 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2 rounded-xl hover:bg-neutral-100 text-[#0a0a0a]"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link href="/" className="flex items-center shrink-0 group">
            <img
              src="/logo.png"
              alt="Rudro Traders"
              className="h-10 md:h-11 w-auto object-contain group-hover:opacity-85 transition-opacity"
            />
          </Link>
        </div>

        {/* Center Search Pill (exact 44px height, 16px radius, 36x36 button) */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-xl items-center h-11 pl-4 pr-1 bg-[#f4f4f5] rounded-2xl border border-transparent focus-within:border-neutral-300 transition"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cosmetics, skincare, baby care..."
            className="flex-1 bg-transparent text-sm outline-none border-none font-medium text-[#0a0a0a] placeholder:text-neutral-400"
          />
          <button
            type="submit"
            className="flex items-center justify-center h-9 w-9 rounded-xl bg-[#0a0a0a] hover:bg-[#C8105B] text-white shadow-sm transition shrink-0"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Right Action Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden sm:flex items-center h-10 rounded-2xl overflow-hidden bg-[#f4f4f5] border border-neutral-200/70">
            <button
              type="button"
              onClick={() => document.documentElement.classList.toggle("dark")}
              className="flex h-full w-10 items-center justify-center hover:bg-neutral-200/60 transition border-r border-neutral-200/70 text-neutral-600"
              aria-label="Toggle theme"
            >
              <Moon className="w-[17px] h-[17px]" />
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "BN" : "EN")}
              className="flex h-full w-10 items-center justify-center hover:bg-neutral-200/60 transition text-neutral-600 text-xs font-bold"
              title="Language"
            >
              <Globe className="w-[17px] h-[17px]" />
            </button>
          </div>

          <Link
            href="/wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f4f5] hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition"
            aria-label="Wishlist"
          >
            <Heart className="w-[17px] h-[17px] text-[#C8105B]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C8105B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f4f5] hover:bg-neutral-200/70 transition text-[#0a0a0a]"
            aria-label="Cart"
          >
            <ShoppingBag className="w-[17px] h-[17px]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#0a0a0a] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#0a0a0a] hover:bg-[#C8105B] text-white text-xs font-semibold transition"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>
      </div>

      {/* Row 2: Centered Pill Navigation (46px) */}
      <nav className="hidden md:flex mx-auto max-w-7xl h-[46px] px-4 items-center justify-center gap-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                active
                  ? "bg-[#0a0a0a] text-white shadow-xs"
                  : "text-neutral-700 hover:bg-neutral-100 hover:text-[#0a0a0a]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-3">
          <form
            onSubmit={handleSearch}
            className="flex items-center h-10 pl-3 pr-1 bg-[#f4f4f5] rounded-xl"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="flex-1 bg-transparent text-sm outline-none"
            />
            <button
              type="submit"
              className="h-8 w-8 rounded-lg bg-[#0a0a0a] text-white flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
          <div className="flex flex-col gap-1.5 text-sm font-semibold">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="py-2 px-3 rounded-xl hover:bg-neutral-100"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileMenu(false)}
              className="py-2 px-3 rounded-xl bg-[#0a0a0a] text-white text-center mt-1"
            >
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
