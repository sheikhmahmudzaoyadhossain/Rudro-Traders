import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_INVENTORY } from "@/lib/supabase/demo-data";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("inventory_stocks")
      .select(
        `*, product:products(id, name, sku, cost_price, sale_price, regular_price, images), variant:product_variants(id, name, value, sku)`
      )
      .order("current_stock", { ascending: true });

    if (error) {
      return NextResponse.json({ inventory: DEMO_INVENTORY, isLiveDb: false });
    }
    return NextResponse.json({ inventory: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ inventory: DEMO_INVENTORY, isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      product_id,
      variant_id = null,
      change_type,
      quantity_change,
      unit_cost = 0,
      reference_id = null,
      note = null,
      low_stock_threshold,
      warehouse_location,
    } = body;

    if (!product_id || !change_type || quantity_change === undefined) {
      return NextResponse.json(
        { error: "product_id, change_type, and quantity_change are required" },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin.rpc("adjust_inventory_stock", {
      p_product_id: product_id,
      p_variant_id: variant_id || null,
      p_change_type: change_type,
      p_quantity_change: Number(quantity_change),
      p_unit_cost: Number(unit_cost) || 0,
      p_reference_id: reference_id,
      p_note: note,
      p_created_by: "admin",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (low_stock_threshold !== undefined || warehouse_location !== undefined) {
      const updates: Record<string, unknown> = {};
      if (low_stock_threshold !== undefined) updates.low_stock_threshold = Number(low_stock_threshold);
      if (warehouse_location !== undefined) updates.warehouse_location = warehouse_location;

      let q = supabaseAdmin.from("inventory_stocks").update(updates).eq("product_id", product_id);
      if (variant_id) q = q.eq("variant_id", variant_id);
      else q = q.is("variant_id", null);
      await q;
    }

    return NextResponse.json({ result: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Adjustment failed" },
      { status: 500 }
    );
  }
}
