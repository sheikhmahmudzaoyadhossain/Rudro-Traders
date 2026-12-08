import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const provider = searchParams.get("provider");

  try {
    let query = supabaseAdmin
      .from("courier_shipments")
      .select("*")
      .order("created_at", { ascending: false });

    if (provider && provider !== "all") {
      query = query.eq("provider", provider);
    }

    const { data, error } = await query;
    if (error) return NextResponse.json({ shipments: [], isLiveDb: false });
    return NextResponse.json({ shipments: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ shipments: [], isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      order_id,
      order_number,
      provider = "steadfast",
      recipient_name,
      recipient_phone,
      recipient_address,
      cod_amount = 0,
    } = body;

    if (!order_number || !recipient_name || !recipient_phone) {
      return NextResponse.json(
        { error: "Order number, recipient name, and phone are required" },
        { status: 400 }
      );
    }

    const prefix = provider === "pathao" ? "PTH" : provider === "redx" ? "RDX" : "SF";
    const consignmentId = `${prefix}-${Date.now().toString().slice(-6)}`;

    const { data, error } = await supabaseAdmin
      .from("courier_shipments")
      .insert({
        order_id: order_id || null,
        order_number,
        provider,
        consignment_id: consignmentId,
        recipient_name,
        recipient_phone,
        recipient_address: recipient_address || "",
        cod_amount: Number(cod_amount) || 0,
        status: "in_review",
      })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    if (order_id) {
      await supabaseAdmin
        .from("orders")
        .update({
          courier_partner: provider.toUpperCase(),
          tracking_code: consignmentId,
          order_status: "shipped",
          updated_at: new Date().toISOString(),
        })
        .eq("id", order_id);
    }

    return NextResponse.json({ shipment: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Courier booking failed" },
      { status: 500 }
    );
  }
}
