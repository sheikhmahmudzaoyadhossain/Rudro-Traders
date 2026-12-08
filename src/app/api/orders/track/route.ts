import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get("orderNumber")?.trim();
  const phone = searchParams.get("phone")?.trim();

  if (!orderNumber) {
    return NextResponse.json({ error: "Order number is required" }, { status: 400 });
  }

  try {
    let query = supabaseAdmin
      .from("orders")
      .select(`*, items:order_items(*)`)
      .eq("order_number", orderNumber);

    if (phone) {
      query = query.eq("customer_phone", phone);
    }

    const { data, error } = await query.maybeSingle();
    if (error || !data) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ order: data });
  } catch {
    return NextResponse.json({ error: "Unable to track order" }, { status: 500 });
  }
}
