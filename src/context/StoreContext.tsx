"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface CartItem {
  product_id: string;
  variant_id: string | null;
  product_name: string;
  variant_label: string | null;
  sku: string;
  slug: string;
  image: string;
  unit_price: number;
  quantity: number;
  max_stock: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: CartItem, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, variantId: string | null, qty: number) => void;
  removeFromCart: (productId: string, variantId: string | null) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  cartCount: number;
  cartSubtotal: number;
  toast: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("rt_cart");
      const savedWish = localStorage.getItem("rt_wishlist");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("rt_cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("rt_wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const addToCart = (item: CartItem, openDrawer = true) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.product_id === item.product_id && c.variant_id === item.variant_id
      );
      if (idx > -1) {
        const updated = [...prev];
        const nextQty = Math.min(updated[idx].quantity + item.quantity, item.max_stock || 99);
        updated[idx] = { ...updated[idx], quantity: nextQty };
        return updated;
      }
      return [...prev, item];
    });
    if (openDrawer) setIsCartOpen(true);
    showToast(`Added "${item.product_name}" to cart`);
  };

  const updateQuantity = (productId: string, variantId: string | null, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((c) =>
        c.product_id === productId && c.variant_id === variantId
          ? { ...c, quantity: Math.min(qty, c.max_stock || 99) }
          : c
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string | null) => {
    setCart((prev) =>
      prev.filter((c) => !(c.product_id === productId && c.variant_id === variantId))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);
  const cartSubtotal = cart.reduce((s, c) => s + c.unit_price * c.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        cartCount,
        cartSubtotal,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 z-[60] bg-[#1E293B] text-white px-4 py-2.5 rounded-xl shadow-lg border border-[#D4AF37]/40 text-sm font-medium animate-fade-in">
          {toast}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
