import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_PRODUCTS } from "@/lib/supabase/demo-data";
import { slugify } from "@/lib/format";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const status = searchParams.get("status");

  try {
    let query = supabaseAdmin
      .from("products")
      .select(
        `*, category:categories(*), brand:brands(*), variants:product_variants(*), inventory_stocks(*)`
      )
      .order("created_at", { ascending: false });

    if (status && status !== "all") {
      query = query.eq("status", status);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,sku.ilike.%${search}%`);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ products: DEMO_PRODUCTS, isLiveDb: false });
    }

    let products = data ?? [];
    if (category) {
      products = products.filter(
        (p) => p.category?.slug === category || p.category_id === category
      );
    }
    return NextResponse.json({ products, isLiveDb: true });
  } catch {
    return NextResponse.json({ products: DEMO_PRODUCTS, isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      sku,
      barcode,
      category_id,
      brand_id,
      short_description,
      description,
      skin_type,
      ingredients,
      usage_instructions,
      regular_price,
      sale_price,
      cost_price,
      images,
      status = "active",
      is_featured = false,
      initial_stock = 0,
      low_stock_threshold = 10,
      variants = [],
    } = body;

    if (!name || !sku) {
      return NextResponse.json({ error: "Name and SKU are required" }, { status: 400 });
    }

    const slug = `${slugify(name)}-${Date.now().toString().slice(-4)}`;

    const { data: product, error } = await supabaseAdmin
      .from("products")
      .insert({
        name,
        slug,
        sku,
        barcode: barcode || null,
        category_id: category_id || null,
        brand_id: brand_id || null,
        short_description: short_description || null,
        description: description || null,
        skin_type: skin_type || null,
        ingredients: ingredients || null,
        usage_instructions: usage_instructions || null,
        regular_price: Number(regular_price) || 0,
        sale_price: sale_price ? Number(sale_price) : null,
        cost_price: Number(cost_price) || 0,
        images: Array.isArray(images) ? images : [],
        status,
        is_featured: Boolean(is_featured),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (Array.isArray(variants) && variants.length > 0) {
      for (const v of variants) {
        const { data: variant } = await supabaseAdmin
          .from("product_variants")
          .insert({
            product_id: product.id,
            name: v.name || "Option",
            value: v.value,
            sku: v.sku || `${sku}-${slugify(v.value)}`.toUpperCase(),
            regular_price: v.regular_price ? Number(v.regular_price) : Number(regular_price),
            sale_price: v.sale_price ? Number(v.sale_price) : sale_price ? Number(sale_price) : null,
            cost_price: v.cost_price ? Number(v.cost_price) : Number(cost_price) || 0,
          })
          .select()
          .single();

        if (variant) {
          const qty = Number(v.initial_stock ?? initial_stock ?? 0);
          await supabaseAdmin.rpc("adjust_inventory_stock", {
            p_product_id: product.id,
            p_variant_id: variant.id,
            p_change_type: "opening",
            p_quantity_change: qty,
            p_unit_cost: Number(v.cost_price ?? cost_price ?? 0),
            p_reference_id: sku,
            p_note: "Initial product variant opening stock",
            p_created_by: "admin",
          });
        }
      }
    } else {
      await supabaseAdmin.rpc("adjust_inventory_stock", {
        p_product_id: product.id,
        p_variant_id: null,
        p_change_type: "opening",
        p_quantity_change: Number(initial_stock) || 0,
        p_unit_cost: Number(cost_price) || 0,
        p_reference_id: sku,
        p_note: "Initial product opening stock",
        p_created_by: "admin",
      });
      if (low_stock_threshold) {
        await supabaseAdmin
          .from("inventory_stocks")
          .update({ low_stock_threshold: Number(low_stock_threshold) })
          .eq("product_id", product.id)
          .is("variant_id", null);
      }
    }

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create product" },
      { status: 500 }
    );
  }
}
