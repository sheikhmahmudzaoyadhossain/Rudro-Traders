import { supabaseAdmin } from "./supabase/admin";
import {
  DEMO_BRANDS,
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_SHIPPING_ZONES,
} from "./supabase/demo-data";
import type { Brand, Category, Product, ShippingZone } from "./supabase/types";

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  imageUrl: string;
}

export interface AppearanceConfig {
  preset: string;
  primaryColor: string;
  brandAccent: string;
  secondaryAccent: string;
  goldAccent: string;
  backgroundColor: string;
  cardBackground: string;
  cardRadius: string;
  buttonRadius: string;
}

export const DEFAULT_APPEARANCE: AppearanceConfig = {
  preset: "rudro-signature",
  primaryColor: "#0a0a0a",
  brandAccent: "#C8105B",
  secondaryAccent: "#0D8A8A",
  goldAccent: "#D4AF37",
  backgroundColor: "#FFFFFF",
  cardBackground: "#F5F5F5",
  cardRadius: "16px",
  buttonRadius: "12px",
};

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Glow Naturally, Care Gently.",
    subtitle:
      "Authentic Cosmetics, Korean Skincare & Gentle Baby Care — delivered across Bangladesh.",
    ctaText: "Shop Collection",
    ctaLink: "/shop",
    bgColor: "#FFF7FA",
    textColor: "#1E293B",
    accentColor: "#C8105B",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80",
  },
  {
    id: "slide-2",
    title: "Clinical Skincare That Works.",
    subtitle:
      "COSRX, CeraVe, The Ordinary & dermatologist-tested formulas with 100% authenticity.",
    ctaText: "Explore Skincare",
    ctaLink: "/shop?category=skincare",
    bgColor: "#F0FDFA",
    textColor: "#1E293B",
    accentColor: "#0D8A8A",
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&q=80",
  },
  {
    id: "slide-3",
    title: "Pure Comfort for Little Ones.",
    subtitle: "Tear-free baby wash, oat lotion & breathable diapers trusted by mothers.",
    ctaText: "Shop Baby Care",
    ctaLink: "/shop?category=baby-care",
    bgColor: "#FEF9E7",
    textColor: "#1E293B",
    accentColor: "#C8105B",
    imageUrl: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=900&q=80",
  },
];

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

export async function getSiteSettings(): Promise<Record<string, unknown>> {
  try {
    const { data, error } = await supabaseAdmin.from("site_settings").select("*");
    if (error || !data) return {};
    const map: Record<string, unknown> = {};
    for (const row of data) {
      map[row.key] = row.value;
    }
    return map;
  } catch {
    return {};
  }
}
