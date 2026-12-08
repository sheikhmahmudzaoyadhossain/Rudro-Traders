"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import type { Product, ProductVariant } from "@/lib/supabase/types";
import { formatBDT, getDiscountPercent } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState(product.images?.[0] || "/logo.png");
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "usage" | "shipping">("description");

  const activeRegular = selectedVariant?.regular_price ?? product.regular_price;
  const activeSale = selectedVariant?.sale_price ?? product.sale_price;
  const effectivePrice = activeSale ?? activeRegular;
  const discount = getDiscountPercent(activeRegular, activeSale);

  const stockRow = (product.inventory_stocks ?? []).find((s) =>
    selectedVariant ? s.variant_id === selectedVariant.id : s.variant_id === null
  );
  const availableStock = stockRow ? stockRow.current_stock : 25;
  const isOutOfStock = stockRow ? availableStock <= 0 : false;
  const isWishlisted = wishlist.includes(product.id);

  const handleAction = (buyNow = false) => {
    if (isOutOfStock) return;
    addToCart(
      {
        product_id: product.id,
        variant_id: selectedVariant?.id ?? null,
        product_name: product.name,
        variant_label: selectedVariant ? `${selectedVariant.name}: ${selectedVariant.value}` : null,
        sku: selectedVariant?.sku ?? product.sku,
        slug: product.slug,
        image: product.images?.[0] || "/logo.png",
        unit_price: effectivePrice,
        quantity,
        max_stock: availableStock || 50,
      },
      !buyNow
    );
    if (buyNow) router.push("/checkout");
  };

  const whatsappMsg = encodeURIComponent(
    `Hello Rudro Traders, I want to order: ${product.name}${
      selectedVariant ? ` (${selectedVariant.value})` : ""
    } x${quantity} - ${formatBDT(effectivePrice * quantity)}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#FFF7FA] border border-pink-100 shadow-sm">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-[#C8105B] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                Save {discount}%
              </span>
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                    selectedImage === img ? "border-[#C8105B]" : "border-slate-200"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FFF7FA] text-[#C8105B]">
              {product.category?.name || "Rudro Care"}
            </span>
            {product.brand && (
              <span className="text-xs font-bold text-[#0D8A8A]">{product.brand.name}</span>
            )}
            <span className="text-xs text-slate-400">SKU: {selectedVariant?.sku || product.sku}</span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-[#1E293B]">{product.name}</h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="ml-1.5 text-sm font-bold text-[#1E293B]">
                {Number(product.rating || 4.8).toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-slate-500">({product.review_count || 12} reviews)</span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isOutOfStock
                  ? "bg-red-50 text-red-600"
                  : availableStock <= 10
                  ? "bg-amber-50 text-amber-700"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              {isOutOfStock ? "Out of Stock" : `In Stock (${availableStock} available)`}
            </span>
          </div>

          <div className="flex items-baseline gap-3 py-2">
            <span className="text-3xl font-extrabold text-[#C8105B]">
              {formatBDT(effectivePrice)}
            </span>
            {activeSale && activeSale < activeRegular && (
              <span className="text-lg text-slate-400 line-through">
                {formatBDT(activeRegular)}
              </span>
            )}
          </div>

          {product.short_description && (
            <p className="text-sm text-slate-600 leading-relaxed">{product.short_description}</p>
          )}

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Select {product.variants[0].name}:{" "}
                <span className="text-[#C8105B]">{selectedVariant?.value}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold border transition ${
                      selectedVariant?.id === v.id
                        ? "border-[#C8105B] bg-[#FFF7FA] text-[#C8105B]"
                        : "border-slate-200 text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {v.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & CTAs */}
          <div className="pt-3 space-y-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-slate-100"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 font-bold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(availableStock || 50, q + 1))}
                  className="p-3 hover:bg-slate-100"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-xl border transition ${
                  isWishlisted
                    ? "border-[#C8105B] bg-[#FFF7FA] text-[#C8105B]"
                    : "border-slate-200 text-slate-600 hover:border-[#C8105B]"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => handleAction(false)}
                disabled={isOutOfStock}
                className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border-2 border-[#C8105B] text-[#C8105B] hover:bg-[#FFF7FA] font-bold text-sm transition disabled:opacity-40"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <button
                onClick={() => handleAction(true)}
                disabled={isOutOfStock}
                className="py-3.5 px-6 rounded-xl bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-sm shadow-lg shadow-pink-200 transition disabled:opacity-40"
              >
                Buy Now — {formatBDT(effectivePrice * quantity)}
              </button>
            </div>

            <a
              href={`https://wa.me/8801700000000?text=${whatsappMsg}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#0D8A8A] hover:bg-[#096d6d] text-white font-bold text-sm transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0D8A8A]" />
              <span>100% Authentic Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#C8105B]" />
              <span>Cash on Delivery Nationwide</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Details */}
      <div className="mt-14 border-t border-pink-100 pt-8">
        <div className="flex gap-6 border-b border-slate-200 mb-6">
          {[
            { id: "description", label: "Description & Ingredients" },
            { id: "usage", label: "Usage & Skin Type" },
            { id: "shipping", label: "Shipping & Delivery" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`pb-3 text-sm font-bold border-b-2 transition ${
                activeTab === tab.id
                  ? "border-[#C8105B] text-[#C8105B]"
                  : "border-transparent text-slate-500 hover:text-[#1E293B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-[#FFF7FA]/50 p-6 rounded-2xl border border-pink-100 text-sm text-slate-700 leading-relaxed space-y-3">
          {activeTab === "description" && (
            <>
              <p>{product.description || product.short_description}</p>
              {product.ingredients && (
                <div>
                  <h4 className="font-bold text-[#1E293B] mt-3">Key Ingredients:</h4>
                  <p className="text-slate-600">{product.ingredients}</p>
                </div>
              )}
            </>
          )}
          {activeTab === "usage" && (
            <>
              {product.skin_type && (
                <p>
                  <strong className="text-[#0D8A8A]">Recommended Skin / Care Type:</strong>{" "}
                  {product.skin_type}
                </p>
              )}
              <p>
                <strong className="text-[#1E293B]">How to Use:</strong>{" "}
                {product.usage_instructions || "Use as directed on packaging."}
              </p>
            </>
          )}
          {activeTab === "shipping" && (
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D8A8A]" /> Inside Dhaka: ৳60 (1–2 Business Days)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D8A8A]" /> Dhaka Suburbs: ৳100 (2–3 Business Days)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D8A8A]" /> Outside Dhaka: ৳120 (3–5 Business Days via Steadfast / Pathao)
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
