import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("purchase_orders")
      .select(
        `*, supplier:suppliers(*), items:stock_in_entries(*, product:products(name, sku), variant:product_variants(name, value))`
      )
      .order("created_at", { ascending: false });

    if (error) return NextResponse.json({ purchases: [], isLiveDb: false });
    return NextResponse.json({ purchases: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ purchases: [], isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { supplier_id, note, items = [] } = body;

    if (!items.length) {
      return NextResponse.json({ error: "At least one stock-in item is required" }, { status: 400 });
    }

    const poNumber = `PO-${Date.now().toString().slice(-6)}`;
    const totalAmount = items.reduce(
      (sum: number, it: { quantity: number; unit_cost: number }) =>
        sum + Number(it.quantity) * Number(it.unit_cost || 0),
      0
    );

    const { data: po, error: poErr } = await supabaseAdmin
      .from("purchase_orders")
      .insert({
        po_number: poNumber,
        supplier_id: supplier_id || null,
        status: "received",
        total_amount: totalAmount,
        note: note || null,
        created_by: "admin",
      })
      .select()
      .single();

    if (poErr) return NextResponse.json({ error: poErr.message }, { status: 400 });

    for (const it of items) {
      await supabaseAdmin.from("stock_in_entries").insert({
        purchase_order_id: po.id,
        product_id: it.product_id,
        variant_id: it.variant_id || null,
        quantity: Number(it.quantity),
        unit_cost: Number(it.unit_cost || 0),
      });

      await supabaseAdmin.rpc("adjust_inventory_stock", {
        p_product_id: it.product_id,
        p_variant_id: it.variant_id || null,
        p_change_type: "purchase",
        p_quantity_change: Math.abs(Number(it.quantity)),
        p_unit_cost: Number(it.unit_cost || 0),
        p_reference_id: poNumber,
        p_note: note ? `PO ${poNumber}: ${note}` : `Stock-In via ${poNumber}`,
        p_created_by: "admin",
      });
    }

    return NextResponse.json({ purchase: po }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Purchase failed" },
      { status: 500 }
    );
  }
}
