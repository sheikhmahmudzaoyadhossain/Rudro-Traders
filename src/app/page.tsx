import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { ProductCard } from "@/components/store/ProductCard";
import { getStoreCatalog } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products, categories } = await getStoreCatalog();
  const featured = products.filter((p) => p.is_featured).slice(0, 8);
  const displayFeatured = featured.length > 0 ? featured : products.slice(0, 8);

  return (
    <StoreShell>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#FFF7FA] via-white to-[#f0fdfa] border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D4AF37]/50 text-xs font-bold tracking-wider uppercase text-[#0D8A8A] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              100% Authentic &amp; Dermatologist Tested
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1E293B] leading-tight tracking-tight">
              Glow Naturally,{" "}
              <span className="text-[#C8105B]">Care Gently</span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 max-w-xl leading-relaxed">
              Curated luxury <strong className="text-[#1E293B]">Cosmetics</strong>, clinical{" "}
              <strong className="text-[#1E293B]">Skincare</strong>, and ultra-gentle{" "}
              <strong className="text-[#1E293B]">Baby Care</strong> essentials — delivered to your
              doorstep across Bangladesh with Cash on Delivery.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C8105B] hover:bg-[#a50c4a] text-white font-bold text-sm shadow-lg shadow-pink-200 transition"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop?category=baby-care"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#0D8A8A] text-[#0D8A8A] hover:bg-[#0D8A8A] hover:text-white font-bold text-sm transition"
              >
                <span>Explore Baby Care</span>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D8A8A]" /> Genuine Imports
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D8A8A]" /> Cash on Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D8A8A]" /> 24-48h Dhaka Delivery
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden border-2 border-[#D4AF37]/30 shadow-md aspect-[4/5] bg-white">
                <img
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80"
                  alt="Cosmetics Collection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-3xl overflow-hidden border-2 border-pink-100 shadow-md aspect-square bg-white">
                <img
                  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&q=80"
                  alt="Skincare Serums"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden border-2 border-teal-100 shadow-md aspect-[4/3] bg-white">
                <img
                  src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80"
                  alt="Baby Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Categories Showcase */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D8A8A]">
              Curated Departments
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] mt-1">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-bold text-[#C8105B] hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-pink-100 bg-[#FFF7FA] shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={cat.image_url || "/logo.png"}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between bg-white">
                <div>
                  <h3 className="text-lg font-extrabold text-[#1E293B] group-hover:text-[#C8105B] transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {cat.description}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#FFF7FA] text-[#C8105B] group-hover:bg-[#C8105B] group-hover:text-white flex items-center justify-center transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured / Popular Products */}
      <section className="bg-[#FFF7FA]/70 py-14 border-y border-pink-100/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C8105B]">
                Bestsellers
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] mt-1">
                Popular Picks for You
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-bold text-[#0D8A8A] hover:text-[#C8105B] flex items-center gap-1"
            >
              Shop All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us (Inspired by Reference Site) */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0D8A8A]">
            The Rudro Traders Promise
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] mt-1">
            Why Choose Us
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            We ensure the safest, fastest, and most authentic beauty &amp; baby care shopping
            experience in Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: "01",
              title: "Cash on Delivery",
              desc: "Pay conveniently at your doorstep anywhere in Bangladesh.",
              icon: Truck,
              color: "text-[#C8105B]",
            },
            {
              num: "02",
              title: "Original Product Guarantee",
              desc: "100% genuine sourced Cosmetics, Skincare & Baby Care.",
              icon: Award,
              color: "text-[#0D8A8A]",
            },
            {
              num: "03",
              title: "Safe & Secure Payment",
              desc: "Verified COD, bKash, and Nagad checkout protection.",
              icon: ShieldCheck,
              color: "text-[#D4AF37]",
            },
            {
              num: "04",
              title: "24/7 Customer Support",
              desc: "Friendly beauty & baby care advisors ready to help.",
              icon: Headphones,
              color: "text-[#C8105B]",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="p-6 rounded-2xl border border-pink-100 bg-white hover:border-[#D4AF37] shadow-2xs transition"
            >
              <div className="flex items-center justify-between mb-4">
                <item.icon className={`w-7 h-7 ${item.color}`} />
                <span className="text-xs font-extrabold text-slate-300">{item.num}</span>
              </div>
              <h3 className="font-bold text-base text-[#1E293B] mb-1.5">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-[#FFF7FA] py-14 border-t border-pink-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8105B]">
              Customer Reviews
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E293B] mt-1">
              Loved by Thousands Across Bangladesh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Nusrat Jahan",
                city: "Dhaka",
                text: "Ordered COSRX Snail Mucin and Velvet Matte Lipstick. Both arrived within 24 hours with seal intact. 100% authentic!",
              },
              {
                name: "Farhana Akter",
                city: "Chattogram",
                text: "Aveeno Baby Lotion is a lifesaver for my baby's dry skin. Rudro Traders always delivers fresh stock.",
              },
              {
                name: "Tasnim Rahman",
                city: "Sylhet",
                text: "Super smooth Cash on Delivery experience and great customer support on WhatsApp. My go-to skincare store.",
              },
            ].map((rev) => (
              <div
                key={rev.name}
                className="bg-white p-6 rounded-2xl border border-pink-100 shadow-2xs space-y-3"
              >
                <div className="flex gap-1 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1E293B]">{rev.name}</span>
                  <span className="text-[#0D8A8A] font-semibold">{rev.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </StoreShell>
  );
}
