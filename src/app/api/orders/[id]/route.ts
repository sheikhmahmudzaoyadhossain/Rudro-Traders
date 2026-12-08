import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { order_status, payment_status, courier_partner, tracking_code } = body;

    let stockRestored = false;
    if (order_status) {
      const { data: rpcRes, error: rpcErr } = await supabaseAdmin.rpc(
        "update_order_status_with_stock_sync",
        {
          p_order_id: id,
          p_new_status: order_status,
          p_actor: "admin",
        }
      );
      if (rpcErr) {
        return NextResponse.json({ error: rpcErr.message }, { status: 400 });
      }
      stockRestored = Boolean(rpcRes?.stock_restored);
    }

    const extraUpdates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (payment_status) extraUpdates.payment_status = payment_status;
    if (courier_partner !== undefined) extraUpdates.courier_partner = courier_partner;
    if (tracking_code !== undefined) extraUpdates.tracking_code = tracking_code;

    const { data: order, error } = await supabaseAdmin
      .from("orders")
      .update(extraUpdates)
      .eq("id", id)
      .select(`*, items:order_items(*)`)
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ order, stock_restored: stockRestored });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}
