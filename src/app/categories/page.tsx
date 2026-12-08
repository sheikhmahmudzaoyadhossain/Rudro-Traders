import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreShell } from "@/components/store/StoreShell";
import { getStoreCatalog } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const { categories, products } = await getStoreCatalog();

  return (
    <StoreShell>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0D8A8A]">
            Rudro Traders Catalog
          </span>
          <h1 className="text-3xl font-extrabold text-[#1E293B] mt-1">All Categories</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category_id === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className="group rounded-2xl overflow-hidden border border-pink-100 bg-white shadow-xs hover:shadow-xl transition"
              >
                <div className="aspect-[16/10] bg-[#FFF7FA] overflow-hidden">
                  <img
                    src={cat.image_url || "/logo.png"}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-[#1E293B] group-hover:text-[#C8105B]">
                      {cat.name}
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF7FA] text-[#C8105B]">
                      {count} items
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-2">{cat.description}</p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0D8A8A]">
                    Browse {cat.name} <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </StoreShell>
  );
}
