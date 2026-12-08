import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { DEMO_COUPONS } from "@/lib/supabase/demo-data";

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json();
    const cleanCode = String(code || "").trim().toUpperCase();
    if (!cleanCode) return NextResponse.json({ error: "Enter a coupon code" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("coupons")
      .select("*")
      .eq("code", cleanCode)
      .eq("is_active", true)
      .maybeSingle();

    const coupon =
      error || !data
        ? DEMO_COUPONS.find((c) => c.code === cleanCode && c.is_active)
        : data;

    if (!coupon) {
      return NextResponse.json({ error: "Invalid or expired coupon code" }, { status: 404 });
    }

    if (Number(subtotal) < Number(coupon.min_order_amount || 0)) {
      return NextResponse.json(
        { error: `Minimum order of ৳${coupon.min_order_amount} required for ${coupon.code}` },
        { status: 400 }
      );
    }

    let discount =
      coupon.discount_type === "percentage"
        ? Math.round((Number(subtotal) * Number(coupon.discount_value)) / 100)
        : Number(coupon.discount_value);

    if (coupon.max_discount && discount > Number(coupon.max_discount)) {
      discount = Number(coupon.max_discount);
    }

    return NextResponse.json({ coupon, discount });
  } catch {
    return NextResponse.json({ error: "Validation failed" }, { status: 500 });
  }
}
