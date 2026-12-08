import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_COUPONS } from "@/lib/supabase/demo-data";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("coupons")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return NextResponse.json({ coupons: DEMO_COUPONS, isLiveDb: false });
    return NextResponse.json({ coupons: data ?? [], isLiveDb: true });
  } catch {
    return NextResponse.json({ coupons: DEMO_COUPONS, isLiveDb: false });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { code, discount_type, discount_value, min_order_amount = 0, max_discount, usage_limit } = body;
    if (!code || !discount_value) {
      return NextResponse.json({ error: "Code and discount value required" }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from("coupons")
      .insert({
        code: String(code).toUpperCase().trim(),
        discount_type: discount_type || "percentage",
        discount_value: Number(discount_value),
        min_order_amount: Number(min_order_amount) || 0,
        max_discount: max_discount ? Number(max_discount) : null,
        usage_limit: usage_limit ? Number(usage_limit) : null,
      })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ coupon: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
