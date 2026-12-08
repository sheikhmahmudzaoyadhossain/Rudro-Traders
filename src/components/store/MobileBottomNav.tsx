"use client";

import Link from "next/link";
import { Grid, Heart, Home, ShoppingBag, Store } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const { cartCount, wishlist, setIsCartOpen } = useStore();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-pink-100 px-2 py-1.5 flex items-center justify-around shadow-lg no-print">
      <Link href="/" className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-slate-600 hover:text-[#C8105B]">
        <Home className="w-5 h-5" />
        <span>Home</span>
      </Link>
      <Link href="/shop" className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-slate-600 hover:text-[#C8105B]">
        <Store className="w-5 h-5" />
        <span>Shop</span>
      </Link>
      <Link href="/categories" className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-slate-600 hover:text-[#C8105B]">
        <Grid className="w-5 h-5" />
        <span>Categories</span>
      </Link>
      <Link href="/wishlist" className="relative flex flex-col items-center gap-0.5 text-[11px] font-semibold text-slate-600 hover:text-[#C8105B]">
        <Heart className="w-5 h-5" />
        {wishlist.length > 0 && (
          <span className="absolute -top-1 right-1 bg-[#0D8A8A] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        )}
        <span>Wishlist</span>
      </Link>
      <button
        onClick={() => setIsCartOpen(true)}
        className="relative flex flex-col items-center gap-0.5 text-[11px] font-semibold text-[#C8105B]"
      >
        <ShoppingBag className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute -top-1 right-0 bg-[#C8105B] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span>Cart</span>
      </button>
    </nav>
  );
}
