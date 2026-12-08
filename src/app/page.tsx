import Link from "next/link";
import {
  ArrowRight,
  Award,
  Headphones,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { HeroSlider } from "@/components/store/HeroSlider";
import { ProductCard } from "@/components/store/ProductCard";
import { getSiteSettings, getStoreCatalog } from "@/lib/data-service";
import { DEFAULT_HERO_SLIDES, type HeroSlide } from "@/lib/theme-defaults";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ products, categories }, settings] = await Promise.all([
    getStoreCatalog(),
    getSiteSettings(),
  ]);

  const slides =
    Array.isArray(settings.hero_slides) && settings.hero_slides.length > 0
      ? (settings.hero_slides as HeroSlide[])
      : DEFAULT_HERO_SLIDES;

  return (
    <StoreShell>
      {/* 1. Full-Width Hero Slider */}
      <HeroSlider slides={slides} />

      {/* 2. Category Product Showcases (5-col grid matching kothakoli.com.bd) */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {categories.map((cat) => {
          const catProducts = products.filter((p) => p.category_id === cat.id).slice(0, 5);
          if (catProducts.length === 0) return null;
          return (
            <section key={cat.id} className="pt-2">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-[#0a0a0a]">
                    {cat.name}
                  </h2>
                  <p className="text-xs md:text-sm text-neutral-500 mt-0.5">
                    Popular picks from {cat.name}
                  </p>
                </div>
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 hover:border-[#0a0a0a] text-xs font-semibold text-[#0a0a0a] transition"
                >
                  <span>View All</span>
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

        {/* Fallback All Products Showcase if no category matches */}
        {products.length > 0 &&
          categories.every((c) => products.every((p) => p.category_id !== c.id)) && (
            <section className="pt-2">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-[#0a0a0a]">
                    Featured Collection
                  </h2>
                  <p className="text-xs md:text-sm text-neutral-500 mt-0.5">
                    Popular picks from Rudro Traders
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 text-xs font-semibold text-[#0a0a0a]"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {products.slice(0, 5).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
      </div>

      {/* 3. Customer Reviews Section */}
      <section className="py-12 sm:py-16 border-t border-neutral-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C8105B]">
                Reviews
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0a0a0a] mt-1">
                Customer Reviews
              </h2>
              <p className="text-sm text-neutral-500 mt-1">What our customers say</p>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#FFF7FA] border border-pink-100">
              <span className="text-2xl font-extrabold text-[#0a0a0a]">5.0</span>
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-neutral-600">100% Authentic</span>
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
                className="p-6 rounded-2xl border border-neutral-200 bg-white space-y-3"
              >
                <div className="flex gap-1 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0a0a0a]">{rev.name}</span>
                  <span className="text-[#0D8A8A] font-semibold">{rev.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="border-y border-neutral-200 bg-[#fafafa] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0a0a0a]">Why Choose Us</h2>
            <p className="text-sm text-neutral-500 mt-1.5">
              We ensure the best shopping experience
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: "01",
                title: "Cash on Delivery",
                desc: "Pay when you receive your product anywhere in Bangladesh.",
                icon: Truck,
              },
              {
                num: "02",
                title: "Original Product Guarantee",
                desc: "100% authentic Cosmetics, Skincare & Baby Care imports.",
                icon: Award,
              },
              {
                num: "03",
                title: "Safe & Secure Payment",
                desc: "Protected COD, bKash, and Nagad checkout.",
                icon: ShieldCheck,
              },
              {
                num: "04",
                title: "24/7 Customer Support",
                desc: "Dedicated beauty & baby care advisors ready to assist.",
                icon: Headphones,
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-2xl border border-neutral-200 bg-white space-y-3"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="w-6 h-6 text-[#C8105B]" />
                  <span className="text-xs font-extrabold text-neutral-300">{item.num}</span>
                </div>
                <h3 className="font-bold text-base text-[#0a0a0a]">{item.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
