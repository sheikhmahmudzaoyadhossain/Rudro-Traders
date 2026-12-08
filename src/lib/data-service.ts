import { supabaseAdmin } from "./supabase/admin";
import {
  DEMO_BRANDS,
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_SHIPPING_ZONES,
} from "./supabase/demo-data";
import type { Brand, Category, Product, ShippingZone } from "./supabase/types";

export async function getStoreCatalog(): Promise<{
  products: Product[];
  categories: Category[];
  brands: Brand[];
  shippingZones: ShippingZone[];
  isLiveDb: boolean;
}> {
  try {
    const [prodRes, catRes, brandRes, zoneRes] = await Promise.all([
      supabaseAdmin
        .from("products")
        .select(
          `*, category:categories(*), brand:brands(*), variants:product_variants(*), inventory_stocks(*)`
        )
        .eq("status", "active")
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false }),
      supabaseAdmin
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabaseAdmin.from("brands").select("*").eq("is_active", true).order("name"),
      supabaseAdmin.from("shipping_zones").select("*").eq("is_active", true).order("charge"),
    ]);

    if (prodRes.error || catRes.error) {
      return {
        products: DEMO_PRODUCTS,
        categories: DEMO_CATEGORIES,
        brands: DEMO_BRANDS,
        shippingZones: DEMO_SHIPPING_ZONES,
        isLiveDb: false,
      };
    }

    const products = (prodRes.data ?? []) as Product[];
    const categories = (catRes.data ?? []) as Category[];
    const brands = (brandRes.data ?? []) as Brand[];
    const shippingZones = (zoneRes.data ?? []) as ShippingZone[];

    if (products.length === 0 && categories.length === 0) {
      return {
        products: DEMO_PRODUCTS,
        categories: DEMO_CATEGORIES,
        brands: DEMO_BRANDS,
        shippingZones: DEMO_SHIPPING_ZONES,
        isLiveDb: true,
      };
    }

    return {
      products,
      categories,
      brands,
      shippingZones: shippingZones.length ? shippingZones : DEMO_SHIPPING_ZONES,
      isLiveDb: true,
    };
  } catch {
    return {
      products: DEMO_PRODUCTS,
      categories: DEMO_CATEGORIES,
      brands: DEMO_BRANDS,
      shippingZones: DEMO_SHIPPING_ZONES,
      isLiveDb: false,
    };
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from("products")
      .select(
        `*, category:categories(*), brand:brands(*), variants:product_variants(*), inventory_stocks(*)`
      )
      .eq("slug", slug)
      .single();

    if (error || !data) {
      return DEMO_PRODUCTS.find((p) => p.slug === slug) ?? null;
    }
    return data as Product;
  } catch {
    return DEMO_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getSiteSettings(): Promise<Record<string, Record<string, string>>> {
  try {
    const { data, error } = await supabaseAdmin.from("site_settings").select("*");
    if (error || !data) return {};
    const map: Record<string, Record<string, string>> = {};
    for (const row of data) {
      map[row.key] = row.value;
    }
    return map;
  } catch {
    return {};
  }
}
