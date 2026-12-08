"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    lang,
    toggleLang,
    t,
    theme,
    toggleTheme,
    customer,
    storeInfo,
  } = useStore();
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: "/", label: t.home },
    { href: "/shop", label: t.shop },
    { href: "/categories", label: t.categories },
    { href: "/track-order", label: t.trackOrder },
    { href: "/wishlist", label: t.wishlist },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
      setMobileMenu(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 dark:bg-zinc-950/90 backdrop-blur-xl border-b border-neutral-200/70 dark:border-zinc-800 transition-all no-print">
      {/* Row 1: Brand, Search, Actions (64px) */}
      <div className="mx-auto max-w-7xl h-16 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-zinc-800 text-[#0a0a0a] dark:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link href="/" className="flex items-center shrink-0 group">
            <img
              src={storeInfo.logoUrl || "/logo.png"}
              alt={storeInfo.brandName || "Rudro Traders"}
              className="h-10 md:h-11 w-auto object-contain rounded-lg group-hover:opacity-85 transition-opacity"
            />
          </Link>
        </div>

        {/* Center Search Pill */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-xl items-center h-11 pl-4 pr-1 bg-[#f4f4f5] dark:bg-zinc-900 rounded-2xl border border-transparent focus-within:border-neutral-300 dark:focus-within:border-zinc-700 transition"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm outline-none border-none font-medium text-[#0a0a0a] dark:text-white placeholder:text-neutral-400"
          />
          <button
            type="submit"
            className="flex items-center justify-center h-9 w-9 text-white shadow-sm transition shrink-0"
            style={{
              backgroundColor: "var(--brand-primary)",
              borderRadius: "var(--btn-radius, 12px)",
            }}
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Right Action Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center h-10 rounded-2xl overflow-hidden bg-[#f4f4f5] dark:bg-zinc-900 border border-neutral-200/70 dark:border-zinc-800">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-full w-10 items-center justify-center hover:bg-neutral-200/60 dark:hover:bg-zinc-800 transition border-r border-neutral-200/70 dark:border-zinc-800 text-neutral-600 dark:text-zinc-300"
              aria-label="Toggle dark mode"
              title="Toggle Dark/Light Mode"
            >
              {theme === "dark" ? (
                <Sun className="w-[17px] h-[17px] text-amber-400" />
              ) : (
                <Moon className="w-[17px] h-[17px]" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleLang}
              className="flex h-full px-2.5 items-center justify-center hover:bg-neutral-200/60 dark:hover:bg-zinc-800 transition text-neutral-700 dark:text-zinc-200 text-xs font-extrabold"
              aria-label="Toggle language"
              title="Switch English / বাংলা"
            >
              {lang === "en" ? "বাং" : "EN"}
            </button>
          </div>

          <Link
            href="/wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f4f5] dark:bg-zinc-900 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition"
            aria-label={t.wishlist}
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
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f4f5] dark:bg-zinc-900 hover:bg-neutral-200/70 dark:hover:bg-zinc-800 transition text-[#0a0a0a] dark:text-white"
            aria-label={t.cart}
          >
            <ShoppingBag className="w-[17px] h-[17px]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#0a0a0a] dark:bg-[#C8105B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/account"
            className="relative flex h-10 px-3 items-center justify-center gap-1.5 rounded-2xl bg-[#f4f4f5] dark:bg-zinc-900 hover:bg-neutral-200/70 dark:hover:bg-zinc-800 transition text-[#0a0a0a] dark:text-white text-xs font-semibold"
            aria-label={t.account}
          >
            <User className="w-4 h-4 text-[#0D8A8A]" />
            <span className="hidden lg:inline">
              {customer ? customer.fullName.split(" ")[0] : t.account}
            </span>
          </Link>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#0a0a0a] dark:bg-white dark:text-[#0a0a0a] hover:bg-[#C8105B] dark:hover:bg-[#C8105B] dark:hover:text-white text-white text-xs font-semibold transition"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.admin}</span>
          </Link>
        </div>
      </div>

      {/* Row 2: Centered Pill Navigation (46px) */}
      <nav className="hidden md:flex mx-auto max-w-7xl h-[46px] px-4 items-center justify-center gap-2">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                active
                  ? "bg-[#0a0a0a] dark:bg-white dark:text-[#0a0a0a] text-white shadow-xs"
                  : "text-neutral-700 dark:text-zinc-300 hover:bg-neutral-100 dark:hover:bg-zinc-800 hover:text-[#0a0a0a]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="md:hidden border-t border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-3">
          <form
            onSubmit={handleSearch}
            className="flex items-center h-10 pl-3 pr-1 bg-[#f4f4f5] dark:bg-zinc-900 rounded-xl"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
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
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="py-2 px-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-zinc-900"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setMobileMenu(false)}
              className="py-2 px-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-zinc-900 text-[#0D8A8A]"
            >
              {t.account}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenu(false)}
              className="py-2 px-3 rounded-xl bg-[#0a0a0a] text-white text-center mt-1"
            >
              {t.admin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
