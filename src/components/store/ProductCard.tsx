"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/supabase/types";
import { formatBDT, getDiscountPercent } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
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
    <div className="group bg-white rounded-2xl border border-pink-100/80 hover:border-[#C8105B]/40 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
      <div className="relative aspect-square bg-[#FFF7FA] overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images?.[0] || "/logo.png"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-[#C8105B] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
            -{discount}%
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 p-2 rounded-full shadow transition ${
            isWishlisted
              ? "bg-[#C8105B] text-white"
              : "bg-white/90 text-slate-600 hover:text-[#C8105B]"
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
            <span className="bg-white text-[#1E293B] text-xs font-bold px-3 py-1.5 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D8A8A]">
            {product.category?.name || "Rudro Care"}
          </span>
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>{Number(product.rating || 4.8).toFixed(1)}</span>
          </div>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="font-bold text-sm md:text-base text-[#1E293B] hover:text-[#C8105B] transition line-clamp-2 mb-2"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2 flex items-baseline gap-2">
          <span className="text-base md:text-lg font-extrabold text-[#C8105B]">
            {formatBDT(effectivePrice)}
          </span>
          {product.sale_price && product.sale_price < product.regular_price && (
            <span className="text-xs text-slate-400 line-through">
              {formatBDT(product.regular_price)}
            </span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            onClick={() => handleAdd(false)}
            disabled={isOutOfStock}
            className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl border border-[#C8105B] text-[#C8105B] hover:bg-[#FFF7FA] text-xs font-bold transition disabled:opacity-40"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
          <button
            onClick={() => handleAdd(true)}
            disabled={isOutOfStock}
            className="py-2 px-2.5 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white text-xs font-bold transition disabled:opacity-40"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
