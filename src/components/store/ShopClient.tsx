"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Brand, Category, Product } from "@/lib/supabase/types";
import { ProductCard } from "./ProductCard";

export function ShopClient({
  products,
  categories,
  brands,
  initialCategory = "",
  initialSearch = "",
}: {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  initialCategory?: string;
  initialSearch?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [search, setSearch] = useState(initialSearch);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory) {
      list = list.filter(
        (p) => p.category?.slug === selectedCategory || p.category_id === selectedCategory
      );
    }
    if (selectedBrand) {
      list = list.filter((p) => p.brand?.slug === selectedBrand || p.brand_id === selectedBrand);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          (p.short_description || "").toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort(
        (a, b) => (a.sale_price ?? a.regular_price) - (b.sale_price ?? b.regular_price)
      );
    } else if (sortBy === "price-desc") {
      list.sort(
        (a, b) => (b.sale_price ?? b.regular_price) - (a.sale_price ?? a.regular_price)
      );
    } else if (sortBy === "rating") {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return list;
  }, [products, selectedCategory, selectedBrand, search, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-pink-100">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
            Shop All Products
          </h1>
          <p className="text-sm text-slate-500 mt-1">{filtered.length} products found</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by name or SKU..."
              className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#C8105B]"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white focus:outline-none focus:border-[#C8105B]"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white focus:outline-none focus:border-[#C8105B]"
          >
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b.id} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-[#0D8A8A]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white focus:outline-none focus:border-[#C8105B]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#FFF7FA] rounded-2xl border border-pink-100">
          <p className="text-slate-600 font-semibold">No products match your filters.</p>
          <button
            onClick={() => {
              setSelectedCategory("");
              setSelectedBrand("");
              setSearch("");
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#C8105B] text-white text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
