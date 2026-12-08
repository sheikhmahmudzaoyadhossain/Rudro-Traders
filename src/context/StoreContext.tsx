"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DICT, type Lang } from "@/lib/i18n";
import {
  DEFAULT_APPEARANCE,
  DEFAULT_STORE_INFO,
  type AppearanceConfig,
  type StoreInfoConfig,
} from "@/lib/theme-defaults";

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

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  address: string;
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
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (typeof DICT)["en"] | (typeof DICT)["bn"];
  theme: "light" | "dark";
  toggleTheme: () => void;
  customer: CustomerProfile | null;
  saveCustomer: (profile: CustomerProfile) => void;
  logoutCustomer: () => void;
  storeInfo: StoreInfoConfig;
  updateStoreInfo: (next: Partial<StoreInfoConfig>) => void;
  appearance: AppearanceConfig;
  updateAppearance: (next: Partial<AppearanceConfig>) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({
  children,
  initialStoreInfo,
  initialAppearance,
}: {
  children: React.ReactNode;
  initialStoreInfo?: Partial<StoreInfoConfig>;
  initialAppearance?: Partial<AppearanceConfig>;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [storeInfo, setStoreInfo] = useState<StoreInfoConfig>({
    ...DEFAULT_STORE_INFO,
    ...initialStoreInfo,
  });
  const [appearance, setAppearance] = useState<AppearanceConfig>({
    ...DEFAULT_APPEARANCE,
    ...initialAppearance,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("rt_cart");
      const savedWish = localStorage.getItem("rt_wishlist");
      const savedLang = localStorage.getItem("rt_lang") as Lang | null;
      const savedTheme = localStorage.getItem("rt_theme") as "light" | "dark" | null;
      const savedCust = localStorage.getItem("rt_customer");
      const savedStoreInfo = localStorage.getItem("rt_store_info");
      const savedAppearance = localStorage.getItem("rt_appearance");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
      if (savedLang === "bn" || savedLang === "en") setLangState(savedLang);
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }
      if (savedCust) setCustomer(JSON.parse(savedCust));

      // Hydrate from server first, or localStorage if DB was not migrated
      if (!initialStoreInfo?.logoUrl && savedStoreInfo) {
        setStoreInfo((prev) => ({ ...prev, ...JSON.parse(savedStoreInfo) }));
      }
      if (!initialAppearance?.preset && savedAppearance) {
        setAppearance((prev) => ({ ...prev, ...JSON.parse(savedAppearance) }));
      }
    } catch {
      // ignore
    }

    // Also fetch fresh /api/settings on mount so client always has latest saved values
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.settings?.store_info) {
          setStoreInfo((prev) => ({ ...prev, ...d.settings.store_info }));
        }
        if (d.settings?.appearance) {
          setAppearance((prev) => ({ ...prev, ...d.settings.appearance }));
        }
      })
      .catch(() => {});

    setHydrated(true);
  }, [initialAppearance, initialStoreInfo]);

  // Apply live CSS variables, document.title & favicon whenever storeInfo or appearance changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--brand-primary", appearance.primaryColor || "#0a0a0a");
    root.style.setProperty("--brand-accent", appearance.brandAccent || "#C8105B");
    root.style.setProperty("--brand-secondary", appearance.secondaryAccent || "#0D8A8A");
    root.style.setProperty("--brand-gold", appearance.goldAccent || "#D4AF37");
    root.style.setProperty("--card-radius", appearance.cardRadius || "16px");
    root.style.setProperty("--btn-radius", appearance.buttonRadius || "12px");

    if (storeInfo.seoTitle || storeInfo.brandName) {
      document.title = storeInfo.seoTitle || `${storeInfo.brandName} | ${storeInfo.tagline}`;
    }

    const iconHref = storeInfo.faviconUrl || storeInfo.logoUrl || "/logo.png";
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = iconHref;
  }, [appearance, storeInfo]);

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

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("rt_lang", l);
    showToast(l === "bn" ? "ভাষা বাংলায় পরিবর্তন করা হয়েছে" : "Language switched to English");
  };

  const toggleLang = () => setLang(lang === "en" ? "bn" : "en");

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("rt_theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const saveCustomer = (profile: CustomerProfile) => {
    setCustomer(profile);
    localStorage.setItem("rt_customer", JSON.stringify(profile));
    showToast("Profile saved!");
  };

  const logoutCustomer = () => {
    setCustomer(null);
    localStorage.removeItem("rt_customer");
    showToast("Signed out of account");
  };

  const updateStoreInfo = (next: Partial<StoreInfoConfig>) => {
    setStoreInfo((prev) => {
      const merged = { ...prev, ...next };
      localStorage.setItem("rt_store_info", JSON.stringify(merged));
      return merged;
    });
  };

  const updateAppearance = (next: Partial<AppearanceConfig>) => {
    setAppearance((prev) => {
      const merged = { ...prev, ...next };
      localStorage.setItem("rt_appearance", JSON.stringify(merged));
      return merged;
    });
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
        lang,
        setLang,
        toggleLang,
        t: DICT[lang],
        theme,
        toggleTheme,
        customer,
        saveCustomer,
        logoutCustomer,
        storeInfo,
        updateStoreInfo,
        appearance,
        updateAppearance,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 z-[60] bg-[#1E293B] dark:bg-white dark:text-[#0a0a0a] text-white px-4 py-2.5 rounded-xl shadow-lg border border-[#D4AF37]/40 text-sm font-medium">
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
