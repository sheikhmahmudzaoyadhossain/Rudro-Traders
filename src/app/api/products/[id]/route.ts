import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updateFields: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    const allowed = [
      "name",
      "sku",
      "barcode",
      "category_id",
      "brand_id",
      "short_description",
      "description",
      "skin_type",
      "ingredients",
      "usage_instructions",
      "regular_price",
      "sale_price",
      "cost_price",
      "images",
      "status",
      "is_featured",
    ];
    for (const key of allowed) {
      if (key in body) updateFields[key] = body[key];
    }

    const { data, error } = await supabaseAdmin
      .from("products")
      .update(updateFields)
      .eq("id", id)
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ product: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { error } = await supabaseAdmin.from("products").delete().eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
