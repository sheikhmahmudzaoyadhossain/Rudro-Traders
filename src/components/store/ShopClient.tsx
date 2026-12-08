"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Home, LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import type { Brand, Category, Product } from "@/lib/supabase/types";
import { ProductCard } from "./ProductCard";
import { useStore } from "@/context/StoreContext";

export function ShopClient({
  products,
  categories,
  initialCategory = "",
  initialSearch = "",
}: {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  initialCategory?: string;
  initialSearch?: string;
}) {
  const { t } = useStore();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory) {
      list = list.filter(
        (p) => p.category?.slug === selectedCategory || p.category_id === selectedCategory
      );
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
  }, [products, selectedCategory, search, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb matching kothakoli.com.bd */}
      <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-3">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#0a0a0a]">
          <Home className="w-3.5 h-3.5" /> Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#0a0a0a]">Shop</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-[#0a0a0a] dark:text-white">
          {t.shopAllProducts}
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          {filtered.length} {t.productsFound}
        </p>
      </div>

      {/* Filter Toolbar matching shop.png */}
      <div className="flex flex-wrap items-center gap-3 mb-7">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 bg-white text-sm focus:outline-none focus:border-[#0a0a0a]"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-neutral-200 text-sm font-medium bg-white focus:outline-none"
        >
          <option value="">{t.allCategories}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-neutral-200 text-sm font-medium bg-white focus:outline-none"
        >
          <option value="featured">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setSelectedCategory("");
            setSearch("");
            setSortBy("featured");
          }}
          className="p-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-600"
          title="Reset filters"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        <div className="flex items-center rounded-xl border border-neutral-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`p-2.5 ${viewMode === "grid" ? "bg-[#0a0a0a] text-white" : "bg-white text-neutral-600"}`}
            aria-label="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`p-2.5 ${viewMode === "list" ? "bg-[#0a0a0a] text-white" : "bg-white text-neutral-600"}`}
            aria-label="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#fafafa] rounded-2xl border border-neutral-200">
          <p className="text-neutral-600 font-semibold">No products match your filters.</p>
          <button
            onClick={() => {
              setSelectedCategory("");
              setSearch("");
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#0a0a0a] text-white text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
              : "grid grid-cols-1 md:grid-cols-2 gap-4"
          }
        >
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
