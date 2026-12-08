"use client";

import Link from "next/link";
import { ArrowRight, Award, Headphones, ShieldCheck, Star, Truck } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { useStore } from "@/context/StoreContext";
import type { Category, Product } from "@/lib/supabase/types";

export function HomeContentClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const { t } = useStore();

  return (
    <>
      {/* Category Product Showcases */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {categories.map((cat) => {
          const catProducts = products.filter((p) => p.category_id === cat.id).slice(0, 5);
          if (catProducts.length === 0) return null;
          return (
            <section key={cat.id} className="pt-2">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-[#0a0a0a] dark:text-white">
                    {cat.name}
                  </h2>
                  <p className="text-xs md:text-sm text-neutral-500 dark:text-zinc-400 mt-0.5">
                    {t.popularPicks} {cat.name}
                  </p>
                </div>
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 dark:border-zinc-700 hover:border-[#0a0a0a] text-xs font-semibold text-[#0a0a0a] dark:text-white transition"
                >
                  <span>{t.viewAll}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {catProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Customer Reviews Section */}
      <section className="py-12 sm:py-16 border-t border-neutral-100 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C8105B]">
                {t.reviewsTag}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0a0a0a] dark:text-white mt-1">
                {t.customerReviews}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-zinc-400 mt-1">
                {t.customerReviewsSub}
              </p>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#FFF7FA] dark:bg-zinc-900 border border-pink-100 dark:border-zinc-800">
              <span className="text-2xl font-extrabold text-[#0a0a0a] dark:text-white">5.0</span>
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-neutral-600 dark:text-zinc-300">
                {t.authenticBadge}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: "Nusrat Jahan",
                city: "Dhaka",
                text: "Ordered COSRX Snail Mucin and Velvet Matte Lipstick. Arrived within 24 hours with original seal intact!",
              },
              {
                name: "Farhana Akter",
                city: "Chattogram",
                text: "Aveeno Baby Lotion is a lifesaver for my newborn's sensitive skin. Always fresh stock from Rudro Traders.",
              },
              {
                name: "Tasnim Rahman",
                city: "Sylhet",
                text: "Smooth Cash on Delivery experience and super helpful WhatsApp support. My favorite skincare store.",
              },
            ].map((rev) => (
              <div
                key={rev.name}
                className="p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3"
              >
                <div className="flex gap-1 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-neutral-600 dark:text-zinc-300 leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="pt-2 border-t border-neutral-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0a0a0a] dark:text-white">{rev.name}</span>
                  <span className="text-[#0D8A8A] font-semibold">{rev.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-y border-neutral-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-zinc-900 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0a0a0a] dark:text-white">
              {t.whyChooseUs}
            </h2>
            <p className="text-sm text-neutral-500 dark:text-zinc-400 mt-1.5">{t.whyChooseSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { num: "01", title: t.codTitle, desc: t.codDesc, icon: Truck },
              { num: "02", title: t.origTitle, desc: t.origDesc, icon: Award },
              { num: "03", title: t.secTitle, desc: t.secDesc, icon: ShieldCheck },
              { num: "04", title: t.supTitle, desc: t.supDesc, icon: Headphones },
            ].map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-2xl border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="w-6 h-6 text-[#C8105B]" />
                  <span className="text-xs font-extrabold text-neutral-300 dark:text-zinc-700">
                    {item.num}
                  </span>
                </div>
                <h3 className="font-bold text-base text-[#0a0a0a] dark:text-white">{item.title}</h3>
                <p className="text-xs text-neutral-500 dark:text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
