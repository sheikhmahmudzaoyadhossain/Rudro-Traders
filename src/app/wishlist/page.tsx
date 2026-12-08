"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { ProductCard } from "@/components/store/ProductCard";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/lib/supabase/types";

export default function WishlistPage() {
  const { wishlist, t } = useStore();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .catch(() => {});
  }, []);

  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <StoreShell>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] mb-6">
          {t.myWishlist} ({saved.length})
        </h1>

        {saved.length === 0 ? (
          <div className="text-center py-20 bg-[#FFF7FA] rounded-3xl border border-pink-100 space-y-3">
            <Heart className="w-10 h-10 text-pink-300 mx-auto" />
            <p className="text-slate-600 font-semibold">{t.noSavedItems}</p>
            <Link
              href="/shop"
              className="inline-block px-5 py-2.5 rounded-full bg-[#C8105B] text-white text-sm font-bold"
            >
              {t.browseProducts}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {saved.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </StoreShell>
  );
}
