"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Star, Zap } from "lucide-react";
import type { Product } from "@/lib/supabase/types";
import { formatBDT, getDiscountPercent } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist, t } = useStore();
  const router = useRouter();

  const effectivePrice = product.sale_price ?? product.regular_price;
  const discount = getDiscountPercent(product.regular_price, product.sale_price);
  const totalStock = (product.inventory_stocks ?? []).reduce(
    (sum, s) => sum + (s.current_stock ?? 0),
    0
  );
  const isOutOfStock = (product.inventory_stocks?.length ?? 0) > 0 && totalStock <= 0;
  const isWishlisted = wishlist.includes(product.id);
  const defaultVariant = product.variants?.[0] ?? null;

  const handleAdd = (buyNow = false) => {
    if (isOutOfStock) return;
    addToCart(
      {
        product_id: product.id,
        variant_id: defaultVariant?.id ?? null,
        product_name: product.name,
        variant_label: defaultVariant ? `${defaultVariant.name}: ${defaultVariant.value}` : null,
        sku: defaultVariant?.sku ?? product.sku,
        slug: product.slug,
        image: product.images?.[0] || "/logo.png",
        unit_price: defaultVariant?.sale_price ?? defaultVariant?.regular_price ?? effectivePrice,
        quantity: 1,
        max_stock: totalStock || 50,
      },
      !buyNow
    );
    if (buyNow) router.push("/checkout");
  };

  return (
    <div
      className="group relative overflow-hidden border border-[#e0e0e0] dark:border-zinc-800 bg-[#f5f5f5]/60 dark:bg-zinc-900 transition-colors duration-300 hover:border-[#0a0a0a] dark:hover:border-zinc-600 h-full flex flex-col"
      style={{ borderRadius: "var(--card-radius, 16px)" }}
    >
      <Link
        href={`/product/${product.slug}`}
        className="relative overflow-hidden block bg-white dark:bg-zinc-950"
        style={{ aspectRatio: "1 / 1" }}
      >
        <img
          src={product.images?.[0] || "/logo.png"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full transition-transform duration-700 group-hover:scale-105 object-cover"
        />

        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-[#C8105B] text-white text-[10px] font-bold px-2 py-0.5">
            -{discount}%
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 dark:bg-zinc-900/90 backdrop-blur-sm transition-transform hover:scale-110 shadow-xs"
          aria-label="Toggle wishlist"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors ${
              isWishlisted ? "fill-[#C8105B] text-[#C8105B]" : "text-neutral-500"
            }`}
          />
        </button>

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <span className="bg-white text-[#0a0a0a] text-[11px] font-bold px-3 py-1 rounded-full">
              {t.outOfStock}
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-3 bg-white dark:bg-zinc-900">
        <p className="font-medium uppercase tracking-wider text-[10px] text-neutral-500 dark:text-zinc-400">
          {product.category?.name || "Rudro Care"}
        </p>

        <Link
          href={`/product/${product.slug}`}
          className="font-bold text-sm text-[#0a0a0a] dark:text-white hover:text-[#C8105B] transition line-clamp-1 mt-0.5"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1 mt-1 text-xs font-medium text-neutral-600 dark:text-zinc-400">
          <Star className="w-3 h-3 fill-[#0a0a0a] dark:fill-amber-400 text-[#0a0a0a] dark:text-amber-400" />
          <span>{Number(product.rating || 4.8).toFixed(1)}</span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm md:text-base font-extrabold text-[#0a0a0a] dark:text-white">
            {formatBDT(effectivePrice)}
          </span>
          {product.sale_price && product.sale_price < product.regular_price && (
            <span className="text-xs text-neutral-400 line-through">
              {formatBDT(product.regular_price)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 space-y-1.5">
          <button
            onClick={() => handleAdd(false)}
            disabled={isOutOfStock}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl border border-neutral-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-neutral-50 dark:hover:bg-zinc-700 text-[#0a0a0a] dark:text-white text-xs font-semibold transition disabled:opacity-40"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{t.addToCart}</span>
          </button>
          <button
            onClick={() => handleAdd(true)}
            disabled={isOutOfStock}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-2 text-white text-xs font-semibold transition disabled:opacity-40"
            style={{
              backgroundColor: "var(--brand-primary, #0a0a0a)",
              borderRadius: "var(--btn-radius, 12px)",
            }}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{t.buyNow}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
